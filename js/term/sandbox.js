/* OpenShift Visual — js/term/sandbox.js
   Stateful in-browser Linux VFS + OpenShift VCluster runtime.
   Used by both the interactive lesson terminal and the EX280/EX288 Hands-on Labs. */
(function(){
'use strict';

function clone(o){return JSON.parse(JSON.stringify(o))}
function pad(k,n=18){return(k+':').padEnd(n)}
function table(rows,head){
  const all=[head,...rows].map(r=>r.map(x=>String(x??'')));
  const w=head.map((_,i)=>Math.max(...all.map(r=>r[i].length)));
  return all.map(r=>r.map((x,i)=>i===r.length-1?x:x.padEnd(w[i]+3)).join('').trimEnd()).join('\n');
}

/* ---------- Minimal YAML parser / serializer for VFS <-> VCluster ---------- */
function parseYaml(txt){
  const lines=txt.replace(/\r/g,'').split('\n');
  const root={};
  const stack=[{indent:-1,obj:root}];
  for(let i=0;i<lines.length;i++){
    const raw=lines[i];
    if(!raw.trim()||raw.trim().startsWith('#'))continue;
    const indent=raw.search(/\S/);
    const line=raw.trim();
    while(stack.length>1&&indent<=stack[stack.length-1].indent)stack.pop();
    const parent=stack[stack.length-1].obj;
    if(line.startsWith('- ')){
      const rest=line.slice(2).trim();
      if(!Array.isArray(parent)){continue}
      if(rest.includes(':')){
        const idx=rest.indexOf(':');
        const k=rest.slice(0,idx).trim(),v=rest.slice(idx+1).trim();
        const item={};
        if(v)item[k]=parseScalar(v);
        else{item[k]={};}
        parent.push(item);
        if(!v){stack.push({indent:indent+1,obj:item});stack.push({indent:indent+2,obj:item[k]});}
        else stack.push({indent:indent+1,obj:item});
      }else{
        parent.push(parseScalar(rest));
      }
      continue;
    }
    const ci=line.indexOf(':');
    if(ci<0)continue;
    const key=line.slice(0,ci).trim();
    const val=line.slice(ci+1).trim();
    if(val===''){
      // peek next non-empty line to see if array or object
      let nextIsArr=false;
      for(let j=i+1;j<lines.length;j++){
        const nt=lines[j].trim();
        if(!nt||nt.startsWith('#'))continue;
        nextIsArr=nt.startsWith('- ');
        break;
      }
      parent[key]=nextIsArr?[]:{};
      stack.push({indent,obj:parent[key]});
    }else{
      parent[key]=parseScalar(val);
    }
  }
  return root;
}
function parseScalar(v){
  if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'")))return v.slice(1,-1);
  if(v==='true')return true;
  if(v==='false')return false;
  if(/^-?\d+$/.test(v))return Number(v);
  if(v==='{}')return {};
  if(v==='[]')return [];
  return v;
}
function toYaml(obj,indent=0){
  const sp='  '.repeat(indent);
  if(obj===null||obj===undefined)return 'null';
  if(typeof obj!=='object')return String(obj);
  if(Array.isArray(obj)){
    if(!obj.length)return '[]';
    return obj.map(x=>{
      if(x&&typeof x==='object'&&!Array.isArray(x)){
        const keys=Object.keys(x);
        if(!keys.length)return sp+'- {}';
        const first=keys[0];
        const fv=x[first];
        let out=sp+'- '+first+':'+(fv&&typeof fv==='object'?'\n'+toYaml(fv,indent+2):' '+fv);
        for(const k of keys.slice(1)){
          const v=x[k];
          out+='\n'+sp+'  '+k+':'+(v&&typeof v==='object'?'\n'+toYaml(v,indent+2):' '+v);
        }
        return out;
      }
      return sp+'- '+toYaml(x,0);
    }).join('\n');
  }
  const keys=Object.keys(obj);
  if(!keys.length)return '{}';
  return keys.map(k=>{
    const v=obj[k];
    if(v&&typeof v==='object'){
      if((Array.isArray(v)&&!v.length)||(!Array.isArray(v)&&!Object.keys(v).length))return sp+k+': '+(Array.isArray(v)?'[]':'{}');
      return sp+k+':\n'+toYaml(v,indent+1);
    }
    return sp+k+': '+v;
  }).join('\n');
}

/* ---------- Tokenizer ---------- */
function tok(s){
  const o=[];let cur='',q=null;
  for(let i=0;i<s.length;i++){
    const ch=s[i];
    if(q){if(ch===q)q=null;else cur+=ch}
    else if(ch==='"'||ch==="'")q=ch;
    else if(/\s/.test(ch)){if(cur){o.push(cur);cur=''}}
    else cur+=ch;
  }
  if(cur)o.push(cur);
  return o;
}

/* ---------- Create Sandbox ---------- */
function createSandbox(seed={}){
  const sb={
    cwd:'/home/student',
    user:'system:admin',
    project:seed.project||'loja-dev',
    debugNode:null,
    chrooted:false,
    vfs:{
      '/home/student':null,
      '/home/student/README.txt':'OpenShift Visual Linux + oc Sandbox\nUse ls, cat, vi, htpasswd, openssl, curl, oc ...\n',
      '/etc':null,
      '/etc/hosts':'127.0.0.1 localhost\n10.0.1.10 master-1\n10.0.1.11 worker-1\n10.0.1.12 worker-2\n10.0.1.13 worker-3\n',
      '/host':null,
      '/host/etc':null,
      '/host/etc/os-release':'NAME="Red Hat Enterprise Linux CoreOS"\nVERSION="418.94.20261120"\nID="rhcos"\n',
      ...(seed.files||{})
    },
    cluster:{
      projects:new Set(['default','loja-dev','loja-qa','loja-prod','openshift-config','openshift-authentication','openshift-ingress','openshift-monitoring',...(seed.projects||[])]),
      nodes:clone(seed.nodes||[
        {name:'master-1',role:'control-plane,master',status:'Ready',sched:true,ip:'10.0.1.10',taints:[]},
        {name:'worker-1',role:'worker',status:'Ready',sched:true,ip:'10.0.1.11',taints:[]},
        {name:'worker-2',role:'worker',status:'Ready',sched:true,ip:'10.0.1.12',taints:[]},
        {name:'worker-3',role:'worker',status:'Ready',sched:true,ip:'10.0.1.13',taints:[]}
      ]),
      deployments:clone(seed.deployments||[]),
      pods:clone(seed.pods||[]),
      services:clone(seed.services||[]),
      routes:clone(seed.routes||[]),
      configmaps:clone(seed.configmaps||[]),
      secrets:clone(seed.secrets||[{ns:'kube-system',name:'kubeadmin',type:'Opaque',data:{kubeadmin:'c2ltdWxhdGVk'}}]),
      pvcs:clone(seed.pvcs||[]),
      pvs:clone(seed.pvs||[]),
      storageclasses:clone(seed.storageclasses||[{name:'gp3-csi',provisioner:'ebs.csi.aws.com',default:true},{name:'ocs-storagecluster-cephfs',provisioner:'openshift-storage.cephfs.csi.ceph.com',default:false}]),
      serviceaccounts:clone(seed.serviceaccounts||[{ns:'loja-dev',name:'default'}]),
      rolebindings:clone(seed.rolebindings||[]),
      sccBindings:clone(seed.sccBindings||[]),
      groups:clone(seed.groups||[]),
      limitranges:clone(seed.limitranges||[]),
      templates:clone(seed.templates||[]),
      projectConfig:clone(seed.projectConfig||{apiVersion:'config.openshift.io/v1',kind:'Project',metadata:{name:'cluster'},spec:{}}),
      helmReleases:clone(seed.helmReleases||[]),
      applications:clone(seed.applications||[]),
      operatorgroups:clone(seed.operatorgroups||[]),
      subscriptions:clone(seed.subscriptions||[]),
      machineconfigs:clone(seed.machineconfigs||[]),
      linkedSecrets:clone(seed.linkedSecrets||[]),
      pipelineruns:clone(seed.pipelineruns||[]),
      nodeLogsChecked:[],
      kubeadminRemoved:false,
      oauth:clone(seed.oauth||{apiVersion:'config.openshift.io/v1',kind:'OAuth',metadata:{name:'cluster'},spec:{identityProviders:[]}}),
      networkpolicies:clone(seed.networkpolicies||[]),
      hpas:clone(seed.hpas||[]),
      quotas:clone(seed.quotas||[]),
      buildconfigs:clone(seed.buildconfigs||[]),
      imagestreams:clone(seed.imagestreams||[]),
      co:clone(seed.co||[
        {name:'authentication',avail:'True',prog:'False',deg:'False'},
        {name:'console',avail:'True',prog:'False',deg:'False'},
        {name:'dns',avail:'True',prog:'False',deg:'False'},
        {name:'etcd',avail:'True',prog:'False',deg:'False'},
        {name:'ingress',avail:'True',prog:'False',deg:'False'},
        {name:'kube-apiserver',avail:'True',prog:'False',deg:'False'},
        {name:'network',avail:'True',prog:'False',deg:'False'}
      ]),
      mcp:clone(seed.mcp||[
        {name:'master',updated:'True',updating:'False',degraded:'False',total:1,ready:1},
        {name:'worker',updated:'True',updating:'False',degraded:'False',total:3,ready:3}
      ])
    }
  };
  return sb;
}

/* ---------- VFS Helpers ---------- */
function normPath(cwd,p){
  if(!p||p==='~')return'/home/student';
  if(p.startsWith('~/'))p='/home/student/'+p.slice(2);
  const full=p.startsWith('/')?p:(cwd==='/'?'/'+p:cwd+'/'+p);
  const parts=[];
  for(const seg of full.split('/')){
    if(!seg||seg==='.')continue;
    if(seg==='..')parts.pop();
    else parts.push(seg);
  }
  return '/'+parts.join('/');
}
function isDir(sb,p){return p==='/'||(p in sb.vfs&&sb.vfs[p]===null)||Object.keys(sb.vfs).some(k=>k.startsWith(p==='/'?'/':p+'/'))}
function listDir(sb,dir){
  const prefix=dir==='/'?'/':dir+'/';
  const seen=new Set();
  for(const k of Object.keys(sb.vfs)){
    if(!k.startsWith(prefix)||k===dir)continue;
    const rest=k.slice(prefix.length);
    const seg=rest.split('/')[0];
    if(seg)seen.add(seg);
  }
  return [...seen].sort();
}

/* ---------- Cluster Sync Helpers ---------- */
function syncDeployPods(sb,d){
  const active=sb.cluster.pods.filter(p=>p.ns===d.ns&&p.owner===d.name);
  const workers=sb.cluster.nodes.filter(n=>n.role==='worker'&&n.status==='Ready'&&n.sched);
  if(active.length<d.replicas){
    for(let i=active.length;i<d.replicas;i++){
      const nd=workers.length?workers[i%workers.length].name:'worker-1';
      const broken=d.broken||(d.requireAnyuid&&!hasAnyuid(sb,d.ns,d.sa||'default'));
      sb.cluster.pods.push({
        ns:d.ns,name:`${d.name}-${Math.random().toString(36).slice(2,7)}`,
        owner:d.name,image:d.image,node:nd,
        status:broken?'CrashLoopBackOff':'Running',
        ready:broken?'0/1':'1/1',restarts:broken?3:0,
        labels:{app:d.name},sa:d.sa||'default'
      });
    }
  }else if(active.length>d.replicas){
    let toDel=active.length-d.replicas;
    sb.cluster.pods=sb.cluster.pods.filter(p=>{
      if(toDel>0&&p.ns===d.ns&&p.owner===d.name){toDel--;return false}
      return true;
    });
  }
}
function hasAnyuid(sb,ns,sa){
  return sb.cluster.sccBindings.some(b=>b.ns===ns&&b.scc==='anyuid'&&(b.sa===sa||b.user===`system:serviceaccount:${ns}:${sa}`));
}
function applyManifest(sb,obj,fallbackNs){
  if(!obj||!obj.kind)return{err:1,txt:'error: no kind specified in manifest'};
  const kind=String(obj.kind);
  const meta=obj.metadata||{};
  const name=meta.name;
  const ns=meta.namespace||fallbackNs;
  if(!name)return{err:1,txt:`error: metadata.name is required for ${kind}`};
  const c=sb.cluster;
  if(kind==='Namespace'){
    c.projects.add(name);
    return{txt:`namespace/${name} configured`};
  }
  if(kind==='Project'){
    if(obj.apiVersion&&String(obj.apiVersion).includes('config.openshift.io')){
      c.projectConfig=obj;
      return{txt:`project.config.openshift.io/${name} configured`};
    }
    c.projects.add(name);
    return{txt:`project/${name} configured`};
  }
  if(kind==='LimitRange'){
    const idx=c.limitranges.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,limits:obj.spec?.limits||[]};
    if(idx>=0)c.limitranges[idx]=rec;else c.limitranges.push(rec);
    return{txt:`limitrange/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='Template'){
    const idx=c.templates.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,objects:obj.objects||[]};
    if(idx>=0)c.templates[idx]=rec;else c.templates.push(rec);
    return{txt:`template.template.openshift.io/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='Application'){
    const idx=c.applications.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,spec:obj.spec||{}};
    if(idx>=0)c.applications[idx]=rec;else c.applications.push(rec);
    return{txt:`application.argoproj.io/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='OperatorGroup'){
    const idx=c.operatorgroups.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,targetNamespaces:obj.spec?.targetNamespaces||[]};
    if(idx>=0)c.operatorgroups[idx]=rec;else c.operatorgroups.push(rec);
    return{txt:`operatorgroup.operators.coreos.com/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='Subscription'){
    const idx=c.subscriptions.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,spec:obj.spec||{}};
    if(idx>=0)c.subscriptions[idx]=rec;else c.subscriptions.push(rec);
    return{txt:`subscription.operators.coreos.com/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='MachineConfig'){
    const idx=c.machineconfigs.findIndex(x=>x.name===name);
    const rec={name,labels:meta.labels||{},spec:obj.spec||{}};
    if(idx>=0)c.machineconfigs[idx]=rec;else c.machineconfigs.push(rec);
    return{txt:`machineconfig.machineconfiguration.openshift.io/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='ConfigMap'){
    const idx=c.configmaps.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,data:obj.data||{}};
    if(idx>=0)c.configmaps[idx]=rec;else c.configmaps.push(rec);
    return{txt:`configmap/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='Secret'){
    const idx=c.secrets.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,type:obj.type||'Opaque',data:obj.data||obj.stringData||{}};
    if(idx>=0)c.secrets[idx]=rec;else c.secrets.push(rec);
    return{txt:`secret/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='ServiceAccount'){
    if(!c.serviceaccounts.some(x=>x.ns===ns&&x.name===name))c.serviceaccounts.push({ns,name});
    return{txt:`serviceaccount/${name} created`};
  }
  if(kind==='Deployment'){
    const spec=obj.spec||{};
    const tpl=spec.template?.spec||{};
    const ctr=(tpl.containers&&tpl.containers[0])||{};
    const rec={ns,name,replicas:spec.replicas??1,image:ctr.image||'ubi9/ubi:latest',sa:tpl.serviceAccountName||'default',envFrom:ctr.envFrom||[],env:ctr.env||[]};
    const idx=c.deployments.findIndex(x=>x.ns===ns&&x.name===name);
    if(idx>=0)c.deployments[idx]=rec;else c.deployments.push(rec);
    syncDeployPods(sb,rec);
    return{txt:`deployment.apps/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='Service'){
    const spec=obj.spec||{};
    const rec={ns,name,type:spec.type||'ClusterIP',ip:'172.30.'+Math.floor(10+Math.random()*200)+'.'+Math.floor(10+Math.random()*200),port:spec.ports?.[0]?.port||8080,selector:spec.selector||{app:name}};
    const idx=c.services.findIndex(x=>x.ns===ns&&x.name===name);
    if(idx>=0)c.services[idx]=rec;else c.services.push(rec);
    return{txt:`service/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='Route'){
    const spec=obj.spec||{};
    const rec={ns,name,host:spec.host||`${name}-${ns}.apps.ocp.local`,service:spec.to?.name||name,port:spec.port?.targetPort||'8080',tls:spec.tls?.termination||'None',weights:spec.alternateBackends||[]};
    const idx=c.routes.findIndex(x=>x.ns===ns&&x.name===name);
    if(idx>=0)c.routes[idx]=rec;else c.routes.push(rec);
    return{txt:`route.route.openshift.io/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='PersistentVolumeClaim'){
    const spec=obj.spec||{};
    const scName=spec.storageClassName||c.storageclasses.find(s=>s.default)?.name||'gp3-csi';
    const scOk=c.storageclasses.some(s=>s.name===scName);
    const rec={ns,name,size:spec.resources?.requests?.storage||'1Gi',mode:(spec.accessModes&&spec.accessModes[0])||'ReadWriteOnce',sc:scName,status:scOk?'Bound':'Pending'};
    const idx=c.pvcs.findIndex(x=>x.ns===ns&&x.name===name);
    if(idx>=0)c.pvcs[idx]=rec;else c.pvcs.push(rec);
    return{txt:`persistentvolumeclaim/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='NetworkPolicy'){
    const idx=c.networkpolicies.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,spec:obj.spec||{}};
    if(idx>=0)c.networkpolicies[idx]=rec;else c.networkpolicies.push(rec);
    return{txt:`networkpolicy.networking.k8s.io/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='ResourceQuota'){
    const idx=c.quotas.findIndex(x=>x.ns===ns&&x.name===name);
    const rec={ns,name,hard:obj.spec?.hard||{}};
    if(idx>=0)c.quotas[idx]=rec;else c.quotas.push(rec);
    return{txt:`resourcequota/${name} ${idx>=0?'configured':'created'}`};
  }
  if(kind==='OAuth'){
    c.oauth=obj;
    return{txt:`oauth.config.openshift.io/${name} configured`};
  }
  return{txt:`${kind.toLowerCase()}/${name} configured`};
}

/* ---------- Execute Single Command in Sandbox ---------- */
function execSandbox(sb,rawInput,uiHooks={}){
  const raw=rawInput.trim();
  if(!raw)return{txt:''};

  // Support heredoc: cat <<EOF > file.yaml\n...\nEOF
  const hd=/^cat\s+<<-?\s*['"]?(\w+)['"]?\s*(>{1,2})\s*(\S+)\s*\n([\s\S]*?)\n\1\s*$/.exec(raw);
  if(hd){
    const[, , op, target, body]=hd;
    const p=normPath(sb.cwd,target);
    sb.vfs[p]=(op==='>>'?(sb.vfs[p]||''):'')+body+'\n';
    return{txt:''};
  }

  // Handle single-line pipe or redirection
  const pipes=raw.split(/\s*\|\s*/);
  let cmdPart=pipes[0].trim();
  let redir=null;
  const rm=/^([\s\S]+?)\s*(>>?)\s*(\S+)$/.exec(cmdPart);
  if(rm&&!cmdPart.startsWith('oc ')&&!cmdPart.startsWith('kubectl ')){
    cmdPart=rm[1].trim();
    redir={op:rm[2],file:normPath(sb.cwd,rm[3])};
  }else if(rm&&pipes.length===1){
    cmdPart=rm[1].trim();
    redir={op:rm[2],file:normPath(sb.cwd,rm[3])};
  }

  let res=runCmd(sb,cmdPart,uiHooks);
  if(!res||res.clear||res.modal)return res;

  let txt=res.txt||'';
  for(const p of pipes.slice(1)){
    const a=tok(p);
    if(a[0]==='grep'){
      const inv=a.includes('-v'),ic=a.includes('-i'),pat=a.filter(x=>!/^-/.test(x))[1]||'';
      const re=new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),ic?'i':'');
      txt=txt.split('\n').filter(l=>re.test(l)!==inv).join('\n');
    }else if(a[0]==='base64'&&(a.includes('-d')||a.includes('--decode'))){
      try{txt=atob(txt.trim())}catch{txt='base64: invalid input'}
    }else if(a[0]==='head'){
      const n=+(a[1]||'').replace('-n','').replace('-','')||10;
      txt=txt.split('\n').slice(0,n).join('\n');
    }else if(a[0]==='tail'){
      const n=+(a[1]||'').replace('-n','').replace('-','')||10;
      txt=txt.split('\n').slice(-n).join('\n');
    }else if(a[0]==='wc'&&a.includes('-l')){
      txt=String(txt.split('\n').filter(Boolean).length);
    }
  }
  if(redir&&!res.err){
    sb.vfs[redir.file]=(redir.op==='>>'?(sb.vfs[redir.file]||''):'')+txt+(txt.endsWith('\n')?'':'\n');
    return{txt:''};
  }
  return{...res,txt};
}

function runCmd(sb,cmd,uiHooks){
  const a=tok(cmd);
  if(!a.length)return{txt:''};
  const c0=a[0];

  if(c0==='clear')return{clear:1};
  if(c0==='pwd')return{txt:sb.debugNode&&sb.chrooted?'/':sb.cwd};
  if(c0==='whoami')return{txt:sb.debugNode?'root':sb.user};
  if(c0==='id')return{txt:sb.debugNode?'uid=0(root) gid=0(root) groups=0(root)':'uid=1000(student) gid=1000(student) groups=1000(student)'};
  if(c0==='uname')return{txt:'Linux bastion 5.14.0-427.el9.x86_64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux'};
  if(c0==='getenforce')return{txt:'Enforcing'};
  if(c0==='chmod'||c0==='chown'||c0==='chgrp'){
    const args=a.slice(1).filter(x=>!x.startsWith('-'));
    if(args.length<2)return{err:1,txt:`${c0}: missing operand`};
    return{txt:''};
  }
  if(c0==='ps')return{txt:table([['student','1','0.0','0.1','systemd'],['student','42','0.2','1.4','/usr/bin/oc'],['student','108','0.5','2.1','nginx: worker process']],['USER','PID','%CPU','%MEM','COMMAND'])};
  if(c0==='ss'||c0==='netstat')return{txt:table([['tcp','LISTEN','0','128','0.0.0.0:8080','0.0.0.0:*','users:(("api",pid=108,fd=6))'],['tcp','LISTEN','0','128','*:6443','*:*','users:(("kube-apiserver",pid=1,fd=8))']],['Netid','State','Recv-Q','Send-Q','Local Address:Port','Peer Address:Port','Process'])};
  if(c0==='nslookup'||c0==='dig'){
    const host=a[1]||'api.loja-dev.svc.cluster.local';
    const sv=sb.cluster.services.find(s=>host.startsWith(s.name));
    return{txt:`Server:   172.30.0.10\nAddress:  172.30.0.10#53\n\nName:   ${host}\nAddress: ${sv?sv.ip:'172.30.10.5'}`};
  }
  if(c0==='ip'){
    if(a[1]==='route'||a[1]==='r')return{txt:'default via 10.0.1.1 dev eth0 proto dhcp\n10.128.0.0/14 dev tun0 proto kernel scope link\n172.30.0.0/16 via 10.128.0.1 dev tun0'};
    return{txt:'1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 10.0.1.11/24 brd 10.0.1.255 scope global eth0\n3: tun0: <UP> mtu 1400\n    inet 10.128.0.14/23 scope global tun0'};
  }
  if(c0==='exit'){
    if(sb.chrooted){sb.chrooted=false;return{txt:'exit'}}
    if(sb.debugNode){const n=sb.debugNode;sb.debugNode=null;return{txt:`Removing debug pod ${n}-debug ...`}}
    return{txt:'logout (simulated session stays open)'};
  }
  if(c0==='chroot'){
    if(sb.debugNode&&a[1]==='/host'){sb.chrooted=true;return{txt:''}}
    return{err:1,txt:`chroot: cannot change root directory to '${a[1]||''}': Operation not permitted`};
  }
  if(c0==='cd'){
    const t=normPath(sb.cwd,a[1]||'/home/student');
    if(!isDir(sb,t))return{err:1,txt:`bash: cd: ${a[1]}: No such file or directory`};
    sb.cwd=t;return{txt:''};
  }
  if(c0==='mkdir'){
    const args=a.slice(1).filter(x=>!x.startsWith('-'));
    for(const d of args)sb.vfs[normPath(sb.cwd,d)]=null;
    return{txt:''};
  }
  if(c0==='touch'){
    const args=a.slice(1).filter(x=>!x.startsWith('-'));
    for(const f of args){const p=normPath(sb.cwd,f);if(!(p in sb.vfs))sb.vfs[p]='';}
    return{txt:''};
  }
  if(c0==='rm'){
    const args=a.slice(1).filter(x=>!x.startsWith('-'));
    for(const f of args){const p=normPath(sb.cwd,f);delete sb.vfs[p];}
    return{txt:''};
  }
  if(c0==='cp'||c0==='mv'){
    const args=a.slice(1).filter(x=>!x.startsWith('-'));
    if(args.length<2)return{err:1,txt:`${c0}: missing destination file operand`};
    const src=normPath(sb.cwd,args[0]),dst=normPath(sb.cwd,args[1]);
    if(!(src in sb.vfs)||sb.vfs[src]===null)return{err:1,txt:`${c0}: cannot stat '${args[0]}': No such file`};
    sb.vfs[dst]=sb.vfs[src];
    if(c0==='mv')delete sb.vfs[src];
    return{txt:''};
  }
  if(c0==='ls'){
    const long=a.some(x=>x.startsWith('-')&&x.includes('l'));
    const target=normPath(sb.cwd,a.slice(1).find(x=>!x.startsWith('-'))||sb.cwd);
    if(!isDir(sb,target)){
      if(target in sb.vfs)return{txt:target.split('/').pop()};
      return{err:1,txt:`ls: cannot access '${target}': No such file or directory`};
    }
    const items=listDir(sb,target);
    if(!long)return{txt:items.join('  ')};
    return{txt:items.map(name=>{
      const full=target==='/'?'/'+name:target+'/'+name;
      const dir=isDir(sb,full);
      const sz=dir?4096:(sb.vfs[full]||'').length;
      return `${dir?'drwxr-xr-x':'-rw-r--r--'} 1 student student ${String(sz).padStart(5)} Dec  4 20:25 ${name}`;
    }).join('\n')};
  }
  if(c0==='cat'){
    const f=a.slice(1).find(x=>!x.startsWith('-'));
    if(!f)return{err:1,txt:'cat: missing file operand'};
    const p=normPath(sb.cwd,f);
    if(!(p in sb.vfs)||sb.vfs[p]===null)return{err:1,txt:`cat: ${f}: No such file or directory`};
    return{txt:sb.vfs[p].replace(/\n$/,'')};
  }
  if(c0==='echo'){
    return{txt:a.slice(1).join(' ')};
  }
  if(c0==='vi'||c0==='vim'||c0==='nano'){
    const f=a[1];
    if(!f)return{err:1,txt:`${c0}: specify a filename`};
    const p=normPath(sb.cwd,f);
    const content=typeof sb.vfs[p]==='string'?sb.vfs[p]:'';
    if(uiHooks.openEditor){
      return{modal:true,editor:{title:`${c0} ${f}`,content,onSave:newTxt=>{sb.vfs[p]=newTxt;return{txt:`"${f}" written (${newTxt.split('\n').length} lines)`}}}};
    }
    return{txt:`# (${c0} editor available in browser UI)`};
  }
  if(c0==='htpasswd'){
    // htpasswd -c -B -b users.htpasswd user pass
    const pos=a.slice(1).filter(x=>!x.startsWith('-'));
    if(pos.length<3)return{err:1,txt:'Usage: htpasswd [-c] [-B] -b <passwdfile> <username> <password>'};
    const[file,user,pass]=pos;
    const p=normPath(sb.cwd,file);
    const create=a.includes('-c');
    const hash='$2y$05$'+btoa(user+':'+pass).replace(/=/g,'').slice(0,22)+'simulatedBcryptHash';
    const prev=create?'':(sb.vfs[p]||'');
    const lines=prev.split('\n').filter(l=>l&&!l.startsWith(user+':'));
    lines.push(`${user}:${hash}`);
    sb.vfs[p]=lines.join('\n')+'\n';
    return{txt:`Adding password for user ${user}`};
  }
  if(c0==='openssl'){
    if(a[1]==='req'){
      const keyOut=a[a.indexOf('-keyout')+1];
      const certOut=a[a.indexOf('-out')+1];
      if(keyOut)sb.vfs[normPath(sb.cwd,keyOut)]='-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCsimulatedKey\n-----END PRIVATE KEY-----\n';
      if(certOut)sb.vfs[normPath(sb.cwd,certOut)]='-----BEGIN CERTIFICATE-----\nMIIDXTCCAkWgAwIBAgIJALsimulatedCertSelfSigned0DQYJKoZIhvcNAQELBQAw\n-----END CERTIFICATE-----\n';
      return{txt:`Generating a RSA private key\n........+++++\nwriting new private key to '${keyOut||'key.pem'}'`};
    }
    return{txt:'OpenSSL 3.2.2 (simulated)'};
  }
  if(c0==='curl'){
    const url=a.find(x=>/^https?:\/\//.test(x));
    if(!url)return{err:1,txt:'curl: try \'curl --help\' or provide a URL'};
    const u=new URL(url);
    const rt=sb.cluster.routes.find(r=>r.host===u.hostname||url.includes(r.host));
    if(rt){
      if(u.protocol==='https:'&&rt.tls==='None')return{err:1,txt:`curl: (35) OpenSSL SSL_connect: SSL_ERROR_SYSCALL in connection to ${u.hostname}:443 (Route has no TLS)`};
      return{txt:`HTTP/1.1 200 OK\nServer: OpenShift-Router\nX-Route: ${rt.name} (${rt.tls})\n\n{"status":"ok","service":"${rt.service}"}`};
    }
    const sv=sb.cluster.services.find(s=>u.hostname===s.name||u.hostname.startsWith(s.name+'.'));
    if(sv)return{txt:`HTTP/1.1 200 OK\n{"status":"ok","service":"${sv.name}"}`};
    return{err:1,txt:`curl: (6) Could not resolve host: ${u.hostname}`};
  }
  if(c0==='systemctl'){
    const act=a[1]||'status',svc=(a[2]||'kubelet').replace(/\.service$/,'');
    if(!sb.debugNode)return{err:1,txt:'System has not been booted with systemd in this container. Run `oc debug node/<name>` + `chroot /host` first.'};
    if(act==='status')return{txt:`● ${svc}.service - ${svc==='kubelet'?'Kubernetes Kubelet':'Open Container Initiative CRI-O Daemon'}\n   Loaded: loaded (/usr/lib/systemd/system/${svc}.service; enabled)\n   Active: active (running) since Fri 2026-12-04 18:00:00 UTC; 2h ago`};
    return{txt:`${svc}.service ${act}ed`};
  }
  if(c0==='journalctl'){
    if(!sb.debugNode)return{err:1,txt:'No journal files found in container. Use `oc debug node/<name>` + `chroot /host`.'};
    return{txt:`Dec 04 20:20:01 ${sb.debugNode} kubelet[1420]: I1204 20:20:01.102341 1420 status_manager.go:195] "Pod status synced"\nDec 04 20:21:14 ${sb.debugNode} crio[1290]: time="2026-12-04 20:21:14" level=info msg="Container running"`};
  }

  if(c0==='tkn'){
    const sub=a[1],act=a[2];
    if(sub==='pipeline'&&act==='start'){
      const pname=a[3]||'build-deploy';
      const ws=a.find(x=>x.startsWith('--workspace='))||a[a.indexOf('-w')+1]||'';
      const pr={ns:sb.project,name:`${pname}-run-${Math.random().toString(36).slice(2,6)}`,pipeline:pname,workspace:ws,status:'Succeeded'};
      sb.cluster.pipelineruns.push(pr);
      return{txt:`PipelineRun started: ${pr.name}\n\nIn order to track the PipelineRun progress run:\ntkn pipelinerun logs ${pr.name} -f -n ${sb.project}`};
    }
    if(sub==='pipelinerun'||sub==='pr'){
      return sb.cluster.pipelineruns.length?{txt:table(sb.cluster.pipelineruns.map(r=>[r.name,'True',r.status,'1m']),['NAME','SUCCEEDED','REASON','STARTED'])}:{txt:'No PipelineRuns found'};
    }
    return{txt:'tkn pipeline start | pipelinerun list'};
  }
  if(c0==='helm'){
    const sub=a[1];
    if(sub==='install'||sub==='upgrade'){
      const rel=a[2]||'app',chart=a[3]||'bitnami/nginx';
      sb.cluster.helmReleases.push({ns:sb.project,name:rel,chart,status:'deployed'});
      return{txt:`NAME: ${rel}\nNAMESPACE: ${sb.project}\nSTATUS: deployed\nREVISION: 1`};
    }
    if(sub==='list'||sub==='ls')return{txt:table(sb.cluster.helmReleases.map(r=>[r.name,r.ns,'1','deployed',r.chart]),['NAME','NAMESPACE','REVISION','STATUS','CHART'])};
    return{txt:'helm install | list'};
  }
  if(c0==='oc'||c0==='kubectl'||c0==='k'){
    return runOc(sb,a.slice(1),uiHooks);
  }
  return{err:1,txt:`bash: ${c0}: command not found`};
}

/* ---------- Stateful oc / kubectl interpreter ---------- */
function runOc(sb,args,uiHooks){
  let ns=sb.project,allNs=false,outFmt='',dryRun=false;
  const rest=[];
  for(let i=0;i<args.length;i++){
    const x=args[i];
    if((x==='-n'||x==='--namespace')&&args[i+1]){ns=args[++i];}
    else if(x.startsWith('--namespace='))ns=x.split('=')[1];
    else if(x==='-A'||x==='--all-namespaces')allNs=true;
    else if((x==='-o'||x==='--output')&&args[i+1])outFmt=args[++i];
    else if(x.startsWith('-o='))outFmt=x.split('=')[1];
    else if(x.startsWith('--dry-run'))dryRun=true;
    else rest.push(x);
  }
  const verb=rest[0],c=sb.cluster;
  if(!verb)return{txt:'OpenShift Client (oc) — type `oc get pods`, `oc new-project`, `oc status`, `oc adm ...`'};

  if(verb==='whoami')return{txt:sb.user};
  if(verb==='project'){
    if(!rest[1])return{txt:`Using project "${sb.project}" on server "https://api.ocp.local:6443".`};
    if(!c.projects.has(rest[1]))return{err:1,txt:`error: A project named "${rest[1]}" does not exist on "https://api.ocp.local:6443".`};
    sb.project=rest[1];
    return{txt:`Now using project "${sb.project}" on server "https://api.ocp.local:6443".`};
  }
  if(verb==='projects'){
    return{txt:`You have access to the following projects:\n\n`+[...c.projects].map(p=>(p===sb.project?'  * ':'    ')+p).join('\n')};
  }
  if(verb==='new-project'){
    const pn=rest[1];if(!pn)return{err:1,txt:'error: you must specify a project name'};
    c.projects.add(pn);sb.project=pn;
    if(!c.serviceaccounts.some(s=>s.ns===pn&&s.name==='default'))c.serviceaccounts.push({ns:pn,name:'default'});
    return{txt:`Now using project "${pn}" on server "https://api.ocp.local:6443".`};
  }
  if(verb==='status'){
    const deps=c.deployments.filter(d=>d.ns===ns);
    const svcs=c.services.filter(s=>s.ns===ns);
    const rts=c.routes.filter(r=>r.ns===ns);
    const lines=[`In project ${ns} on server https://api.ocp.local:6443`,''];
    rts.forEach(r=>lines.push(`http://${r.host} (${r.tls}) -> svc/${r.service}:${r.port}`));
    svcs.forEach(s=>lines.push(`svc/${s.name} - ${s.ip}:${s.port}`));
    deps.forEach(d=>lines.push(`  deployment/${d.name} deploys ${d.image} (${d.replicas} replicas)`));
    if(!rts.length&&!svcs.length&&!deps.length)lines.push('No services, deployments, or routes in this project.');
    return{txt:lines.join('\n')};
  }
  if(verb==='new-app'){
    const src=rest.find(x=>!x.startsWith('-'))||'ubi9/httpd-24';
    const nmFlag=rest.find(x=>x.startsWith('--name='));
    const name=nmFlag?nmFlag.split('=')[1]:src.split('/').pop().split(':')[0].replace(/[^a-z0-9-]/gi,'').toLowerCase()||'app';
    const d={ns,name,replicas:1,image:src.includes('http')?`image-registry.openshift-image-registry.svc:5000/${ns}/${name}:latest`:src,sa:'default'};
    c.deployments.push(d);syncDeployPods(sb,d);
    c.services.push({ns,name,type:'ClusterIP',ip:'172.30.20.10',port:8080,selector:{app:name}});
    if(src.includes('http'))c.buildconfigs.push({ns,name,type:'Source',from:src,latest:1});
    return{txt:`--> Creating resources ...\n    deployment.apps "${name}" created\n    service "${name}" created\n--> Success\n    Run 'oc status' to view your app.`};
  }
  if(verb==='apply'){
    const fi=rest.indexOf('-f');
    const file=fi>=0?rest[fi+1]:null;
    if(!file)return{err:1,txt:'error: must specify -f <filename>'};
    const p=normPath(sb.cwd,file);
    if(!(p in sb.vfs)||sb.vfs[p]===null)return{err:1,txt:`error: the path "${file}" does not exist`};
    const docs=sb.vfs[p].split(/^---\s*$/m).map(s=>s.trim()).filter(Boolean);
    const out=[];
    for(const doc of docs){
      const obj=parseYaml(doc);
      const r=applyManifest(sb,obj,ns);
      if(r.err)return r;
      out.push(r.txt);
    }
    return{txt:out.join('\n')};
  }
  if(verb==='edit'){
    let kind=rest[1]||'',name=rest[2];
    if(kind.includes('/')){[kind,name]=kind.split('/')}
    if(!kind)return{err:1,txt:'error: specify resource to edit (e.g. oc edit oauth/cluster or oc edit deploy/api)'};
    let obj=null,label='';
    if(/^(oauth)$/i.test(kind)){obj=c.oauth;label='oauth/cluster';}
    else if(/^(project|project\.config\.openshift\.io)$/i.test(kind)){obj=c.projectConfig;label='project.config.openshift.io/cluster';}
    else if(/^(deploy|deployment|deployments)$/i.test(kind)){
      const d=c.deployments.find(x=>x.ns===ns&&(!name||x.name===name));
      if(!d)return{err:1,txt:`Error from server (NotFound): deployments.apps "${name||''}" not found`};
      obj={apiVersion:'apps/v1',kind:'Deployment',metadata:{name:d.name,namespace:d.ns},spec:{replicas:d.replicas,template:{spec:{serviceAccountName:d.sa||'default',containers:[{name:d.name,image:d.image}]}}}};
      label=`deployment.apps/${d.name}`;
    }else if(/^(route|routes)$/i.test(kind)){
      const r=c.routes.find(x=>x.ns===ns&&(!name||x.name===name));
      if(!r)return{err:1,txt:`Error from server (NotFound): routes "${name||''}" not found`};
      obj={apiVersion:'route.openshift.io/v1',kind:'Route',metadata:{name:r.name,namespace:r.ns},spec:{host:r.host,to:{kind:'Service',name:r.service},tls:r.tls==='None'?{}:{termination:r.tls}}};
      label=`route.route.openshift.io/${r.name}`;
    }else return{err:1,txt:`# (simulated oc edit supports oauth, deploy, route)`};

    if(uiHooks.openEditor){
      return{modal:true,editor:{title:`oc edit ${label}`,content:toYaml(obj),onSave:newTxt=>{
        const parsed=parseYaml(newTxt);
        return applyManifest(sb,parsed,ns);
      }}};
    }
    return{txt:`# (oc edit modal available in UI)`};
  }
  if(verb==='get'){
    let k=(rest[1]||'').toLowerCase(),n=rest[2];
    if(k.includes('/')){[k,n]=k.split('/')}
    const filt=arr=>allNs?arr:arr.filter(x=>x.ns===ns);
    if(/^(po|pod|pods)$/.test(k)){
      const list=filt(c.pods).filter(p=>!n||p.name===n);
      if(!list.length)return{txt:`No resources found in ${ns} namespace.`};
      if(outFmt==='yaml')return{txt:toYaml({apiVersion:'v1',kind:'List',items:list})};
      return{txt:table(list.map(p=>[...(allNs?[p.ns]:[]),p.name,p.ready,p.status,p.restarts,'5m',...(outFmt==='wide'?[p.node]:[])]),[...(allNs?['NAMESPACE']:[]),'NAME','READY','STATUS','RESTARTS','AGE',...(outFmt==='wide'?['NODE']:[])])};
    }
    if(/^(deploy|deployment|deployments)$/.test(k)){
      const list=filt(c.deployments).filter(d=>!n||d.name===n);
      if(!list.length)return{txt:`No resources found in ${ns} namespace.`};
      return{txt:table(list.map(d=>[...(allNs?[d.ns]:[]),d.name,`${d.replicas}/${d.replicas}`,d.replicas,d.replicas,'10m']),[...(allNs?['NAMESPACE']:[]),'NAME','READY','UP-TO-DATE','AVAILABLE','AGE'])};
    }
    if(/^(svc|service|services)$/.test(k)){
      const list=filt(c.services).filter(s=>!n||s.name===n);
      if(!list.length)return{txt:`No resources found in ${ns} namespace.`};
      return{txt:table(list.map(s=>[...(allNs?[s.ns]:[]),s.name,s.type,s.ip,`${s.port}/TCP`,'10m']),[...(allNs?['NAMESPACE']:[]),'NAME','TYPE','CLUSTER-IP','PORT(S)','AGE'])};
    }
    if(/^(route|routes)$/.test(k)){
      const list=filt(c.routes).filter(r=>!n||r.name===n);
      if(!list.length)return{txt:`No resources found in ${ns} namespace.`};
      return{txt:table(list.map(r=>[...(allNs?[r.ns]:[]),r.name,r.host,'',r.service,r.port,r.tls]),[...(allNs?['NAMESPACE']:[]),'NAME','HOST/PORT','PATH','SERVICES','PORT','TERMINATION'])};
    }
    if(/^(no|node|nodes)$/.test(k)){
      const list=c.nodes.filter(x=>!n||x.name===n);
      return{txt:table(list.map(x=>[x.name,x.status+(x.sched?'':',SchedulingDisabled'),x.role,'20d','v1.31.4']),['NAME','STATUS','ROLES','AGE','VERSION'])};
    }
    if(/^(cm|configmap|configmaps)$/.test(k)){
      const list=filt(c.configmaps).filter(x=>!n||x.name===n);
      return list.length?{txt:table(list.map(x=>[x.name,Object.keys(x.data||{}).length,'5m']),['NAME','DATA','AGE'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(secret|secrets)$/.test(k)){
      const list=filt(c.secrets).filter(x=>!n||x.name===n);
      return list.length?{txt:table(list.map(x=>[x.name,x.type,Object.keys(x.data||{}).length,'5m']),['NAME','TYPE','DATA','AGE'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(sa|serviceaccount|serviceaccounts)$/.test(k)){
      const list=filt(c.serviceaccounts).filter(x=>!n||x.name===n);
      return{txt:table(list.map(x=>[x.name,'1','5m']),['NAME','SECRETS','AGE'])};
    }
    if(/^(pvc|persistentvolumeclaim|persistentvolumeclaims)$/.test(k)){
      const list=filt(c.pvcs).filter(x=>!n||x.name===n);
      return list.length?{txt:table(list.map(x=>[x.name,x.status,'pv-'+x.name,x.size,x.mode,x.sc,'5m']),['NAME','STATUS','VOLUME','CAPACITY','ACCESS MODES','STORAGECLASS','AGE'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(sc|storageclass|storageclasses)$/.test(k)){
      return{txt:table(c.storageclasses.map(s=>[s.name+(s.default?' (default)':''),s.provisioner,'Delete','WaitForFirstConsumer']),['NAME','PROVISIONER','RECLAIMPOLICY','VOLUMEBINDINGMODE'])};
    }
    if(/^(netpol|networkpolicy|networkpolicies)$/.test(k)){
      const list=filt(c.networkpolicies);
      return list.length?{txt:table(list.map(x=>[x.name,'<all>','5m']),['NAME','POD-SELECTOR','AGE'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(co|clusteroperator|clusteroperators)$/.test(k)){
      return{txt:table(c.co.map(x=>[x.name,'4.18.6',x.avail,x.prog,x.deg,'20d']),['NAME','VERSION','AVAILABLE','PROGRESSING','DEGRADED','SINCE'])};
    }
    if(/^(mcp|machineconfigpool|machineconfigpools)$/.test(k)){
      return{txt:table(c.mcp.map(x=>[x.name,'rendered-'+x.name,x.updated,x.updating,x.degraded,x.total,x.ready,x.ready,'20d']),['NAME','CONFIG','UPDATED','UPDATING','DEGRADED','MACHINECOUNT','READYMACHINECOUNT','UPDATEDMACHINECOUNT','AGE'])};
    }
    if(/^(scc|securitycontextconstraints)$/.test(k)){
      return{txt:table([['restricted-v2','false','MustRunAsRange'],['anyuid','false','RunAsAny'],['nonroot-v2','false','MustRunAsNonRoot'],['privileged','true','RunAsAny']],['NAME','PRIV','RUNASUSER'])};
    }
    if(/^(oauth)$/.test(k)){
      return{txt:outFmt==='yaml'?toYaml(c.oauth):table([['cluster','14d']],['NAME','AGE'])};
    }
    if(/^(quota|resourcequota|resourcequotas)$/.test(k)){
      const list=filt(c.quotas);
      return list.length?{txt:table(list.map(x=>[x.name,'5m',JSON.stringify(x.hard)]),['NAME','AGE','REQUEST'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(lr|limitrange|limitranges)$/.test(k)){
      const list=filt(c.limitranges);
      return list.length?{txt:table(list.map(x=>[x.name,'5m']),['NAME','AGE'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(app|application|applications)$/.test(k)){
      const list=filt(c.applications);
      return list.length?{txt:table(list.map(x=>[x.name,'Synced','Healthy']),['NAME','SYNC STATUS','HEALTH STATUS'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(sub|subscription|subscriptions)$/.test(k)){
      const list=filt(c.subscriptions);
      return list.length?{txt:table(list.map(x=>[x.name,x.spec?.name||x.name,x.spec?.channel||'stable']),['NAME','PACKAGE','CHANNEL'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(og|operatorgroup|operatorgroups)$/.test(k)){
      const list=filt(c.operatorgroups);
      return list.length?{txt:table(list.map(x=>[x.name,'5m']),['NAME','AGE'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    if(/^(mc|machineconfig|machineconfigs)$/.test(k)){
      return c.machineconfigs.length?{txt:table(c.machineconfigs.map(x=>[x.name,'3.4.0','5m']),['NAME','GENERATEDBYCONTROLLER','AGE'])}:{txt:'No machineconfigs found.'};
    }
    if(/^(bc|buildconfig|buildconfigs)$/.test(k)){
      const list=filt(c.buildconfigs);
      return list.length?{txt:table(list.map(x=>[x.name,x.type||'Source',x.from||'Git',x.latest||1]),['NAME','TYPE','FROM','LATEST'])}:{txt:`No resources found in ${ns} namespace.`};
    }
    return{err:1,txt:`error: the server doesn't have a resource type "${k}"`};
  }
  if(verb==='create'){
    const sub=rest[1],name=rest[2];
    if(sub==='sa'||sub==='serviceaccount'){
      if(!name)return{err:1,txt:'error: NAME is required'};
      c.serviceaccounts.push({ns,name});
      return{txt:`serviceaccount/${name} created`};
    }
    if(sub==='cm'||sub==='configmap'){
      if(!name)return{err:1,txt:'error: NAME is required'};
      const data={};
      rest.filter(x=>x.startsWith('--from-literal=')).forEach(x=>{const[k,v]=x.slice(15).split('=');data[k]=v;});
      c.configmaps.push({ns,name,data});
      return{txt:`configmap/${name} created`};
    }
    if(sub==='secret'){
      const type=rest[2],sname=rest[3];
      if(!sname)return{err:1,txt:'error: NAME is required'};
      const data={};
      rest.filter(x=>x.startsWith('--from-literal=')).forEach(x=>{const[k,v]=x.slice(15).split('=');data[k]=btoa(v||'');});
      rest.filter(x=>x.startsWith('--from-file=')).forEach(x=>{const f=x.slice(12).split('=').pop();const p=normPath(sb.cwd,f);data[f.split('/').pop()]=btoa(sb.vfs[p]||'');});
      c.secrets.push({ns,name:sname,type:type==='tls'?'kubernetes.io/tls':'Opaque',data});
      return{txt:`secret/${sname} created`};
    }
    if(sub==='route'){
      const mode=rest[2],rname=rest[3];
      const svcArg=rest.find(x=>x.startsWith('--service='))?.split('=')[1]||rname;
      const hostArg=rest.find(x=>x.startsWith('--hostname='))?.split('=')[1]||`${rname||svcArg}-${ns}.apps.ocp.local`;
      const destCa=rest.find(x=>x.startsWith('--dest-ca-cert='))?.split('=')[1]||'';
      const cert=rest.find(x=>x.startsWith('--cert='))?.split('=')[1]||'';
      const finalName=rname||svcArg;
      c.routes.push({ns,name:finalName,host:hostArg,service:svcArg,port:'8080',tls:mode||'edge',destCa,cert,weights:[]});
      return{txt:`route.route.openshift.io/${finalName} created`};
    }
    if(sub==='deployment'||sub==='deploy'){
      const img=rest.find(x=>x.startsWith('--image='))?.split('=')[1]||'ubi9/httpd-24';
      const rep=Number(rest.find(x=>x.startsWith('--replicas='))?.split('=')[1]||1);
      if(dryRun&&outFmt==='yaml'){
        return{txt:toYaml({apiVersion:'apps/v1',kind:'Deployment',metadata:{name,namespace:ns},spec:{replicas:rep,selector:{matchLabels:{app:name}},template:{metadata:{labels:{app:name}},spec:{containers:[{name,image}]}}}})};
      }
      const d={ns,name,replicas:rep,image,sa:'default'};
      c.deployments.push(d);syncDeployPods(sb,d);
      return{txt:`deployment.apps/${name} created`};
    }
    return{err:1,txt:`error: unknown command "${sub}" for "oc create"`};
  }
  if(verb==='expose'){
    let t=rest[1]||'',n=rest[2];
    if(t.includes('/'))[t,n]=t.split('/');
    const svc=c.services.find(x=>x.ns===ns&&x.name===n);
    if(!svc)return{err:1,txt:`Error from server (NotFound): services "${n}" not found`};
    const host=rest.find(x=>x.startsWith('--hostname='))?.split('=')[1]||`${n}-${ns}.apps.ocp.local`;
    c.routes.push({ns,name:n,host,service:n,port:String(svc.port),tls:'None',weights:[]});
    return{txt:`route.route.openshift.io/${n} exposed`};
  }
  if(verb==='scale'){
    const t=rest[1]||'',rep=Number(rest.find(x=>x.startsWith('--replicas='))?.split('=')[1]);
    const name=t.replace(/^deploy(ment)?\//,'');
    const d=c.deployments.find(x=>x.ns===ns&&x.name===name);
    if(!d)return{err:1,txt:`Error from server (NotFound): deployments.apps "${name}" not found`};
    d.replicas=isNaN(rep)?d.replicas:rep;
    syncDeployPods(sb,d);
    return{txt:`deployment.apps/${name} scaled`};
  }
  if(verb==='set'){
    const sub=rest[1],target=(rest[2]||'').replace(/^deploy(ment)?\//,'');
    if(sub==='sa'||sub==='serviceaccount'){
      const saName=rest[3];
      const d=c.deployments.find(x=>x.ns===ns&&x.name===target);
      if(!d)return{err:1,txt:`Error from server (NotFound): deployments.apps "${target}" not found`};
      d.sa=saName;
      c.pods=c.pods.filter(p=>!(p.ns===ns&&p.owner===target));
      syncDeployPods(sb,d);
      return{txt:`deployment.apps/${target} serviceaccount updated`};
    }
    if(sub==='image'){
      const d=c.deployments.find(x=>x.ns===ns&&x.name===target);
      if(!d)return{err:1,txt:`Error from server (NotFound): deployments.apps "${target}" not found`};
      const imgPair=rest[3]||'';
      d.image=imgPair.split('=')[1]||imgPair;
      d.broken=false;
      c.pods=c.pods.filter(p=>!(p.ns===ns&&p.owner===target));
      syncDeployPods(sb,d);
      return{txt:`deployment.apps/${target} image updated`};
    }
    if(sub==='route-backends'){
      const rt=c.routes.find(x=>x.ns===ns&&x.name===target);
      if(!rt)return{err:1,txt:`Error from server (NotFound): routes "${target}" not found`};
      rt.weights=rest.slice(3).map(x=>{const[s,w]=x.split('=');return{name:s,weight:Number(w)}});
      return{txt:`route.route.openshift.io/${target} backends updated`};
    }
    if(sub==='env'){
      if(rest[2]?.startsWith('bc/')){
        const bcName=rest[2].slice(3);
        const bc=c.buildconfigs.find(x=>x.ns===ns&&x.name===bcName);
        if(!bc)return{err:1,txt:`Error from server (NotFound): buildconfigs "${bcName}" not found`};
        bc.env=bc.env||[];
        rest.slice(3).forEach(x=>{if(x.includes('='))bc.env.push(x)});
        return{txt:`buildconfig.build.openshift.io/${bcName} updated`};
      }
      const d=c.deployments.find(x=>x.ns===ns&&x.name===target);
      if(!d)return{err:1,txt:`Error from server (NotFound): deployments.apps "${target}" not found`};
      const from=rest.find(x=>x.startsWith('--from='))?.split('=')[1];
      if(from){d.envFrom=d.envFrom||[];d.envFrom.push(from);}
      return{txt:`deployment.apps/${target} updated`};
    }
    if(sub==='probe'){
      const d=c.deployments.find(x=>x.ns===ns&&x.name===target);
      if(!d)return{err:1,txt:`Error from server (NotFound): deployments.apps "${target}" not found`};
      if(rest.includes('--readiness'))d.readiness=true;
      if(rest.includes('--liveness'))d.liveness=true;
      return{txt:`deployment.apps/${target} updated`};
    }
    if(sub==='volume'){
      const d=c.deployments.find(x=>x.ns===ns&&x.name===target);
      if(!d)return{err:1,txt:`Error from server (NotFound): deployments.apps "${target}" not found`};
      const secName=rest.find(x=>x.startsWith('--secret-name='))?.split('=')[1];
      const mnt=rest.find(x=>x.startsWith('--mount-path='))?.split('=')[1]||rest[rest.indexOf('-m')+1]||'/mnt';
      if(secName){d.volumes=d.volumes||[];d.volumes.push({secret:secName,mountPath:mnt});}
      return{txt:`deployment.apps/${target} updated`};
    }
    return{txt:`${target} updated`};
  }
  if(verb==='start-build'){
    const bcName=(rest[1]||'').replace(/^bc\//,'');
    const bc=c.buildconfigs.find(x=>x.ns===ns&&x.name===bcName);
    if(!bc)return{err:1,txt:`Error from server (NotFound): buildconfigs "${bcName}" not found`};
    bc.latest=(bc.latest||1)+1;
    if(rest.some(x=>x.startsWith('--from-dir')))bc.binary=true;
    return{txt:`Uploading directory "." as binary input for the build ...\nbuild.build.openshift.io/${bcName}-${bc.latest} started\nPush successful`};
  }
  if(verb==='adm'){
    const sub=rest[1];
    if(sub==='cordon'||sub==='uncordon'){
      const nd=c.nodes.find(x=>x.name===rest[2]);
      if(!nd)return{err:1,txt:`Error from server (NotFound): nodes "${rest[2]}" not found`};
      nd.sched=(sub==='uncordon');
      return{txt:`node/${nd.name} ${sub}ed`};
    }
    if(sub==='drain'){
      const nd=c.nodes.find(x=>x.name===rest[2]);
      if(!nd)return{err:1,txt:`Error from server (NotFound): nodes "${rest[2]}" not found`};
      nd.sched=false;
      const evicted=c.pods.filter(p=>p.node===nd.name);
      c.pods=c.pods.filter(p=>p.node!==nd.name);
      c.deployments.forEach(d=>syncDeployPods(sb,d));
      return{txt:`node/${nd.name} cordoned\n`+evicted.map(p=>`evicting pod ${p.ns}/${p.name}`).join('\n')+`\nnode/${nd.name} drained`};
    }
    if(sub==='policy'){
      const act=rest[2],roleOrScc=rest[3],target=rest.find(x=>!x.startsWith('-')&&x!==rest[0]&&x!==rest[1]&&x!==rest[2]&&x!==rest[3]);
      const zIdx=rest.indexOf('-z');
      const saName=zIdx>=0?rest[zIdx+1]:null;
      if(act==='add-scc-to-user'&&saName){
        c.sccBindings.push({ns,scc:roleOrScc,sa:saName});
        // Re-sync deployments using that SA
        c.deployments.filter(d=>d.ns===ns&&d.sa===saName).forEach(d=>{
          c.pods=c.pods.filter(p=>!(p.ns===ns&&p.owner===d.name));
          syncDeployPods(sb,d);
        });
        return{txt:`clusterrole.rbac.authorization.k8s.io/system:openshift:scc:${roleOrScc} added: "${saName}"`};
      }
      if(act==='add-role-to-user'||act==='add-role-to-group'){
        c.rolebindings.push({ns,role:roleOrScc,subject:target||'user',kind:act.includes('group')?'Group':'User'});
        return{txt:`role.rbac.authorization.k8s.io/${roleOrScc} added: "${target||'user'}"`};
      }
      if(act==='add-cluster-role-to-user'){
        c.rolebindings.push({ns:'*',role:roleOrScc,subject:target||'user',kind:'User'});
        return{txt:`clusterrole.rbac.authorization.k8s.io/${roleOrScc} added: "${target||'user'}"`};
      }
      return{txt:`oc adm policy ${act}: ok`};
    }
    if(sub==='groups'&&rest[2]==='new'){
      const gname=rest[3],members=rest.slice(4);
      c.groups.push({name:gname,users:members});
      return{txt:`group.user.openshift.io/${gname} created`};
    }
    if(sub==='taint'){
      const nd=c.nodes.find(x=>x.name===rest[3]);
      if(nd)nd.taints.push(rest[4]||'');
      return{txt:`node/${rest[3]} tainted`};
    }
    if(sub==='must-gather')return{txt:`[must-gather] OUT Wrote inspect data to must-gather.local.12345/`};
    if(sub==='create-bootstrap-project-template'){
      return{txt:toYaml({apiVersion:'template.openshift.io/v1',kind:'Template',metadata:{name:'project-request',namespace:'openshift-config'},objects:[{apiVersion:'project.openshift.io/v1',kind:'Project',metadata:{name:'${PROJECT_NAME}'}}]})};
    }
    if(sub==='node-logs'){
      const nd=rest[2]||'worker-1';
      c.nodeLogsChecked.push(nd);
      return{txt:`Dec 04 20:55:01 ${nd} kubelet[1420]: I1204 20:55:01.102341 1420 kubelet.go:2100] "SyncLoop (PLEG): event for pod"`};
    }
    if(sub==='top'){
      const what=rest[2]||'nodes';
      if(what==='nodes')return{txt:table(c.nodes.map(x=>[x.name,'340m','11%','2410Mi','30%']),['NAME','CPU(cores)','CPU%','MEMORY(bytes)','MEMORY%'])};
      return{txt:table(c.pods.filter(p=>p.ns===ns).map(p=>[p.name,'45m','128Mi']),['NAME','CPU(cores)','MEMORY(bytes)'])};
    }
    return{txt:`oc adm ${sub||''}: ok`};
  }
  if(verb==='debug'){
    const tg=rest[1]||'node/worker-1';
    const nodeName=tg.replace(/^node\//,'');
    if(!c.nodes.some(n=>n.name===nodeName))return{err:1,txt:`Error from server (NotFound): nodes "${nodeName}" not found`};
    sb.debugNode=nodeName;sb.chrooted=false;
    return{txt:`Starting pod/${nodeName}-debug ...\nTo use host binaries, run \`chroot /host\`\nsh-5.1#`};
  }
  if(verb==='delete'){
    let k=rest[1]||'',n=rest[2];
    if(k.includes('/'))[k,n]=k.split('/');
    if(/^(po|pod|pods)$/.test(k)){
      c.pods=c.pods.filter(p=>!(p.ns===ns&&p.name===n));
      c.deployments.filter(d=>d.ns===ns).forEach(d=>syncDeployPods(sb,d));
      return{txt:`pod "${n}" deleted`};
    }
    if(/^(route|routes)$/.test(k)){
      c.routes=c.routes.filter(r=>!(r.ns===ns&&r.name===n));
      return{txt:`route.route.openshift.io "${n}" deleted`};
    }
    if(/^(secret|secrets)$/.test(k)){
      c.secrets=c.secrets.filter(s=>!(s.ns===ns&&s.name===n));
      if(ns==='kube-system'&&n==='kubeadmin')c.kubeadminRemoved=true;
      return{txt:`secret "${n}" deleted`};
    }
    return{txt:`${k} "${n||''}" deleted`};
  }
  if(verb==='logs'){
    const n=(rest[1]||'').replace(/^pod\//,'');
    const p=c.pods.find(x=>x.ns===ns&&x.name===n);
    if(!p)return{err:1,txt:`Error from server (NotFound): pods "${n}" not found`};
    if(p.status==='CrashLoopBackOff')return{txt:`[ERROR] Permission denied or missing env var.\nCheck SCC / ConfigMap / Image.`};
    return{txt:`2026-12-04T20:25:00Z INFO Listening on :8080\n2026-12-04T20:25:05Z INFO GET /healthz 200 OK`};
  }
  if(verb==='describe'){
    let k=rest[1]||'',n=rest[2];
    if(k.includes('/'))[k,n]=k.split('/');
    if(/^(po|pod|pods)$/.test(k)){
      const p=c.pods.find(x=>x.ns===ns&&(!n||x.name===n));
      if(!p)return{err:1,txt:`Error from server (NotFound): pods "${n||''}" not found`};
      return{txt:`Name:         ${p.name}\nNamespace:    ${p.ns}\nNode:         ${p.node}\nStatus:       ${p.status}\nServiceAccount: ${p.sa}\nImage:        ${p.image}\nEvents:\n  ${p.status==='CrashLoopBackOff'?'Warning  BackOff  kubelet  Back-off restarting failed container':'Normal   Started  kubelet  Started container'}`};
    }
    if(/^(pvc)$/.test(k)){
      const p=c.pvcs.find(x=>x.ns===ns&&(!n||x.name===n));
      if(!p)return{err:1,txt:`Error from server (NotFound): pvc "${n||''}" not found`};
      return{txt:`Name:          ${p.name}\nNamespace:     ${p.ns}\nStorageClass:  ${p.sc}\nStatus:        ${p.status}\nCapacity:      ${p.size}\nAccess Modes:  ${p.mode}`};
    }
    return{txt:`# describe ${k} ${n||''}`};
  }
  if(verb==='autoscale'){
    const name=(rest[1]||'api').replace(/^deploy(ment)?\//,'');
    const min=Number(rest.find(x=>x.startsWith('--min='))?.split('=')[1]||1);
    const max=Number(rest.find(x=>x.startsWith('--max='))?.split('=')[1]||5);
    const cpu=Number(rest.find(x=>x.startsWith('--cpu-percent='))?.split('=')[1]||80);
    c.hpas.push({ns,name,min,max,cpu});
    return{txt:`horizontalpodautoscaler.autoscaling/${name} autoscaled`};
  }
  if(verb==='secrets'){
    if(rest[1]==='link'){
      const sa=rest[2],sec=rest[3];
      if(!sa||!sec)return{err:1,txt:'error: specify serviceaccount and secret'};
      c.linkedSecrets.push({ns,sa,secret:sec,forPull:rest.includes('--for=pull')});
      return{txt:`serviceaccount/${sa} linked with secret/${sec}`};
    }
    return{err:1,txt:'oc secrets link <sa> <secret> [--for=pull]'};
  }
  if(verb==='api-resources'){
    return{txt:table([
      ['pods','po','v1','true','Pod'],
      ['services','svc','v1','true','Service'],
      ['deployments','deploy','apps/v1','true','Deployment'],
      ['routes','','route.openshift.io/v1','true','Route'],
      ['buildconfigs','bc','build.openshift.io/v1','true','BuildConfig'],
      ['imagestreams','is','image.openshift.io/v1','true','ImageStream'],
      ['projects','','project.openshift.io/v1','false','Project'],
      ['clusteroperators','co','config.openshift.io/v1','false','ClusterOperator'],
      ['oauths','','config.openshift.io/v1','false','OAuth'],
      ['machineconfigs','mc','machineconfiguration.openshift.io/v1','false','MachineConfig'],
      ['securitycontextconstraints','scc','security.openshift.io/v1','false','SecurityContextConstraints'],
      ['applications','app','argoproj.io/v1alpha1','true','Application'],
      ['servicemonitors','','monitoring.coreos.com/v1','true','ServiceMonitor']
    ],['NAME','SHORTNAMES','APIVERSION','NAMESPACED','KIND'])};
  }
  if(verb==='explain'){
    const k=(rest[1]||'pod').toLowerCase();
    const EX={
      'route':'KIND: Route (route.openshift.io/v1)\nFIELDS:\n  spec.host <string> · spec.to <RouteTargetReference> · spec.port <RoutePort> · spec.tls <TLSConfig>',
      'route.spec.tls':'KIND: Route (route.openshift.io/v1)\nFIELD: spec.tls <Object>\nFIELDS:\n  termination <string> (edge | passthrough | reencrypt)\n  insecureEdgeTerminationPolicy <string> (Allow | Redirect | None)\n  certificate <string> · key <string> · caCertificate <string> · destinationCACertificate <string>',
      'pod':'KIND: Pod (v1)\nFIELDS:\n  spec.containers <[]Container> · spec.initContainers <[]Container> · spec.serviceAccountName <string> · spec.volumes <[]Volume>',
      'deploy':'KIND: Deployment (apps/v1)\nFIELDS:\n  spec.replicas <integer> · spec.selector <LabelSelector> · spec.strategy <DeploymentStrategy> · spec.template <PodTemplateSpec>',
      'netpol':'KIND: NetworkPolicy (networking.k8s.io/v1)\nFIELDS:\n  spec.podSelector <LabelSelector> · spec.policyTypes <[]string> (Ingress | Egress) · spec.ingress <[]NetworkPolicyIngressRule>',
      'pvc':'KIND: PersistentVolumeClaim (v1)\nFIELDS:\n  spec.accessModes <[]string> (ReadWriteOnce | ReadWriteMany | ReadOnlyMany) · spec.storageClassName <string> · spec.resources.requests.storage <Quantity>',
      'servicemonitor':'KIND: ServiceMonitor (monitoring.coreos.com/v1)\nFIELDS:\n  spec.selector <LabelSelector> (matches Service!) · spec.endpoints <[]Endpoint> (port, path, interval)'
    };
    return{txt:EX[k]||`KIND:     ${rest[1]||'Pod'}\nVERSION:  v1\nDESCRIPTION:\n  Use oc get <kind> -o yaml or try: oc explain route.spec.tls | pod | netpol | pvc | servicemonitor`};
  }
  return{err:1,txt:`error: unknown command "${verb}" for "oc"`};
}

window.OCPSandbox={createSandbox,execSandbox,parseYaml,toYaml,normPath};
})();
