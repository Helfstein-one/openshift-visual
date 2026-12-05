/* OpenShift Visual — js/cheatsheet.js
   Cheat Sheet pesquisável de comandos oc e YAMLs para EX280, EX288 e EX380. */
(function(){
'use strict';

const ITEMS=[
  {cat:'ex280',pt:'HTPasswd OAuth',en:'HTPasswd OAuth',cmd:'htpasswd -c -B -b users.htpasswd admin1 redhat123\noc create secret generic htpass-secret --from-file=htpasswd=users.htpasswd -n openshift-config\noc edit oauth/cluster'},
  {cat:'ex280',pt:'Remover kubeadmin + cluster-admin',en:'Remove kubeadmin + cluster-admin',cmd:'oc adm policy add-cluster-role-to-user cluster-admin admin1\noc delete secret kubeadmin -n kube-system'},
  {cat:'ex280',pt:'Grupos e RBAC por Project',en:'Groups & Project RBAC',cmd:'oc adm groups new devops admin1\noc adm policy add-role-to-group edit devops -n loja-web'},
  {cat:'ex280',pt:'SCC anyuid com ServiceAccount',en:'SCC anyuid with ServiceAccount',cmd:'oc create sa legacy-sa\noc adm policy add-scc-to-user anyuid -z legacy-sa\noc set sa deploy/old-api legacy-sa'},
  {cat:'ex280',pt:'Routes TLS (Edge, Passthrough, Re-encrypt)',en:'TLS Routes (Edge, Passthrough, Re-encrypt)',cmd:'oc create route edge api --service=api --hostname=api.apps.ocp.local\noc create route passthrough api --service=api\noc create route reencrypt db --service=db --dest-ca-cert=ca.crt'},
  {cat:'ex280',pt:'Project Template padrão',en:'Default Project Template',cmd:'oc adm create-bootstrap-project-template -o yaml > tmpl.yaml\noc apply -f tmpl.yaml -n openshift-config\noc edit project.config.openshift.io/cluster'},
  {cat:'ex280',pt:'Manutenção de nós & logs',en:'Node maintenance & logs',cmd:'oc adm drain worker-3 --ignore-daemonsets --delete-emptydir-data\noc adm uncordon worker-3\noc adm node-logs worker-1\noc debug node/worker-1'},
  {cat:'ex280',pt:'PVC com StorageClass RWX',en:'RWX PVC with StorageClass',cmd:'apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: shared-data\nspec:\n  accessModes: [ReadWriteMany]\n  storageClassName: ocs-storagecluster-cephfs\n  resources:\n    requests:\n      storage: 5Gi'},
  {cat:'ex288',pt:'oc new-app, BuildConfig & Binary Build',en:'oc new-app, BuildConfig & Binary Build',cmd:'oc new-app python:3.11~https://github.com/org/api --name=api\noc set env bc/api PIP_INDEX=custom\noc start-build api --from-dir=. --follow\noc logs bc/api -f'},
  {cat:'ex288',pt:'Probes (Readiness & Liveness)',en:'Probes (Readiness & Liveness)',cmd:'oc set probe deploy/api --readiness --liveness --get-url=http://:8080/healthz'},
  {cat:'ex288',pt:'ConfigMap env & Secret volume',en:'ConfigMap env & Secret volume',cmd:'oc create cm api-cfg --from-literal=APP_ENV=production\noc set env deploy/api --from=configmap/api-cfg\noc set volume deploy/api --add --secret-name=db-creds --mount-path=/etc/db'},
  {cat:'ex288',pt:'Canary Route & HPA',en:'Canary Route & HPA',cmd:'oc set route-backends loja svc-v1=80 svc-v2=20\noc autoscale deploy/api --min=2 --max=6 --cpu-percent=70'},
  {cat:'ex288',pt:'Downward API, oc secrets link & Tekton',en:'Downward API, oc secrets link & Tekton',cmd:'oc secrets link default pull-sec --for=pull\ntkn pipeline start build-deploy -w name=shared,claimName=src-pvc\n# Downward API:\nenv:\n- name: POD_NAME\n  valueFrom:\n    fieldRef:\n      fieldPath: metadata.name'},
  {cat:'ex380',pt:'User Workload Monitoring (ServiceMonitor)',en:'User Workload Monitoring (ServiceMonitor)',cmd:'apiVersion: monitoring.coreos.com/v1\nkind: ServiceMonitor\nmetadata:\n  name: app-monitor\nspec:\n  selector:\n    matchLabels:\n      app: api\n  endpoints:\n  - port: web\n    path: /metrics'},
  {cat:'ex380',pt:'ArgoCD Application (selfHeal + prune)',en:'ArgoCD Application (selfHeal + prune)',cmd:'apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: prod-web\n  namespace: openshift-gitops\nspec:\n  syncPolicy:\n    automated:\n      prune: true\n      selfHeal: true'},
  {cat:'ex380',pt:'OLM OperatorGroup + Subscription',en:'OLM OperatorGroup + Subscription',cmd:'apiVersion: operators.coreos.com/v1\nkind: OperatorGroup\nmetadata:\n  name: my-og\nspec:\n  targetNamespaces: [my-operator]\n---\napiVersion: operators.coreos.com/v1alpha1\nkind: Subscription\nmetadata:\n  name: my-sub\nspec:\n  channel: stable\n  name: my-operator'},
  {cat:'ex380',pt:'MachineConfig worker pool',en:'MachineConfig worker pool',cmd:'apiVersion: machineconfiguration.openshift.io/v1\nkind: MachineConfig\nmetadata:\n  name: 99-worker-chrony\n  labels:\n    machineconfiguration.openshift.io/role: worker'}
];

let cat='all', q='';

function ensureModal(){
  let ov=document.getElementById('ocp-cs-modal');
  if(ov)return ov;
  ov=document.createElement('div');
  ov.id='ocp-cs-modal';
  ov.className='ed-ov';
  ov.hidden=true;
  document.body.appendChild(ov);
  ov.addEventListener('click',e=>{
    if(e.target===ov||e.target.closest('[data-cs-close]')){ov.hidden=true;return;}
    const c=e.target.closest('[data-cs-cat]');
    if(c){cat=c.dataset.csCat;render();return;}
    const cp=e.target.closest('[data-cs-copy]');
    if(cp){
      const txt=ITEMS[+cp.dataset.csCopy].cmd;
      navigator.clipboard?.writeText(txt).then(()=>{cp.textContent=LANG==='pt'?'Copiado!':'Copied!';setTimeout(()=>cp.textContent=LANG==='pt'?'Copiar':'Copy',1200);});
    }
  });
  ov.addEventListener('input',e=>{if(e.target.id==='cs-q'){q=e.target.value.toLowerCase();render();}});
  return ov;
}

function render(){
  const ov=ensureModal(), t=LANG==='pt';
  const list=ITEMS.map((x,i)=>({...x,i})).filter(x=>(cat==='all'||x.cat===cat)&&(!q||(x.pt+x.en+x.cmd+x.cat).toLowerCase().includes(q)));
  ov.innerHTML=`<div class="card ed-box cs-box" role="dialog" aria-modal="true">
    <div class="ed-hd">
      <b>OpenShift Exam Cheat Sheet (EX280 / EX288 / EX380)</b>
      <button type="button" class="pop" data-cs-close="1">${t?'Fechar':'Close'}</button>
    </div>
    <div class="cs-bar">
      <div class="cs-tabs">
        ${['all','ex280','ex288','ex380'].map(c=>`<button type="button" class="pop ${cat===c?'go':''}" data-cs-cat="${c}">${c==='all'?(t?'Todos':'All'):c.toUpperCase()}</button>`).join('')}
      </div>
      <input id="cs-q" type="search" value="${esc(q)}" placeholder="${t?'Filtrar comandos ou YAMLs...':'Filter commands or YAMLs...'}">
    </div>
    <div class="cs-list">
      ${list.map(x=>`<div class="cs-item">
        <div class="cs-ihd"><span class="tag">${x.cat.toUpperCase()}</span><b>${esc(t?x.pt:x.en)}</b><button type="button" class="pop" data-cs-copy="${x.i}">${t?'Copiar':'Copy'}</button></div>
        <pre>${esc(x.cmd)}</pre>
      </div>`).join('')||`<p class="note">${t?'Nenhum resultado.':'No results.'}</p>`}
    </div>
  </div>`;
  const inp=ov.querySelector('#cs-q');
  if(inp){inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);}
}

window.OCP_CHEAT={
  open(filterCat){
    if(filterCat)cat=filterCat;
    const ov=ensureModal();
    ov.hidden=false;
    render();
  }
};
})();
