/* OpenShift Visual — data/scenes.js
   Estrutura das cenas das 19 lições (neutra em relação ao idioma).
   Textos ficam em i18n/pt.js e i18n/en.js. */
window.LESSON_ORDER=[
  'linuxbasics','netproxy','containers','podsandworkers','planes','yamlapi',
  'intro','layers','abstractions','api','cluster',
  'projects','builds','pods','workloads','rollout','appexamples','distapps',
  'service','network','netpol',
  'rbac','scc','config',
  'storage','sched','operators','gitops','observability',
  'nodefail','upgrades','trouble'
];

window.buildScenes=function(H){
const{node,nodes,pod,blk,cp,users,kub,SV,ING,at,tl}=H;
const PP=(id,i,lx,ly,...r)=>{const p=pod(id,i,0,...r);p.x+=lx-1.4;p.y+=ly-1.3;return p};
const cpb=(hi,bad={},c)=>{const a=cp(hi,c);a.forEach(e=>{if(bad[e.id]){Object.assign(e,bad[e.id])}});return a};
const UR=at(-3,-13);
const bigNode=()=>({id:'bn',t:'slab',x:0,y:-1,w:13,d:9,th:12,c:'paper',lb:'worker-1'});
const podSlab=(id,c,lb,st)=>({id,t:'slab',x:2.5,y:1,w:8.5,d:5.5,z:12,th:10,c,lb,st,lr:1});
const vol=(id,c)=>({id,t:'slab',x:3.3,y:4.9,w:6.9,d:1.1,z:22,th:5,c,lb:''});
const SVE=(b,m)=>SV(b,...at(9.3,-6.1),m);
const UE=n=>users(n,...at(9.3,-19));
const wNodes=(o={})=>[0,1,2].map(i=>node(i,{lb:'worker-'+(i+1),...(o[i]||{})}));

return {
linuxbasics:{min:12,lvl:'beg',mod:0,steps:[
 {k:'conceito',s:()=>({e:[node(1,{lb:'Servidor Linux'}),pod('kr',1,1,'violet','Kernel Linux',{ic:'srv',b:[tl('kernelMgr')]})]})},
 {k:'conceito',cmd:'ps aux',s:()=>({e:[node(1,{lb:'Servidor Linux'}),pod('p1',1,0,'ok','nginx (PID 42)',{ic:'web'}),pod('p2',1,3,'other','systemd (PID 1)',{ic:'loop'})],f:[['p2','p1',1]]})},
 {k:'conceito',cmd:'id',s:()=>({e:[blk('u0',...at(6,-15),'red','root (UID 0)',{s:2,h:30,ic:'user'}),blk('u1',...at(16,-15),'green','app (UID 1000)',{s:2,h:30,ic:'user',b:[tl('permUid')]})],f:[['u1','u0',1]]})},
 {k:'conceito',cmd:'curl http://api:8080',s:()=>({e:[blk('dns',...at(14,-18),'violet','DNS',{s:2,h:28,ic:'globe'}),node(1,{lb:'10.0.1.11'}),pod('w',1,0,'web','web :80',{ic:'web'}),pod('a',1,3,'ok','api :8080')],f:[['w','dns',1],['w','a',2]]})},
 {k:'conceito',s:()=>({e:[node(0,{lb:'VM (OS inteiro)'}),node(2,{lb:'Linux (Processos)'}),pod('vm',0,1,'other','Guest OS',{ic:'srv'}),pod('pr',2,1,'new','App isolado',{ic:'box'})]})},
 {k:'resumo',s:()=>({e:[blk('hw',...at(4,-16),'paper','CPU / RAM / Disco',{s:2,h:28,ic:'srv'}),blk('kr',...at(13,-16),'violet','Kernel + systemd',{s:2.1,h:30,ic:'loop'}),blk('net',...at(22,-16),'orange','IP + Porta + DNS',{s:2.1,h:30,ic:'globe'})],f:[['hw','kr',2],['kr','net',2]]})}
]},

netproxy:{min:14,lvl:'beg',mod:0,steps:[
 {k:'conceito',cmd:'ip addr',s:()=>({e:[UE(4),blk('nat',...at(5,-13),'orange','NAT / Gateway',{s:2,h:28,ic:'globe'}),blk('dns',...at(15,-18),'violet','CoreDNS :53',{s:2,h:28,ic:'globe'}),...wNodes(),pod('a0',0,1,'ok','10.128.0.14:8080'),pod('d0',2,1,'ok','10.128.2.9:5432',{ic:'db'})],f:[['u','nat',2],['nat','dns',1],['nat','a0',2],['a0','d0',1]]})},
 {k:'conceito',s:()=>({e:[UE(6),blk('fp',...at(3,-14),'paper','Forward Proxy',{s:1.9,h:26,ic:'shield'}),ING(),SVE('ClusterIP'),...wNodes(),pod('a0',0,1,'ok','api :8080'),pod('a1',1,1,'ok','api :8080')],f:[['u','fp',1],['fp','ing',2,'tls'],['ing','sv',2],['sv','a0',2],['sv','a1',2]]})},
 {k:'conceito',cmd:'curl -v http://api:8080',s:()=>({e:[blk('cli',...at(5,-16),'blue','POST /orders (Bearer)',{s:2.2,h:32,ic:'term'}),SVE('172.30.10.5'),...wNodes(),pod('a0',1,1,'ok','201 Created',{ic:'api'})],f:[['cli','sv',2,'tls'],['sv','a0',2]]})},
 {k:'conceito',s:()=>({e:[blk('rest',...at(3,-16),'blue','REST / JSON',{s:2,h:28,ic:'api'}),blk('gql',...at(11,-16),'violet','GraphQL /gql',{s:2,h:28,ic:'loop'}),blk('grp',...at(19,-16),'orange','gRPC (HTTP/2)',{s:2,h:28,ic:'box'}),blk('ws',...at(27,-16),'green','WebSocket wss://',{s:2,h:28,ic:'globe'})],f:[['rest','gql',1],['gql','grp',1],['grp','ws',1]]})},
 {k:'conceito',cmd:'oc get --raw /api/v1/namespaces',s:()=>({e:[UE(6),ING(),SVE('ClusterIP'),...cp(['api','etcd']),...wNodes(),pod('a0',1,1,'ok','api :8080')],f:[['u','ing',2,'tls'],['ing','sv',2],['sv','a0',2],['a0','api',1,'tls'],['api','etcd',2]]})},
 {k:'resumo',s:()=>({e:[blk('ip',...at(4,-16),'blue','IP + CIDR + DNS',{s:2,h:28,ic:'globe'}),blk('px',...at(13,-16),'orange','HAProxy (L7 TLS)',{s:2.1,h:30,ic:'shield'}),blk('ap',...at(22,-16),'green','REST / gRPC / WS',{s:2.1,h:30,ic:'api'})],f:[['ip','px',2],['px','ap',2]]})}
]},

containers:{min:11,lvl:'beg',mod:0,steps:[
 {k:'problema',s:()=>({e:[node(0,{lb:'Meu Notebook'}),node(2,{lb:'Servidor Prod'}),pod('a0',0,1,'ok','Python 3.11'),pod('a1',2,1,'dead','Python 3.8!',{b:[tl('down'),'bad']})],f:[['a0','a1',2,'bad']]})},
 {k:'solucao',s:()=>({e:[blk('img',...at(14,-15),'blue','Imagem OCI',{s:2.3,h:34,ic:'box',b:[tl('frozenRecipe')]})]})},
 {k:'conceito',cmd:'crictl ps',s:()=>({e:[node(1,{lb:'Worker Linux'}),pod('c1',1,1,'cont','Container app',{ic:'box',b:[tl('linuxKernel')]})]})},
 {k:'conceito',s:()=>({e:[node(0,{lb:'VM Pesada (GBs)'}),node(2,{lb:'Container (MBs)'}),pod('vm',0,1,'other','Kernel + OS',{ic:'srv',b:[tl('booting')]}),pod('ct',2,1,'new','Só o App',{ic:'box'})]})},
 {k:'conceito',s:()=>({e:[blk('reg',...at(8,-15),'yellow','Registry (Quay/OCP)',{s:2.2,h:32,ic:'db'}),...wNodes(),pod('p0',0,1,'new','app:1.0',{ic:'box'})],f:[['reg','p0',2]]})},
 {k:'resumo',s:()=>({e:[blk('reg',...at(6,-16),'yellow','Registry',{s:2,h:28,ic:'db'}),blk('img',...at(15,-16),'blue','Imagem OCI',{s:2,h:28,ic:'box'}),blk('ct',...at(24,-16),'green','Container CRI-O',{s:2.1,h:30,ic:'box'})],f:[['reg','img',2],['img','ct',2]]})}
]},

podsandworkers:{min:10,lvl:'beg',mod:0,steps:[
 {k:'conceito',cmd:'oc get nodes',s:()=>({e:[...wNodes(),pod('p0',0,1,'ok','app'),pod('p1',1,1,'ok','app'),pod('p2',2,1,'ok','db',{ic:'db'})]})},
 {k:'conceito',cmd:'oc get pods -o wide',s:()=>({e:[bigNode(),podSlab('pd','blue','Pod · 10.128.0.14'),blk('ca',4,3.6,'orange','app',{z:22,s:2.2,h:34,ic:'box'})]})},
 {k:'conceito',s:()=>({e:[bigNode(),podSlab('pd','blue','Pod · localhost'),blk('ca',4,3.6,'orange','app',{z:22,s:2,h:30,ic:'box'}),blk('sc',9.6,2.2,'violet','sidecar',{z:22,s:2,h:30,ic:'log'})],f:[['ca','sc',2]]})},
 {k:'problema',s:()=>({e:[...wNodes(),pod('p0',0,1,'dead','pod-antigo',{b:[tl('down'),'bad']}),pod('p1',1,1,'new','pod-novo',{b:['novo IP!','ok']})]})},
 {k:'resumo',s:()=>({e:[...wNodes(),pod('w0',0,1,'ok','Pod web'),pod('w1',1,1,'ok','Pod api'),pod('w2',2,1,'ok','Pod db',{ic:'db'})]})},
]},

planes:{min:11,lvl:'beg',mod:0,steps:[
 {k:'conceito',s:()=>({e:[blk('cp',...at(8,-15),'violet',tl('controlPlane'),{s:2.4,h:36,ic:'shield',b:['Gerência']}),blk('dp',...at(22,-15),'blue',tl('dataPlane'),{s:2.4,h:36,ic:'srv',b:['Execução']})],f:[['cp','dp',2]]})},
 {k:'conceito',cmd:'oc get co',s:()=>({e:[...cp(['api','etcd','sched','ctrl']),...wNodes()],l:[['cp','n0','d'],['cp','n1','d'],['cp','n2','d']]})},
 {k:'conceito',cmd:'oc get pods',s:()=>({e:[UE(6),blk('rt',...at(14,-18),'orange','Router (HAProxy)',{s:2.1,h:30,ic:'globe'}),...wNodes(),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api')],f:[['u','rt',2,'tls'],['rt','a0',2],['rt','a1',2]]})},
 {k:'tradeoff',s:()=>({e:[UE(6),...cpb([],{api:{st:'dead',b:[tl('down'),'bad']}}),...wNodes(),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api')],f:[['u','a0',2],['u','a1',2]]})},
 {k:'resumo',s:()=>({e:[...cp(['api','etcd','sched','ctrl']),...wNodes({0:{st:'hi'},1:{st:'hi'},2:{st:'hi'}}),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api')],l:[['cp','n0'],['cp','n1']]})}
]},

yamlapi:{min:10,lvl:'beg',mod:0,steps:[
 {k:'conceito',cmd:'oc whoami',s:()=>({e:[kub('oc CLI'),blk('api',...at(16,-15),'violet','API Server (HTTP/JSON)',{s:2.4,h:36,ic:'api'}),...cp(['etcd'])],f:[['kc','api',2,'tls'],['api','etcd',2]]})},
 {k:'conceito',s:()=>({e:[blk('imp',...at(6,-15),'paper','Imperativo (comandos)',{s:2.1,h:30,ic:'term'}),blk('dec',...at(20,-15),'green','Declarativo (YAML)',{s:2.2,h:32,ic:'log',b:[tl('desiredState'),'ok']})],f:[['dec','imp',1]]})},
 {k:'conceito',s:()=>({e:[blk('y1',...at(4,-16),'blue','apiVersion + kind',{s:2,h:28,ic:'log'}),blk('y2',...at(14,-16),'yellow','metadata (name/ns)',{s:2,h:28,ic:'log'}),blk('y3',...at(24,-16),'green','spec (desejado)',{s:2,h:28,ic:'log'})],f:[['y1','y2',1],['y2','y3',1]]})},
 {k:'conceito',cmd:'oc apply -f deployment.yaml',s:()=>({e:[kub('oc apply -f'),...cp(['api','ctrl','etcd']),...wNodes(),pod('p0',0,1,'new','api'),pod('p1',1,1,'new','api')],f:[['kc','api',2],['api','etcd',2]],l:[['ctrl','p0','d'],['ctrl','p1','d']]})},
 {k:'resumo',s:()=>({e:[blk('ym',...at(6,-16),'yellow','YAML',{s:2,h:28,ic:'log'}),blk('ap',...at(16,-16),'violet','API + etcd',{s:2.1,h:30,ic:'api'}),...wNodes(),pod('p0',0,1,'ok','api')],f:[['ym','ap',2],['ap','p0',2]]})}
]},

intro:{min:8,lvl:'beg',mod:1,steps:[
 {k:'contexto',s:()=>({e:[{...node(1,{id:'v0',lb:tl('server')}),w:10.5,d:7},users(4,...at(2,-7)),pod('a0',1,1,'plain',tl('store'),{ic:'srv'})],f:[['u','a0',2]]})},
 {k:'problema',s:()=>({e:[...wNodes({0:{st:'down'}}),users(9,...UR),pod('w',0,1,'dead','web'),pod('w2',1,1,'cont','web',{ic:'web',m:88,b:[tl('whoRestarts')]}),pod('a1',2,1,'cont','db',{ic:'db',b:[tl('howUpdate')]})],f:[['u','w2',3,'heavy'],['u','w',2,'bad']]})},
 {k:'solucao',cmd:'oc get clusterversion',s:()=>({e:[...cp(['api','ctrl']),...wNodes(),users(9,...UR),pod('w',0,1,'ok','web',{ic:'web'}),pod('w2',1,1,'ok','web',{ic:'web'}),pod('a1',2,1,'ok','db',{ic:'db'})],l:[['cp','n0','d'],['cp','n1','d'],['cp','n2','d']],f:[['u','w2',2],['u','w',2]]})},
 {k:'conceito',cmd:'oc new-app https://github.com/org/loja',s:()=>({e:[kub('oc new-app'),blk('bc',...at(11,-15),'yellow','BuildConfig',{s:2.1,h:32,ic:'box'}),blk('rt',...at(20,-15),'orange','Route',{s:2.1,h:32,ic:'globe'}),...wNodes(),pod('w',0,1,'new','web',{ic:'web'}),pod('a1',1,1,'ok','api')],f:[['kc','bc',2],['bc','w',2],['rt','w',2]]})},
 {k:'resumo',s:()=>({e:[...cp(['api','etcd','sched','ctrl']),...wNodes({0:{st:'hi'},1:{st:'hi'},2:{st:'hi'}}),blk('rt',...at(3,-16),'orange','Router',{s:2.1,h:32,ic:'globe'}),users(9,...UR),pod('w',0,1,'ok','web',{ic:'web'}),pod('a0',1,1,'ok','api'),pod('d0',2,1,'ok','db',{ic:'db'})],f:[['u','rt',2],['rt','w',2],['w','a0',1],['a0','d0',1]]})}
]},

layers:{min:9,lvl:'beg',mod:1,steps:[
 {k:'conceito',s:()=>({e:[node(1,{lb:'RHCOS / Linux'}),pod('kr',1,1,'other','Kernel',{ic:'srv',b:[tl('linuxKernel')]})]})},
 {k:'conceito',cmd:'crictl ps',s:()=>({e:[node(1,{lb:'RHCOS / Linux'}),pod('kr',1,1,'other','CRI-O',{ic:'box',b:[tl('ociImage')]}),pod('ct',1,4,'cont','container',{ic:'box'})],f:[['kr','ct',2]]})},
 {k:'conceito',cmd:'oc get deploy,svc',s:()=>({e:[...cp(['api','ctrl']),...wNodes(),pod('p0',0,1,'ok','pod'),pod('p1',1,1,'ok','pod'),blk('sv',...at(16,-8),'orange','Service',{s:2,h:28,ic:'svc'})],f:[['sv','p0',2],['sv','p1',2]]})},
 {k:'conceito',cmd:'oc get co,route,scc',s:()=>({e:[...cp(['api','etcd','sched','ctrl']),blk('rt',...at(3,-16),'orange','Route + OAuth',{s:2.2,h:32,ic:'shield'}),blk('olm',...at(22,-16),'green','OLM + S2I + SCC',{s:2.2,h:32,ic:'box',b:[tl('ocpPlatform')]})],f:[['rt','api',2],['olm','api',2]]})},
 {k:'resumo',s:()=>({e:[blk('l1',...at(3,-16),'paper','Linux / RHCOS',{s:2,h:28,ic:'srv'}),blk('l2',...at(11,-16),'orange','CRI-O',{s:2,h:28,ic:'box'}),blk('l3',...at(19,-16),'blue',tl('k8sCore'),{s:2,h:28,ic:'pod'}),blk('l4',...at(27,-16),'green','OpenShift',{s:2.1,h:32,ic:'shield'})],f:[['l1','l2',2],['l2','l3',2],['l3','l4',2]]})}
]},

abstractions:{min:10,lvl:'beg',mod:1,steps:[
 {k:'conceito',cmd:'oc new-project loja',s:()=>({e:[node(0,{id:'ns1',lb:'K8s: Namespace'}),node(2,{id:'ns2',lb:'OCP: Project',st:'new'}),pod('rb',2,1,'new','RBAC + SCC',{ic:'shield'})]})},
 {k:'conceito',cmd:'oc expose svc/web',s:()=>({e:[UE(4),blk('k8s',...at(6,-14),'blue','K8s: Ingress',{s:2.1,h:30,ic:'globe'}),blk('ocp',...at(18,-14),'green','OCP: Route (TLS)',{s:2.2,h:32,ic:'lock',b:['Edge/Pass/Re-enc']}),pod('p0',1,1,'ok','web')],f:[['u','ocp',2,'tls'],['ocp','p0',2]]})},
 {k:'conceito',cmd:'oc get scc',s:()=>({e:[blk('pss',...at(6,-14),'paper','K8s: PSS',{s:2,h:28,ic:'shield'}),blk('scc',...at(18,-14),'violet','OCP: SCC',{s:2.2,h:32,ic:'shield',b:['restricted-v2']}),pod('p0',1,1,'ok','app',{b:[tl('randomUid')]})],f:[['scc','p0',2]]})},
 {k:'conceito',cmd:'oc new-app https://github.com/org/api',s:()=>({e:[blk('dk',...at(6,-14),'paper','Dockerfile',{s:2,h:28,ic:'box'}),blk('s2i',...at(18,-14),'yellow','S2I + ImageStream',{s:2.2,h:32,ic:'loop',b:[tl('s2iBuild')]})],f:[['s2i','dk',1]]})},
 {k:'resumo',s:()=>({e:[...cp(['api','ctrl']),blk('rt',...at(3,-16),'green','Project + Route + SCC',{s:2.2,h:32,ic:'shield'}),...wNodes(),pod('p0',0,1,'ok','app')],f:[['rt','p0',2,'tls']]})}
]},

api:{min:10,lvl:'int',mod:1,steps:[
 {k:'conceito',cmd:'oc api-resources',s:()=>({e:[kub('oc api-resources'),blk('g1',...at(10,-16),'blue','apps/v1',{s:2.1,h:30,ic:'box',b:['Deployment']}),blk('g2',...at(19,-16),'orange','route.openshift.io/v1',{s:2.1,h:30,ic:'globe',b:['Route']}),blk('g3',...at(28,-16),'violet','config.openshift.io/v1',{s:2.1,h:30,ic:'shield',b:['OAuth / Cluster']})],f:[['kc','g1',2],['kc','g2',2],['kc','g3',2]]})},
 {k:'conceito',cmd:'oc explain route.spec.tls',s:()=>({e:[kub('oc explain'),blk('api',...at(14,-15),'violet','OpenAPI Schema',{s:2.3,h:34,ic:'api',b:['route.spec.tls']}),blk('doc',...at(24,-15),'yellow','Field Docs',{s:2.1,h:30,ic:'log'})],f:[['kc','api',2],['api','doc',2]]})},
 {k:'conceito',s:()=>({e:[blk('req',...at(1,-18),'orange','oc apply',{s:1.9,h:28,ic:'term'}),blk('au',...at(8,-18),'paper','AuthN + RBAC',{s:1.9,h:28,ic:'lock'}),blk('mw',...at(15,-18),'yellow',tl('mutating'),{s:1.9,h:28,ic:'loop'}),blk('vw',...at(22,-18),'green',tl('validating'),{s:1.9,h:28,ic:'shield'}),blk('et',...at(29,-18),'violet','etcd',{s:1.9,h:28,ic:'db'})],f:[['req','au',2,'tls'],['au','mw',2],['mw','vw',2],['vw','et',2]]})},
 {k:'problema',s:()=>({e:[blk('old',...at(8,-15),'red','DeploymentConfig',{s:2.2,h:32,ic:'box',st:'dead',b:['Deprecated']}),blk('new',...at(20,-15),'green','apps/v1 Deployment',{s:2.2,h:32,ic:'box',b:['Recommended','ok']})],f:[['old','new',2]]})},
 {k:'resumo',s:()=>({e:[kub('oc CLI'),...cp(['api','etcd']),blk('cr',...at(26,-16),'green','CRDs + OpenShift APIs',{s:2.2,h:32,ic:'api'})],f:[['kc','api',2,'tls'],['api','etcd',2],['api','cr',2]]})}
]},

cluster:{min:10,lvl:'beg',mod:1,steps:[
 {k:'conceito',cmd:'oc get nodes',s:()=>({e:[...cp(['api','etcd']),...wNodes(),pod('p0',0,1,'ok','web',{ic:'web'}),pod('p1',1,1,'ok','api'),pod('p2',2,1,'ok','db',{ic:'db'})],l:[['cp','n0','d'],['cp','n1','d'],['cp','n2','d']]})},
 {k:'conceito',cmd:'oc get co',s:()=>({e:[kub('oc get co'),...cpb(['api','ctrl'],{ctrl:{b:[tl('healthy'),'ok']}}),blk('co1',...at(3,-18),'green','authentication',{s:2,h:28,ic:'shield',b:['Available']}),blk('co2',...at(11,-22),'green','ingress',{s:2,h:28,ic:'globe',b:['Available']})],f:[['kc','api',2],['api','co1',1],['api','co2',1]]})},
 {k:'conceito',cmd:'oc get mcp',s:()=>({e:[blk('mcp',...at(16.9,-16),'violet','MachineConfigPool',{s:2.4,h:34,ic:'loop',b:['worker']}),...wNodes({0:{st:'hi'},1:{st:'hi'},2:{st:'hi'}}),pod('r0',0,3,'other','RHCOS',{ic:'srv'}),pod('r1',1,3,'other','RHCOS',{ic:'srv'}),pod('r2',2,3,'other','RHCOS',{ic:'srv'})],l:[['mcp','r0'],['mcp','r1'],['mcp','r2']]})},
 {k:'conceito',cmd:'oc get pods -n openshift-apiserver',s:()=>({e:[kub('oc get pods'),...cp(['api','etcd','sched','ctrl']),...wNodes(),pod('k0',0,3,'other','cri-o',{ic:'box'}),pod('k1',1,3,'other','cri-o',{ic:'box'}),pod('k2',2,3,'other','cri-o',{ic:'box'})],f:[['kc','api',2],['api','etcd',2]]})},
 {k:'resumo',s:()=>({e:[...cp(['api','etcd','sched','ctrl']),...wNodes({0:{st:'hi'},1:{st:'hi'},2:{st:'hi'}}),pod('w0',0,1,'ok','web',{ic:'web'}),pod('a0',1,1,'ok','api'),pod('d0',2,1,'ok','db',{ic:'db'})],l:[['api','n0'],['api','n1'],['api','n2']]})}
]},

projects:{min:9,lvl:'beg',mod:2,steps:[
 {k:'conceito',cmd:'oc new-project loja-dev',s:()=>({e:[kub('oc new-project'),...cp(['api','etcd']),node(0,{id:'ns1',lb:'project: loja-dev',st:'new'}),node(2,{id:'ns2',lb:'project: loja-prod'})],f:[['kc','api',2],['api','ns1',2]]})},
 {k:'conceito',cmd:'oc projects',s:()=>({e:[blk('u1',...at(3,-15),'orange','dev-user',{s:2,h:30,ic:'user',b:['admin @ dev']}),node(0,{id:'ns1',lb:'project: loja-dev',st:'hi'}),node(2,{id:'ns2',lb:'project: loja-prod'}),pod('p0',0,1,'ok','api'),pod('p1',2,1,'other','api')],f:[['u1','ns1',2]]})},
 {k:'conceito',cmd:'oc adm create-bootstrap-project-template -o yaml',s:()=>({e:[blk('tmpl',...at(4,-15),'violet','Project Template',{s:2.1,h:30,ic:'log',b:[tl('tmplInject')]}),node(0,{id:'ns1',lb:'loja-dev',st:'new'}),pod('lr',0,1,'yellow','LimitRange',{ic:'gauge'}),pod('rq',0,4,'yellow','Quota',{ic:'gauge'})],f:[['tmpl','lr',2],['tmpl','rq',2]]})},
 {k:'conceito',cmd:'oc status',s:()=>({e:[kub('oc status'),node(0,{id:'ns1',lb:'project: loja-dev'}),pod('p0',0,1,'ok','api'),pod('p1',0,4,'ok','web',{ic:'web'}),blk('sv',...at(16,-8),'orange','svc/web',{s:2,h:28,ic:'svc'}),blk('rt',...at(16,-16),'yellow','route/web',{s:2,h:28,ic:'globe'})],f:[['kc','ns1',1],['rt','sv',2],['sv','p1',2]]})},
 {k:'resumo',s:()=>({e:[node(0,{id:'ns1',lb:'loja-dev',st:'hi'}),node(1,{id:'ns2',lb:'loja-qa'}),node(2,{id:'ns3',lb:'loja-prod'}),pod('d0',0,1,'new','app'),pod('q0',1,1,'ok','app'),pod('p0',2,1,'v2','app')]})}
]},

builds:{min:12,lvl:'beg',mod:2,steps:[
 {k:'conceito',cmd:'oc new-app python:3.11~https://github.com/org/api',s:()=>({e:[blk('git',...at(3,-15),'paper',tl('gitRepo'),{s:2.1,h:30,ic:'log',b:[tl('sourceCode')]}),blk('ubi',...at(12,-15),'blue','UBI Builder',{s:2.1,h:30,ic:'box'}),blk('bc',...at(21,-15),'yellow','BuildConfig',{s:2.2,h:34,ic:'loop',b:[tl('s2iBuild')]})],f:[['git','bc',2],['ubi','bc',2]]})},
 {k:'conceito',cmd:'oc logs bc/api -f',s:()=>({e:[node(0,{lb:'build-pod'}),pod('bp',0,1,'cont','api-1-build',{ic:'loop',b:[tl('s2iBuild')]}),blk('reg',...at(18,-10),'violet','Internal Registry',{s:2.3,h:36,ic:'db'}),blk('is',...at(18,-18),'green','ImageStream',{s:2.1,h:30,ic:'box',b:['api:latest']})],f:[['bp','reg',3],['reg','is',2]]})},
 {k:'conceito',cmd:'oc start-build api --from-dir=.',s:()=>({e:[kub('--from-dir=.'),blk('bc',...at(12,-15),'yellow','BuildConfig',{s:2.1,h:32,ic:'loop',b:[tl('binaryBuild')]}),blk('is',...at(21,-15),'green','ImageStream',{s:2.1,h:30,ic:'box',b:['api:v2']})],f:[['kc','bc',2],['bc','is',2]]})},
 {k:'conceito',cmd:'oc get is',s:()=>({e:[blk('is',...at(9,-15),'green','ImageStream',{s:2.2,h:32,ic:'box',b:['api:latest']}),...cp(['ctrl']),...wNodes(),pod('p0',0,1,'new','api'),pod('p1',1,1,'new','api')],f:[['is','ctrl',2]],l:[['ctrl','p0','d'],['ctrl','p1','d']]})},
 {k:'problema',cmd:'oc start-build api --follow',s:()=>({e:[blk('bc',...at(6,-15),'red','BuildConfig',{s:2.2,h:34,ic:'loop',st:'dead',b:[tl('down'),'bad']}),blk('is',...at(18,-15),'grey','ImageStream',{s:2.1,h:30,ic:'box',b:[tl('old')]})],f:[['bc','is',2,'bad']]})},
 {k:'resumo',s:()=>({e:[blk('git',...at(2,-15),'paper',tl('gitRepo'),{s:2,h:28,ic:'log'}),blk('bc',...at(10,-15),'yellow','BuildConfig',{s:2,h:30,ic:'loop'}),blk('is',...at(18,-15),'green','ImageStream',{s:2,h:30,ic:'box',b:[tl('imageReady'),'ok']}),...wNodes(),pod('p0',0,1,'new','api'),pod('p1',1,1,'new','api')],f:[['git','bc',2],['bc','is',2],['is','p0',2],['is','p1',2]]})}
]},

pods:{min:10,lvl:'beg',mod:2,steps:[
 {k:'conceito',cmd:'oc run api --image=quay.io/org/api:1.0',s:()=>({e:[bigNode(),podSlab('pd','blue','pod · 10.128.0.14'),blk('ca',4,3.6,'orange','api',{z:22,s:2.2,h:34,ic:'box'})]})},
 {k:'conceito',s:()=>({e:[bigNode(),podSlab('pd','blue','pod · 10.128.0.14'),vol('vol','yellow'),blk('ca',4,3.6,'orange','api',{z:22,s:2.2,h:34,ic:'box'}),blk('cl',9.6,2.2,'violet','sidecar',{z:22,s:2.2,h:34,ic:'log',b:['sidecar']})],f:[['ca','cl',2]]})},
 {k:'problema',cmd:'oc describe pod api',s:()=>({e:[...cp(['ctrl']),...wNodes(),pod('k0',0,3,'other','kubelet',{ic:'srv'}),pod('p0',0,1,'ok','api'),pod('p1',1,1,'dead','api',{b:[tl('probeFail'),'bad']}),pod('p2',2,1,'ok','api')],f:[['k0','p0',2,'hc'],['k0','p1',2,'bad'],['ctrl','p1',1,'bad']]})},
 {k:'solucao',cmd:'oc get pods -o wide',s:()=>({e:[...cp(['ctrl','sched']),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,4,'new','api',{b:[tl('restarted'),'ok']}),pod('p2',2,1,'ok','api')],l:[['sched','p1','d']]})},
 {k:'resumo',s:()=>({e:[...cp(['ctrl']),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','api'),pod('p2',2,1,'ok','api')]})}
]},

workloads:{min:10,lvl:'int',mod:2,steps:[
 {k:'conceito',cmd:'oc get ds -A',s:()=>({e:[...wNodes({0:{st:'hi'},1:{st:'hi'},2:{st:'hi'}}),pod('d0',0,1,'v2','fluentd',{ic:'log',b:[tl('onePerNode')]}),pod('d1',1,1,'v2','fluentd',{ic:'log'}),pod('d2',2,1,'v2','fluentd',{ic:'log'})]})},
 {k:'conceito',cmd:'oc get sts',s:()=>({e:[...wNodes(),pod('s0',0,1,'ok','db-0',{ic:'db'}),pod('s1',1,1,'ok','db-1',{ic:'db'}),pod('s2',2,1,'ok','db-2',{ic:'db'})],f:[['s0','s1',1],['s1','s2',1]]})},
 {k:'conceito',cmd:'oc create job relatorio --image=ubi9 -- echo ok',s:()=>({e:[...wNodes(),pod('j0',0,1,'new','job-1',{ic:'loop',b:['Completed']}),pod('j1',1,1,'cont','job-2',{ic:'loop'})]})},
 {k:'resumo',s:()=>({e:[...wNodes(),pod('d0',0,1,'v2','agent',{ic:'log'}),pod('s0',1,1,'ok','db-0',{ic:'db'}),pod('j0',2,1,'new','cronjob',{ic:'cal'})]})}
]},

rollout:{min:10,lvl:'int',mod:2,steps:[
 {k:'conceito',cmd:'oc get deploy loja',s:()=>({e:[...wNodes(),pod('v1a',0,1,'ok','v1'),pod('v1b',1,1,'ok','v1'),pod('v1c',2,1,'ok','v1'),SV('v1 × 3')]})},
 {k:'conceito',cmd:'oc set image deploy/loja app=quay.io/org/loja:2.0',s:()=>({e:[...wNodes(),pod('v1a',0,1,'ok','v1'),pod('v1b',1,1,'ok','v1'),pod('v2a',2,1,'new','v2'),SV('rolling')],f:[['sv','v1a',1],['sv','v1b',1],['sv','v2a',2]]})},
 {k:'problema',cmd:'oc rollout undo deploy/loja',s:()=>({e:[...wNodes(),pod('v1a',0,1,'ok','v1'),pod('v2a',1,1,'dead','v2',{b:[tl('probeFail'),'bad']}),pod('v1c',2,1,'new','v1')],f:[['sv','v1a',2],['sv','v1c',2]]})},
 {k:'solucao',cmd:'oc set route-backends loja svc-v1=80 svc-v2=20',s:()=>({e:[ING(),...wNodes(),pod('v1a',0,1,'ok','v1',{b:['80%']}),pod('v2a',2,1,'v2','v2',{b:['20%']})],f:[['ing','v1a',3],['ing','v2a',1]]})},
 {k:'resumo',s:()=>({e:[ING(),...wNodes(),pod('v2a',0,1,'new','v2'),pod('v2b',1,1,'new','v2'),pod('v2c',2,1,'new','v2')],f:[['ing','v2a',2],['ing','v2b',2],['ing','v2c',2]]})}
]},

appexamples:{min:12,lvl:'int',mod:2,steps:[
 {k:'conceito',cmd:'oc status',s:()=>({e:[UE(6),ING(),...wNodes(),pod('w',0,1,'web','web',{ic:'web'}),pod('a',1,1,'ok','api'),pod('d',2,1,'ok','db-0',{ic:'db'})],f:[['u','ing',2,'tls'],['ing','w',2],['w','a',2],['a','d',2]]})},
 {k:'conceito',cmd:'oc new-app python:3.11~https://github.com/org/api',s:()=>({e:[blk('bc',...at(6,-16),'yellow','BuildConfig S2I',{s:2.1,h:30,ic:'loop'}),blk('cm',...at(16,-16),'yellow','ConfigMap + Secret',{s:2.1,h:30,ic:'lock'}),...wNodes(),pod('a',1,1,'new','api')],f:[['bc','a',2],['cm','a',2]]})},
 {k:'conceito',cmd:'oc apply -f allow-api-to-db.yaml',s:()=>({e:[blk('np',...at(22,-14),'green','NetworkPolicy',{s:2.2,h:30,ic:'shield'}),...wNodes(),pod('w',0,1,'web','web',{ic:'web'}),pod('a',1,1,'ok','api'),pod('d',2,1,'ok','db-0',{ic:'db'})],f:[['w','a',2],['a','d',2]]})},
 {k:'conceito',cmd:'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70',s:()=>({e:[UE(9),ING(),blk('hpa',...at(6,-14),'violet','HPA',{s:2,h:28,ic:'gauge'}),...wNodes(),pod('a0',0,1,'ok','api',{m:84}),pod('a1',1,1,'new','api')],f:[['u','ing',3,'tls'],['ing','a0',2,'heavy'],['hpa','a1',2]]})},
 {k:'resumo',s:()=>({e:[bigNode(),podSlab('pd','blue','pod · api'),blk('in',4,3.6,'yellow','init: wait-db',{z:22,s:2,h:30,ic:'loop'}),blk('ap',9.6,2.2,'orange','api',{z:22,s:2,h:30,ic:'box'}),blk('sc',6.8,5.0,'violet','log-sidecar',{z:22,s:1.9,h:28,ic:'log'})],f:[['in','ap',2],['ap','sc',2]]})}
]},

distapps:{min:14,lvl:'int',mod:2,steps:[
 {k:'conceito',cmd:'oc get managedclusters',s:()=>({e:[blk('hub',...at(14,-18),'violet','Hub Cluster (ACM + ArgoCD)',{s:2.3,h:34,ic:'shield'}),blk('ed1',...at(4,-11),'blue','Fábrica-SP (SNO)',{s:2,h:28,ic:'srv'}),blk('ed2',...at(14,-10),'blue','Loja-RJ (MicroShift)',{s:2,h:28,ic:'srv'}),blk('ed3',...at(24,-11),'blue','Cloud DR (OCP)',{s:2,h:28,ic:'srv'})],f:[['hub','ed1',2,'tls'],['hub','ed2',2,'tls'],['hub','ed3',2,'tls']]})},
 {k:'conceito',cmd:'oc get kafka,sts',s:()=>({e:[blk('pr',...at(4,-15),'blue','Producers (API)',{s:2,h:28,ic:'api'}),...wNodes(),pod('k0',0,1,'ok','kafka-0',{ic:'db'}),pod('k1',1,1,'ok','kafka-1',{ic:'db'}),pod('c0',2,1,'new','KEDA + AI',{ic:'box'})],f:[['pr','k0',2],['k0','k1',1],['k1','c0',2]]})},
 {k:'conceito',s:()=>({e:[blk('plc',...at(3,-15),'yellow','PLC / OPC-UA',{s:1.9,h:28,ic:'srv'}),...wNodes(),pod('mq',0,1,'ok','MQTT Edge',{ic:'globe'}),pod('ts',1,1,'ok','InfluxDB',{ic:'db'}),pod('gf',2,1,'new','Grafana',{ic:'web'})],f:[['plc','mq',2],['mq','ts',2],['ts','gf',2]]})},
 {k:'conceito',s:()=>({e:[UE(5),blk('ev',...at(12,-17),'violet','Webhook / Kafka Event',{s:2.1,h:30,ic:'loop'}),...wNodes(),pod('fn',1,1,'new','Knative Pod (0→N)',{ic:'box'})],f:[['u','ev',2],['ev','fn',2]]})},
 {k:'resumo',s:()=>({e:[blk('ed',...at(4,-16),'yellow','Edge / IIoT (SNO)',{s:2,h:28,ic:'srv'}),blk('st',...at(13,-16),'orange','Kafka + KEDA',{s:2.1,h:30,ic:'loop'}),blk('ai',...at(22,-16),'green','Time-Series + AI',{s:2.1,h:30,ic:'db'})],f:[['ed','st',2],['st','ai',2]]})}
]},

service:{min:11,lvl:'beg',mod:3,steps:[
 {k:'conceito',cmd:'oc get svc,endpoints',s:()=>({e:[...wNodes(),SVE('172.30.10.5'),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api'),pod('a2',2,1,'ok','api')],f:[['sv','a0',2],['sv','a1',2],['sv','a2',2]]})},
 {k:'conceito',cmd:'oc expose svc/api',s:()=>({e:[UE(6),ING(),SVE('ClusterIP'),...wNodes(),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api')],f:[['u','ing',3],['ing','sv',3],['sv','a0',2],['sv','a1',2]]})},
 {k:'conceito',cmd:'oc create route edge --service=api',s:()=>({e:[UE(6),blk('ing',...at(16.9,-18),'yellow','Route (Edge)',{ic:'lock',b:[tl('edgeTls'),'ok']}),SVE('HTTP'),...wNodes(),pod('a0',0,1,'ok','api')],f:[['u','ing',3,'tls'],['ing','sv',2],['sv','a0',2]]})},
 {k:'conceito',cmd:'oc create route passthrough --service=api',s:()=>({e:[UE(6),blk('ing',...at(16.9,-18),'violet','Route (Pass)',{ic:'shield',b:[tl('passTls')]}),SVE('TCP 443'),...wNodes(),pod('a0',0,1,'v2','api',{ic:'lock'})],f:[['u','ing',3,'tls'],['ing','sv',3,'tls'],['sv','a0',3,'tls']]})},
 {k:'resumo',cmd:'oc get routes',s:()=>({e:[UE(6),blk('ing',...at(16.9,-18),'green','Route (Re-enc)',{ic:'lock',b:[tl('reencTls'),'ok']}),SVE('TLS'),...wNodes(),pod('a0',0,1,'ok','api',{ic:'lock'}),pod('a1',1,1,'ok','api',{ic:'lock'})],f:[['u','ing',3,'tls'],['ing','sv',2,'tls'],['sv','a0',2,'tls'],['sv','a1',2,'tls']]})}
]},

network:{min:10,lvl:'int',mod:3,steps:[
 {k:'conceito',cmd:'oc get network.config cluster -o yaml',s:()=>({e:[...wNodes(),pod('w0',0,1,'web','web',{ic:'web',b:['10.128.0.5']}),pod('a0',1,1,'ok','api',{b:['10.129.0.8']}),pod('d0',2,1,'ok','db',{ic:'db',b:['10.130.0.4']})],f:[['w0','a0',2],['a0','d0',2]]})},
 {k:'conceito',s:()=>({e:[...wNodes(),blk('ovn0',...at(3,-9),'violet','OVN-K8s',{s:2,h:28,ic:'svc'}),pod('w0',0,1,'web','web',{ic:'web'}),pod('a0',1,1,'ok','api'),pod('d0',2,1,'ok','db',{ic:'db'})],f:[['w0','ovn0',2],['ovn0','a0',2],['a0','d0',2]]})},
 {k:'conceito',cmd:'oc exec web -- nslookup db.dados.svc',s:()=>({e:[blk('dns',...at(16.9,-16),'violet','OpenShift DNS',{s:2.2,h:32,ic:'globe',b:['172.30.0.10']}),...wNodes(),pod('w0',0,1,'web','web',{ic:'web'}),pod('d0',2,1,'ok','db',{ic:'db'})],f:[['w0','dns',2],['w0','d0',2]]})},
 {k:'resumo',s:()=>({e:[ING(),SV(),...wNodes(),pod('w0',0,1,'web','web',{ic:'web'}),pod('a0',1,1,'ok','api'),pod('d0',2,1,'ok','db',{ic:'db'})],f:[['ing','sv',2],['sv','w0',2],['w0','a0',2],['a0','d0',1]]})}
]},

netpol:{min:10,lvl:'int',mod:3,steps:[
 {k:'problema',s:()=>({e:[node(0,{id:'ns1',lb:'ns: frontend'}),node(1,{id:'nsx',lb:'ns: rogue'}),node(2,{id:'ns2',lb:'ns: backend'}),pod('w0',0,1,'web','web',{ic:'web'}),pod('x0',1,1,'dead','pod',{b:[tl('attacker'),'bad']}),pod('db',2,1,'ok','db',{ic:'db'})],f:[['w0','db',2],['x0','db',2,'bad']]})},
 {k:'solucao',cmd:'oc apply -f deny-all.yaml',s:()=>({e:[node(0,{id:'ns1',lb:'ns: frontend'}),node(1,{id:'nsx',lb:'ns: rogue'}),node(2,{id:'ns2',lb:'ns: backend'}),blk('pol',...at(25,-12),'violet','NetworkPolicy',{s:2.2,h:30,ic:'shield',b:['deny-all']}),pod('w0',0,1,'web','web',{ic:'web'}),pod('x0',1,1,'dead','pod'),pod('db',2,1,'ok','db',{ic:'db'})],f:[['w0','db',1,'bad'],['x0','db',1,'bad']]})},
 {k:'conceito',cmd:'oc apply -f allow-web-to-db.yaml',s:()=>({e:[node(0,{id:'ns1',lb:'ns: frontend'}),node(1,{id:'nsx',lb:'ns: rogue'}),node(2,{id:'ns2',lb:'ns: backend'}),blk('pol',...at(25,-12),'green','NetworkPolicy',{s:2.2,h:30,ic:'shield',b:['allow: web']}),pod('w0',0,1,'web','web',{ic:'web'}),pod('x0',1,1,'dead','pod'),pod('db',2,1,'ok','db',{ic:'db'})],f:[['w0','db',2],['x0','db',1,'bad']]})},
 {k:'resumo',s:()=>({e:[node(0,{id:'ns1',lb:'ns: frontend'}),node(2,{id:'ns2',lb:'ns: backend'}),blk('pol',...at(25,-12),'green','NetworkPolicy',{s:2.2,h:30,ic:'shield',b:['zero-trust','ok']}),pod('w0',0,1,'web','web',{ic:'web'}),pod('db',2,1,'ok','db',{ic:'db'})],f:[['w0','db',2]]})}
]},

rbac:{min:12,lvl:'int',mod:4,steps:[
 {k:'conceito',cmd:'oc whoami',s:()=>({e:[blk('ana',...at(2,-16),'orange','ana',{s:2,h:30,ic:'user'}),blk('sec',...at(10,-22),'yellow','Secret (ocp-config)',{s:2,h:28,ic:'lock'}),blk('idp',...at(10,-14),'yellow','OAuth / HTPasswd',{s:2.2,h:32,ic:'lock',b:[tl('authn')]}),blk('api',...at(19,-16),'violet','API Server',{s:2.2,h:34,ic:'shield'})],f:[['sec','idp',1],['ana','idp',2,'tls'],['idp','api',2,'tls']]})},
 {k:'conceito',cmd:'oc adm policy add-role-to-user edit ana -n loja',s:()=>({e:[blk('ana',...at(2,-16),'orange','ana',{s:2,h:30,ic:'user'}),node(0,{id:'ns1',lb:'project: loja',st:'hi'}),node(2,{id:'ns2',lb:'project: prod'}),pod('rb',0,1,'new','RoleBinding',{ic:'link',b:['edit']}),pod('p2',2,1,'other','api')],f:[['ana','rb',2],['ana','p2',1,'bad']]})},
 {k:'conceito',cmd:'oc adm policy add-cluster-role-to-user cluster-admin admin1',s:()=>({e:[blk('adm1',...at(2,-16),'green','admin1',{s:2,h:30,ic:'user',b:[tl('clusterAdmin'),'ok']}),node(0,{id:'ns1',lb:'loja',st:'hi'}),node(2,{id:'ns2',lb:'prod',st:'hi'}),pod('p1',0,1,'ok','api'),pod('p2',2,1,'ok','api')],f:[['adm1','p1',2],['adm1','p2',2]]})},
 {k:'conceito',cmd:'oc adm groups new devs ana',s:()=>({e:[blk('grp',...at(2,-16),'green','Group: devs',{s:2.1,h:32,ic:'user'}),node(0,{id:'ns1',lb:'project: loja'}),pod('rb',0,1,'new','RoleBinding',{ic:'link',b:['devs → edit']})],f:[['grp','rb',2]]})},
 {k:'resumo',s:()=>({e:[blk('g1',...at(2,-18),'paper',tl('authn'),{s:1.9,h:28,ic:'user',b:[tl('who')]}),blk('g2',...at(10,-18),'violet','RBAC',{s:1.9,h:28,ic:'lock',b:[tl('may')]}),blk('g3',...at(18,-18),'green','SCC',{s:1.9,h:28,ic:'shield',b:[tl('rules')]}),node(0,{lb:'project: loja'}),pod('p0',0,1,'ok','api')],f:[['g1','g2',2,'tls'],['g2','g3',2],['g3','p0',2]]})}
]},

scc:{min:11,lvl:'int',mod:4,steps:[
 {k:'conceito',cmd:'oc get scc',s:()=>({e:[blk('scc',...at(16.9,-16),'violet','SCC: restricted-v2',{s:2.4,h:34,ic:'shield',b:[tl('randomUid')]}),...wNodes(),pod('p0',0,1,'ok','app',{b:['UID 1000620000']})],l:[['scc','p0']]})},
 {k:'problema',cmd:'oc get events',s:()=>({e:[blk('scc',...at(16.9,-16),'violet','SCC: restricted-v2',{s:2.4,h:34,ic:'shield'}),...wNodes(),pod('p0',0,1,'dead','legacy',{b:[tl('rootBlocked'),'bad']})],f:[['scc','p0',2,'bad']]})},
 {k:'solucao',cmd:'oc adm policy add-scc-to-user anyuid -z legacy-sa',s:()=>({e:[blk('sa',...at(8,-16),'yellow','SA: legacy-sa',{s:2.1,h:30,ic:'user'}),blk('scc',...at(18,-16),'green','SCC: anyuid',{s:2.2,h:32,ic:'shield',b:[tl('saAnyuid'),'ok']}),...wNodes(),pod('p0',0,1,'new','legacy',{b:['UID 0']})],f:[['sa','scc',2],['scc','p0',2]]})},
 {k:'resumo',s:()=>({e:[blk('r2',...at(6,-16),'green','restricted-v2',{s:2.1,h:30,ic:'shield'}),blk('any',...at(18,-16),'yellow','anyuid (SA)',{s:2.1,h:30,ic:'lock'}),...wNodes(),pod('p0',0,1,'ok','app'),pod('p1',1,1,'v2','legacy')],f:[['r2','p0',2],['any','p1',2]]})}
]},

config:{min:10,lvl:'beg',mod:4,steps:[
 {k:'conceito',cmd:'oc create cm app-cfg --from-literal=ENV=prod',s:()=>({e:[blk('cm',...at(8,-14),'yellow','ConfigMap',{s:2.2,h:32,ic:'log'}),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','api')],f:[['cm','p0',2],['cm','p1',2]]})},
 {k:'conceito',cmd:'oc create secret generic db-pass --from-literal=PASS=s3cr3t',s:()=>({e:[blk('sec',...at(18,-14),'violet','Secret',{s:2.2,h:32,ic:'lock'}),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','api')],f:[['sec','p0',2],['sec','p1',2]]})},
 {k:'conceito',cmd:'oc apply -k overlays/prod',s:()=>({e:[blk('base',...at(4,-15),'paper','base/',{s:2,h:28,ic:'log'}),blk('ov',...at(12,-15),'yellow','overlays/prod',{s:2,h:30,ic:'log'}),kub('oc apply -k'),...wNodes(),pod('p0',0,1,'new','api')],f:[['base','ov',2],['ov','kc',2],['kc','p0',2]]})},
 {k:'resumo',s:()=>({e:[blk('cm',...at(5,-15),'yellow','ConfigMap',{s:2,h:28,ic:'log'}),blk('sec',...at(15,-15),'violet','Secret',{s:2,h:28,ic:'lock'}),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','api')],f:[['cm','p0',2],['sec','p1',2]]})}
]},

storage:{min:10,lvl:'int',mod:5,steps:[
 {k:'conceito',cmd:'oc get sc',s:()=>({e:[blk('sc',...at(22,-15),'violet','StorageClass',{s:2.2,h:32,ic:'gauge',b:['gp3-csi (default)']}),blk('pvc',...at(10,-15),'yellow','PVC · 10Gi',{s:2,h:28,ic:'link',b:['Pending']}),...wNodes(),pod('p0',0,1,'ok','db',{ic:'db'})],f:[['pvc','sc',2]]})},
 {k:'conceito',cmd:'oc get pv,pvc',s:()=>({e:[blk('sc',...at(22,-15),'violet','StorageClass',{s:2.2,h:32,ic:'gauge'}),blk('pvc',...at(10,-15),'yellow','PVC · Bound',{s:2,h:28,ic:'link',b:['Bound','ok']}),blk('pv',...at(22,-6),'green','PV · 10Gi',{s:2.2,h:34,ic:'db',b:['Bound','ok']}),...wNodes(),pod('p0',0,1,'ok','db',{ic:'db'})],f:[['sc','pv',2],['pvc','pv',2],['p0','pvc',2]]})},
 {k:'conceito',s:()=>({e:[blk('pv',...at(20,-8),'green','PV · RWX (ODF)',{s:2.4,h:34,ic:'db',b:['ReadWriteMany']}),...wNodes(),pod('p0',0,1,'ok','web',{ic:'web'}),pod('p1',1,1,'ok','web',{ic:'web'})],f:[['p0','pv',2],['p1','pv',2]]})},
 {k:'resumo',s:()=>({e:[blk('sc',...at(22,-15),'violet','StorageClass',{s:2.1,h:30,ic:'gauge'}),blk('pvc',...at(10,-15),'yellow','PVC',{s:2,h:28,ic:'link',b:['Bound','ok']}),blk('pv',...at(22,-6),'green','PV',{s:2.1,h:32,ic:'db'}),...wNodes(),pod('p0',0,1,'ok','db',{ic:'db'})],f:[['p0','pvc',2],['pvc','pv',2]]})}
]},

sched:{min:11,lvl:'int',mod:5,steps:[
 {k:'conceito',cmd:'oc describe quota',s:()=>({e:[blk('rq',...at(8,-15),'yellow','ResourceQuota',{s:2.1,h:30,ic:'gauge',b:['cpu: 4, mem: 8Gi']}),blk('lr',...at(18,-15),'violet','LimitRange',{s:2.1,h:30,ic:'gauge'}),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','api')],f:[['rq','p0',1],['lr','p1',1]]})},
 {k:'conceito',cmd:'oc adm taint nodes worker-3 dedicated=gpu:NoSchedule',s:()=>({e:[...cp(['sched']),...wNodes({2:{c:'yellow'}}),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','api'),pod('t2',2,4,'other','taint',{ic:'shield',b:[tl('refused')]})],l:[['sched','p0'],['sched','p1']]})},
 {k:'conceito',cmd:'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70',s:()=>({e:[blk('hpa',...at(10,-15),'violet','HPA',{s:2.2,h:32,ic:'gauge',b:['CPU > 70%']}),...wNodes(),pod('a0',0,1,'ok','api',{m:85}),pod('a1',1,1,'ok','api',{m:82}),pod('a2',2,1,'new','api',{b:[tl('auto'),'ok']})],f:[['hpa','a0',2,'heavy'],['hpa','a2',2]]})},
 {k:'resumo',s:()=>({e:[blk('rq',...at(6,-16),'yellow','Quota + Limit',{s:2,h:28,ic:'gauge'}),blk('hpa',...at(17,-16),'violet','HPA',{s:2,h:28,ic:'gauge'}),...wNodes(),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api'),pod('a2',2,1,'ok','api')],f:[['rq','a0',1],['hpa','a2',2]]})}
]},

operators:{min:11,lvl:'adv',mod:5,steps:[
 {k:'conceito',cmd:'oc get packagemanifests',s:()=>({e:[blk('hub',...at(6,-15),'orange','OperatorHub',{s:2.2,h:32,ic:'box'}),blk('og',...at(16,-15),'paper','OperatorGroup',{s:2,h:28,ic:'log'}),blk('sub',...at(25,-15),'yellow','Subscription',{s:2.1,h:30,ic:'link',b:['OLM']})],f:[['hub','sub',2],['og','sub',2]]})},
 {k:'conceito',cmd:'oc get installplan,csv',s:()=>({e:[blk('sub',...at(6,-15),'yellow','Subscription',{s:2.1,h:30,ic:'link'}),blk('ip',...at(16,-15),'violet',tl('installPlan'),{s:2,h:28,ic:'log'}),blk('csv',...at(25,-15),'green','CSV · Succeeded',{s:2.1,h:30,ic:'shield'})],f:[['sub','ip',2],['ip','csv',2]]})},
 {k:'conceito',cmd:'oc get crd',s:()=>({e:[blk('op',...at(12,-15),'violet','Operator Pod',{s:2.2,h:32,ic:'loop',b:['reconcile']}),...wNodes(),pod('cr',0,1,'yellow','CR: AppDB',{ic:'log'}),pod('db0',1,1,'new','db-0',{ic:'db'}),pod('db1',2,1,'new','db-1',{ic:'db'})],f:[['cr','op',2],['op','db0',2],['op','db1',2]]})},
 {k:'conceito',cmd:'oc get co',s:()=>({e:[...cp(['api','ctrl']),blk('co1',...at(3,-18),'green','authentication',{s:2,h:28,ic:'shield'}),blk('co2',...at(11,-22),'green','ingress',{s:2,h:28,ic:'globe'})],f:[['api','co1',2],['api','co2',2]]})},
 {k:'resumo',s:()=>({e:[blk('olm',...at(6,-16),'orange','OLM',{s:2,h:28,ic:'box'}),blk('op',...at(16,-16),'violet','Operator',{s:2.2,h:32,ic:'loop'}),...wNodes(),pod('db0',0,1,'ok','db-0',{ic:'db'}),pod('db1',1,1,'ok','db-1',{ic:'db'})],f:[['olm','op',2],['op','db0',2],['op','db1',2]]})}
]},

gitops:{min:11,lvl:'adv',mod:5,steps:[
 {k:'conceito',cmd:'oc get applications -n openshift-gitops',s:()=>({e:[blk('git',...at(4,-15),'paper',tl('gitRepo'),{s:2.1,h:30,ic:'log'}),blk('argo',...at(14,-15),'violet',tl('argocd'),{s:2.2,h:34,ic:'loop',b:[tl('syncOk'),'ok']}),...wNodes(),pod('a0',0,1,'new','api'),pod('a1',1,1,'new','api')],f:[['git','argo',2],['argo','a0',2],['argo','a1',2]]})},
 {k:'problema',s:()=>({e:[blk('git',...at(4,-15),'paper',tl('gitRepo'),{s:2.1,h:30,ic:'log'}),blk('argo',...at(14,-15),'orange',tl('argocd'),{s:2.2,h:34,ic:'loop',b:[tl('outOfSync'),'bad']}),...wNodes(),pod('a0',0,1,'cont','api',{b:[tl('reverted')]}),pod('a1',1,1,'ok','api')],f:[['git','argo',2],['argo','a0',3]]})},
 {k:'conceito',cmd:'oc get pipelineruns',s:()=>({e:[blk('git',...at(3,-15),'paper',tl('gitRepo'),{s:2,h:28,ic:'log'}),blk('tek',...at(12,-15),'yellow',tl('tekton'),{s:2.2,h:32,ic:'loop',b:['build → test']}),blk('reg',...at(22,-15),'green','Registry',{s:2,h:30,ic:'box'})],f:[['git','tek',2],['tek','reg',2]]})},
 {k:'resumo',s:()=>({e:[blk('git',...at(3,-16),'paper',tl('gitRepo'),{s:2,h:28,ic:'log'}),blk('tek',...at(12,-16),'yellow',tl('tekton'),{s:2,h:28,ic:'loop'}),blk('argo',...at(21,-16),'violet',tl('argocd'),{s:2.1,h:30,ic:'loop',b:[tl('syncOk'),'ok']}),...wNodes(),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api')],f:[['git','tek',2],['tek','argo',2],['argo','a0',2],['argo','a1',2]]})}
]},

observability:{min:11,lvl:'adv',mod:5,steps:[
 {k:'conceito',cmd:'oc get pods -n openshift-monitoring',s:()=>({e:[blk('pr',...at(12,-15),'orange','Prometheus',{s:2.3,h:34,ic:'gauge'}),blk('al',...at(22,-15),'red','Alertmanager',{s:2,h:30,ic:'shield'}),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','web')],f:[['p0','pr',2],['p1','pr',2],['pr','al',2]]})},
 {k:'conceito',cmd:'oc get cm cluster-monitoring-config -n openshift-monitoring',s:()=>({e:[blk('cm',...at(6,-15),'yellow','cluster-monitoring-config',{s:2.2,h:30,ic:'log',b:[tl('userWorkload'),'ok']}),blk('uw',...at(18,-15),'green','prometheus-user-workload',{s:2.3,h:34,ic:'gauge'})],f:[['cm','uw',2]]})},
 {k:'conceito',cmd:'oc apply -f servicemonitor.yaml',s:()=>({e:[blk('sm',...at(8,-15),'violet','ServiceMonitor',{s:2.1,h:30,ic:'log'}),blk('sv',...at(18,-15),'orange','svc/api:web',{s:2,h:28,ic:'svc'}),...wNodes(),pod('a0',1,1,'ok','api',{b:['/metrics']})],f:[['sm','sv',2],['sv','a0',2]]})},
 {k:'conceito',cmd:'oc get clusterlogforwarder -n openshift-logging',s:()=>({e:[...wNodes(),pod('v0',0,3,'v2','Vector',{ic:'log'}),pod('v1',1,3,'v2','Vector',{ic:'log'}),blk('lk',...at(18,-15),'violet','LokiStack / SIEM',{s:2.3,h:34,ic:'db'})],f:[['v0','lk',2],['v1','lk',2]]})},
 {k:'resumo',s:()=>({e:[blk('pr',...at(8,-15),'orange','Prometheus + Rules',{s:2.1,h:30,ic:'gauge'}),blk('lk',...at(20,-15),'violet','Logging (Vector→Loki)',{s:2.1,h:30,ic:'log'}),...wNodes(),pod('a0',0,1,'ok','api')],f:[['a0','pr',2],['a0','lk',2]]})}
]},

nodefail:{min:10,lvl:'int',mod:6,sim:'nodefail',steps:[
 {k:'contexto',cmd:'oc get nodes',s:()=>({e:[...cp(['ctrl']),...wNodes(),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api'),pod('a2',2,1,'ok','api')],l:[['ctrl','n0','d'],['ctrl','n1','d'],['ctrl','n2','d']]})},
 {k:'problema',s:()=>({e:[...cp(['ctrl']),...wNodes({1:{st:'down'}}),pod('a0',0,1,'ok','api'),pod('a1',1,1,'dead','api',{b:[tl('down'),'bad']}),pod('a2',2,1,'ok','api')],f:[['n1','ctrl',2,'bad']]})},
 {k:'solucao',cmd:'oc adm drain worker-2 --ignore-daemonsets --delete-emptydir-data',s:()=>({e:[...cp(['ctrl','sched']),...wNodes({1:{st:'down'}}),pod('a0',0,1,'ok','api'),pod('a2',2,1,'ok','api'),pod('a3',0,4,'new','api',{b:[tl('restarted'),'ok']})],l:[['sched','a3','d']]})},
 {k:'conceito',cmd:'oc get mcp',s:()=>({e:[blk('mcp',...at(16.9,-16),'violet','MachineConfigPool',{s:2.3,h:34,ic:'loop',b:[tl('updating')]}),...wNodes({0:{st:'hi'},1:{c:'yellow'}}),pod('a0',0,1,'ok','api'),pod('r1',1,1,'pend','RHCOS',{b:[tl('rebooting')]})],l:[['mcp','r1']]})},
 {k:'resumo',s:()=>({e:[...cp(['ctrl']),...wNodes(),pod('a0',0,1,'ok','api'),pod('a1',1,1,'ok','api'),pod('a2',2,1,'ok','api')]})}
]},

upgrades:{min:10,lvl:'adv',mod:6,steps:[
 {k:'conceito',cmd:'oc get clusterversion',s:()=>({e:[blk('cvo',...at(14,-15),'violet','ClusterVersion',{s:2.3,h:34,ic:'loop',b:['4.18.6 → 4.18.8']}),...cp(['api','etcd'])]})},
 {k:'conceito',cmd:'oc adm upgrade',s:()=>({e:[blk('cvo',...at(14,-16),'violet','CVO + MCO',{s:2.2,h:32,ic:'loop',b:[tl('updating')]}),...wNodes({0:{st:'hi'},1:{c:'yellow'}}),pod('a0',0,1,'ok','api'),pod('r1',1,1,'pend','RHCOS',{b:[tl('rebooting')]})],l:[['cvo','r1']]})},
 {k:'conceito',cmd:'oc debug node/master-1',s:()=>({e:[...cp(['etcd']),blk('bk',...at(4,-15),'green',tl('etcdBackup'),{s:2.2,h:32,ic:'db',b:['snapshot.db','ok']})],f:[['etcd','bk',2]]})},
 {k:'conceito',cmd:'oc get backup -n openshift-adp',s:()=>({e:[blk('oadp',...at(10,-15),'orange',tl('oadpVelero'),{s:2.2,h:32,ic:'box'}),blk('s3',...at(22,-15),'green','S3 Object Storage',{s:2.2,h:32,ic:'db'}),...wNodes(),pod('db',0,1,'ok','db + PVC',{ic:'db'})],f:[['db','oadp',2],['oadp','s3',2,'tls']]})},
 {k:'resumo',s:()=>({e:[blk('cvo',...at(6,-15),'violet','ClusterVersion',{s:2,h:28,ic:'loop'}),blk('et',...at(16,-15),'green',tl('etcdBackup'),{s:2,h:28,ic:'db'}),blk('oa',...at(26,-15),'orange',tl('oadpVelero'),{s:2,h:28,ic:'box'})],f:[['cvo','et',1],['et','oa',1]]})}
]},

trouble:{min:13,lvl:'adv',mod:6,steps:[
 {k:'conceito',cmd:'oc get events --sort-by=.lastTimestamp',s:()=>({e:[kub('oc get events'),...cp(['api']),...wNodes(),pod('p0',0,1,'dead','api',{b:['CrashLoop','bad']}),pod('p1',1,1,'pend','web',{b:['Pending']})],f:[['kc','api',2],['api','p0',2]]})},
 {k:'solucao',cmd:'oc secrets link default pull-sec --for=pull',s:()=>({e:[blk('reg',...at(16,-16),'yellow','Private Registry',{s:2.2,h:32,ic:'lock'}),blk('sec',...at(6,-16),'green','pull-sec',{s:2,h:28,ic:'lock',b:[tl('pullSec'),'ok']}),...wNodes(),pod('p0',0,1,'new','api')],f:[['sec','p0',2],['reg','p0',2,'tls']]})},
 {k:'conceito',cmd:'oc logs pod/api --previous',s:()=>({e:[kub('oc logs'),...wNodes(),pod('p0',0,1,'dead','api',{b:['exit 1','bad']}),blk('lg',...at(14,-14),'yellow','Logs',{s:2,h:28,ic:'log'})],f:[['p0','lg',2],['lg','kc',2]]})},
 {k:'conceito',cmd:'oc debug node/worker-1',s:()=>({e:[kub('oc debug node/'),...wNodes({0:{st:'hi'}}),pod('dbg',0,1,'v2','debug-pod',{ic:'term',b:['chroot /host']})],f:[['kc','dbg',3]]})},
 {k:'conceito',cmd:'oc get co',s:()=>({e:[...cp(['api']),blk('co',...at(14,-15),'red','ClusterOperator',{s:2.2,h:32,ic:'shield',b:[tl('degraded'),'bad']}),kub('oc adm must-gather')],f:[['kc','co',2]]})},
 {k:'resumo',s:()=>({e:[kub('oc status'),...cp(['api','ctrl']),...wNodes(),pod('p0',0,1,'ok','api'),pod('p1',1,1,'ok','web',{ic:'web'})],f:[['kc','api',2]]})}
]}
};
};
