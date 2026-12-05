/* OpenShift Visual — js/labs/ui.js
   Simulador prático (Hands-on Labs) com terminal Linux + oc stateful, Cluster Inspector, Modo Prova e editor modal YAML/vi. */
(function(){
'use strict';

let active=false, labId=null, sb=null, curTask=0, results={}, timer=0, endAt=0, hist=[], histIdx=-1, examMode=false, showTopo=true;
const C=()=>$('#cert');
const L_=o=>o[LANG]||o.pt;
const fmt=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60;return h?`${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`:`${m}:${String(sec).padStart(2,'0')}`};

/* ---------- Modal YAML / vi Editor ---------- */
function openModalEditor(ed){
  let ov=document.getElementById('ocp-ed-modal');
  if(!ov){
    ov=document.createElement('div');
    ov.id='ocp-ed-modal';
    ov.className='ed-ov';
    document.body.appendChild(ov);
  }
  ov.innerHTML=`<div class="card ed-box" role="dialog" aria-modal="true">
    <div class="ed-hd"><b>${esc(ed.title)}</b><span>${LANG==='pt'?'Editor YAML / vi simulado':'Simulated YAML / vi editor'}</span></div>
    <textarea class="ed-ta" spellcheck="false">${esc(ed.content)}</textarea>
    <div class="ed-ft">
      <button type="button" class="pop" data-ed="cancel">${LANG==='pt'?'Cancelar (:q!)':'Cancel (:q!)'}</button>
      <button type="button" class="pop go" data-ed="save">${LANG==='pt'?'Salvar e Aplicar (:wq)':'Save & Apply (:wq)'}</button>
    </div>
  </div>`;
  ov.hidden=false;
  const ta=ov.querySelector('.ed-ta');
  ta.focus();
  ov.onclick=e=>{
    const b=e.target.closest('[data-ed]');
    if(!b)return;
    if(b.dataset.ed==='cancel'){ov.hidden=true;return;}
    if(b.dataset.ed==='save'){
      const res=ed.onSave(ta.value);
      ov.hidden=true;
      appendLog(`# ${ed.title}`,res?.txt||'',res?.err);
      updateInspector();
    }
  };
}

let logEl=null;
function appendLog(cmd,out,err){
  if(!logEl)return;
  if(cmd){
    const c=document.createElement('div');
    c.className='lab-cmd';
    c.textContent=cmd;
    logEl.appendChild(c);
  }
  if(out){
    const o=document.createElement('pre');
    o.className='lab-out'+(err?' err':'');
    o.textContent=out;
    logEl.appendChild(o);
  }
  logEl.scrollTop=logEl.scrollHeight;
}

function promptStr(){
  if(!sb)return'$ ';
  if(sb.debugNode)return sb.chrooted?'sh-5.1# ':'[root@debug /]# ';
  return `[student@bastion ${sb.cwd==='/home/student'?'~':sb.cwd.split('/').pop()||'/' } (${sb.project})]$ `;
}

function renderTopologySvg(){
  if(!sb)return'';
  const c=sb.cluster, ns=sb.project;
  const deps=c.deployments.filter(d=>d.ns===ns);
  const svcs=c.services.filter(s=>s.ns===ns);
  const rts=c.routes.filter(r=>r.ns===ns);
  if(!deps.length&&!svcs.length&&!rts.length){
    return `<div class="topo-empty">${LANG==='pt'?`Nenhum workload no project "${esc(ns)}". Troque com \`oc project <nome>\` ou crie um app.`:`No workloads in project "${esc(ns)}". Switch with \`oc project <name>\` or create an app.`}</div>`;
  }
  const cols=[rts,svcs,deps], W=760, H=Math.max(120,Math.max(rts.length,svcs.length,deps.length,1)*64+24);
  const xs=[40,290,540], bw=180, bh=48;
  const pos={};
  const nodesSvg=[];
  cols.forEach((arr,ci)=>arr.forEach((item,ri)=>{
    const x=xs[ci], y=16+ri*64;
    pos[ci+':'+item.name]=[x,y];
    if(ci===0){
      const tls=item.tls&&item.tls!=='None';
      nodesSvg.push(`<g transform="translate(${x},${y})"><rect width="${bw}" height="${bh}" rx="10" fill="${tls?'var(--green)':'var(--yel)'}" stroke="var(--ink)" stroke-width="1.6"/><text x="10" y="20" font-size="11" font-weight="800">${tls?'🔒 ':''}Route: ${esc(item.name)}</text><text x="10" y="36" font-size="10" fill="var(--muted)">${esc(item.tls)} · ${esc(item.host).slice(0,22)}</text></g>`);
    }else if(ci===1){
      nodesSvg.push(`<g transform="translate(${x},${y})"><rect width="${bw}" height="${bh}" rx="10" fill="var(--org)" stroke="var(--ink)" stroke-width="1.6"/><text x="10" y="20" font-size="11" font-weight="800">Svc: ${esc(item.name)}</text><text x="10" y="36" font-size="10" fill="var(--muted)">${esc(item.ip)}:${item.port}</text></g>`);
    }else{
      const pods=c.pods.filter(p=>p.ns===ns&&p.owner===item.name);
      const ok=pods.length>0&&pods.every(p=>p.status==='Running');
      nodesSvg.push(`<g transform="translate(${x},${y})"><rect width="${bw}" height="${bh}" rx="10" fill="${ok?'#cfe1f6':'var(--red)'}" stroke="var(--ink)" stroke-width="1.6"/><text x="10" y="20" font-size="11" font-weight="800">Deploy: ${esc(item.name)} (${pods.length})</text><text x="10" y="36" font-size="10" fill="${ok?'var(--ink)':'var(--redink)'}">${ok?'Running':'CrashLoop'} · SA:${esc(item.sa||'default')}</text></g>`);
    }
  }));
  const edges=[];
  rts.forEach(r=>{
    const p1=pos['0:'+r.name];
    const targets=r.weights&&r.weights.length?r.weights.map(w=>({name:w.name,lb:w.weight+'%'})):[{name:r.service,lb:''}];
    targets.forEach(t=>{
      const p2=pos['1:'+t.name];
      if(p1&&p2){
        const x1=p1[0]+bw,y1=p1[1]+bh/2,x2=p2[0],y2=p2[1]+bh/2;
        edges.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="${r.tls!=='None'?'none':'4 3'}"/>`);
        if(t.lb)edges.push(`<text x="${(x1+x2)/2}" y="${(y1+y2)/2-4}" font-size="10" font-weight="700" text-anchor="middle">${esc(t.lb)}</text>`);
      }
    });
  });
  svcs.forEach(s=>{
    const p1=pos['1:'+s.name];
    deps.forEach(d=>{
      const p2=pos['2:'+d.name];
      if(p1&&p2&&(d.name===s.name||s.selector?.app===d.name||s.selector?.app==='loja')){
        edges.push(`<line x1="${p1[0]+bw}" y1="${p1[1]+bh/2}" x2="${p2[0]}" y2="${p2[1]+bh/2}" stroke="var(--ink)" stroke-width="1.6"/>`);
      }
    });
  });
  return `<svg class="topo-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Live OpenShift Topology">${edges.join('')}${nodesSvg.join('')}</svg>`;
}

function inspectorHtml(){
  if(!sb)return'';
  const c=sb.cluster, t=LANG==='pt';
  const pods=c.pods.map(p=>`<span class="ci-tag ${p.status==='Running'?'ok':'bad'}">${esc(p.ns)}/${esc(p.owner)} (${esc(p.status)})</span>`).join('');
  const rts=c.routes.map(r=>`<span class="ci-tag">${esc(r.name)} · ${esc(r.tls)}</span>`).join('');
  const nds=c.nodes.map(n=>`<span class="ci-tag ${n.sched?'ok':'bad'}">${esc(n.name)} ${n.sched?'Ready':'Drained'}</span>`).join('');
  return `<div class="lab-insp">
    <div style="display:flex;align-items:center;gap:10px"><b>${t?'Cluster Inspector & Topology (ao vivo)':'Live Cluster Inspector & Topology'}</b><span class="ci-tag">${esc(sb.project)}</span><button type="button" class="pop" style="margin-left:auto;padding:2px 8px;font-size:11px" data-lab-topo="1">${showTopo?(t?'Ocultar Topology':'Hide Topology'):(t?'Mostrar Topology':'Show Topology')}</button></div>
    <div class="ci-row"><small>Nodes:</small>${nds}</div>
    <div class="ci-row"><small>Pods:</small>${pods||'<em>—</em>'}</div>
    <div class="ci-row"><small>Routes:</small>${rts||'<em>—</em>'}</div>
    <div class="ci-row"><small>${t?'Recursos':'Resources'}:</small><span>Secrets: ${c.secrets.length} · PVCs: ${c.pvcs.length} · Argo: ${c.applications.length} · OLM: ${c.subscriptions.length} · MC: ${c.machineconfigs.length}</span></div>
    ${showTopo?`<div class="topo-wrap">${renderTopologySvg()}</div>`:''}
  </div>`;
}

function updateInspector(){
  const el=document.getElementById('lab-insp');
  if(el)el.innerHTML=inspectorHtml();
}

function syncExamMode(){
  document.body.classList.toggle('exam-mode',active&&examMode);
  const csb=document.getElementById('csBtn');
  if(csb)csb.disabled=active&&examMode;
}

function startLab(id){
  const L=window.OCPLABS[id];
  labId=id;
  sb=window.OCPSandbox.createSandbox(L.seed);
  curTask=0;
  results={};
  hist=[];histIdx=-1;
  endAt=Date.now()+L.minutes*60000;
  clearInterval(timer);
  timer=setInterval(()=>{
    const el=document.getElementById('lab-timer');
    if(!el)return;
    const left=(endAt-Date.now())/1000;
    el.textContent='◷ '+fmt(left);
    if(left<=0)clearInterval(timer);
  },1000);
  renderWorkspace();
}

function landing(){
  const t=LANG==='pt';
  C().innerHTML=`<section class="qz"><header class="qzh">
    <h1>${t?'Labs Práticos (Linux + oc Sandbox)':'Hands-on Labs (Linux + oc Sandbox)'}</h1>
    <p class="lede">${t?'Ambiente stateful no navegador com sistema de arquivos Linux, htpasswd, openssl, curl, helm, vi/oc edit e cluster OpenShift simulado com correção automática.':'Stateful in-browser environment with a Linux filesystem, htpasswd, openssl, curl, helm, vi/oc edit and a simulated OpenShift cluster with auto-grading.'}</p>
  </header>
  <div class="qzcards">${['ex280','ex288','ex380'].map(id=>{
    const L=window.OCPLABS[id];
    const desc={
      ex280:t?'10 tarefas reais: HTPasswd OAuth, remover kubeadmin, RBAC, SCC anyuid, Route Edge & Re-encrypt, Project Template, PVC RWX, drain e node-logs.':'10 real tasks: HTPasswd OAuth, remove kubeadmin, RBAC, anyuid SCC, Edge & Re-encrypt Routes, Project Template, RWX PVC, drain and node-logs.',
      ex288:t?'7 tarefas reais: corrigir imagem, ConfigMap env, Probes (readiness/liveness), montar Secret como volume, S2I binary build, Canary Route e HPA.':'7 real tasks: fix broken image, ConfigMap env, Probes (readiness/liveness), Secret volume mount, S2I binary build, Canary Route and HPA.',
      ex380:t?'4 tarefas reais: ArgoCD Application com selfHeal, Operator via OLM (OperatorGroup + Subscription), MachineConfig e NetworkPolicy para Ingress.':'4 real tasks: ArgoCD Application with selfHeal, Operator via OLM (OperatorGroup + Subscription), MachineConfig and Ingress NetworkPolicy.'
    };
    return `<article class="card qzc">
      <h2>${L.name}</h2>
      <p>${desc[id]}</p>
      <dl><dt>${t?'Duração':'Duration'}</dt><dd>${L.minutes} min · ${L.tasks.length} ${t?'tarefas':'tasks'}</dd></dl>
      <div class="qzact"><button type="button" class="pop go" data-lab-start="${id}">${t?'Iniciar Lab':'Start Lab'}</button></div>
    </article>`;
  }).join('')}</div></section>`;
  document.title=`Labs · OpenShift Visual`;
  syncExamMode();
}

function renderWorkspace(){
  const L=window.OCPLABS[labId], tk=L.tasks[curTask], t=LANG==='pt';
  const passed=Object.values(results).filter(r=>r.ok).length;
  const res=results[tk.id];
  syncExamMode();
  C().innerHTML=`<section class="lab-wrap">
    <header class="card lab-bar">
      <b>${esc(L.name)}</b>
      <label class="qzmk"><input type="checkbox" data-lab-exam="1" ${examMode?'checked':''}> ${t?'Modo Prova (sem dicas)':'Exam Mode (no hints)'}</label>
      <span class="lab-score">${passed} / ${L.tasks.length} ${t?'concluídas':'passed'}</span>
      <span class="qzt" id="lab-timer">◷ ${fmt((endAt-Date.now())/1000)}</span>
      <button type="button" class="pop" data-lab-reset="1">${t?'Reiniciar':'Reset'}</button>
      <a class="lk" href="#labs">${t?'Todos os Labs':'All Labs'}</a>
    </header>
    <div id="lab-insp" class="card">${inspectorHtml()}</div>
    <div class="lab-grid">
      <aside class="card lab-side">
        <div class="lab-tabs">${L.tasks.map((x,i)=>{
          const r=results[x.id];
          return `<button type="button" class="lab-tbtn ${i===curTask?'on':''} ${r?(r.ok?'ok':'bad'):''}" data-lab-task="${i}">${r?(r.ok?'✓':'✗'):(i+1)}</button>`;
        }).join('')}</div>
        <div class="lab-inst">
          <h2>${esc(L_(tk).title)}</h2>
          <p>${esc(L_(tk).desc).replace(/`([^`]+)`/g,'<code>$1</code>')}</p>
          ${examMode?'':`<details class="lab-hint"><summary>${t?'Ver dica / comando':'Show hint'}</summary><code>${esc(L_(tk).hint)}</code></details>`}
          <div class="lab-actions">
            <button type="button" class="pop go" data-lab-verify="${tk.id}">${t?'Verificar Tarefa':'Verify Task'}</button>
          </div>
          ${res?`<div class="call ${res.ok?'good':'warn'}"><div><small>${res.ok?(t?'Aprovado':'Passed'):(t?'Ainda não':'Not yet')}</small>${esc(L_(res))}</div></div>`:''}
        </div>
      </aside>
      <section class="card lab-term">
        <div class="lab-thd"><span>${esc(promptStr())}</span><small>${t?'Shift+Enter = nova linha (heredoc) · Enter = executar':'Shift+Enter = newline (heredoc) · Enter = run'}</small></div>
        <div class="lab-log" id="lab-log"></div>
        <div class="lab-in">
          <span class="lab-pr" id="lab-pr">${esc(promptStr())}</span>
          <textarea id="lab-cmd" rows="1" placeholder="oc get pods · vi file.yaml · cat <<EOF > f.yaml ..." spellcheck="false"></textarea>
        </div>
      </section>
    </div>
  </section>`;
  logEl=document.getElementById('lab-log');
  appendLog('',t?'# Sandbox pronto. Digite `ls`, `oc get nodes`, `oc projects` ou `vi arquivo.yaml`.':'# Sandbox ready. Try `ls`, `oc get nodes`, `oc projects` or `vi file.yaml`.');
  const ta=document.getElementById('lab-cmd');
  ta.focus();
  ta.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.shiftKey){
      e.preventDefault();
      const val=ta.value;
      if(!val.trim())return;
      hist.push(val);histIdx=hist.length;
      ta.value='';ta.rows=1;
      const pr=promptStr();
      const out=window.OCPSandbox.execSandbox(sb,val,{openEditor:openModalEditor});
      if(out.clear){logEl.innerHTML='';return;}
      if(!out.modal)appendLog(pr+val,out.txt,out.err);
      document.getElementById('lab-pr').textContent=promptStr();
      document.querySelector('.lab-thd span').textContent=promptStr();
      updateInspector();
    }else if(e.key==='Enter'&&e.shiftKey){
      ta.rows=Math.min(10,ta.value.split('\n').length+1);
    }else if(e.key==='ArrowUp'&&!ta.value.includes('\n')){
      if(histIdx>0){histIdx--;ta.value=hist[histIdx];}
    }else if(e.key==='ArrowDown'&&!ta.value.includes('\n')){
      if(histIdx<hist.length-1){histIdx++;ta.value=hist[histIdx];}else{histIdx=hist.length;ta.value='';}
    }
  });
}

C().addEventListener('click',e=>{
  if(!active)return;
  const st=e.target.closest('[data-lab-start]');
  if(st){startLab(st.dataset.labStart);return;}
  const tk=e.target.closest('[data-lab-task]');
  if(tk){curTask=+tk.dataset.labTask;renderWorkspace();return;}
  const vr=e.target.closest('[data-lab-verify]');
  if(vr){
    const L=window.OCPLABS[labId], tObj=L.tasks.find(x=>x.id===vr.dataset.labVerify);
    results[tObj.id]=tObj.verify(sb);
    renderWorkspace();
    return;
  }
  if(e.target.closest('[data-lab-reset]')){startLab(labId);return;}
  if(e.target.closest('[data-lab-topo]')){showTopo=!showTopo;updateInspector();return;}
});
C().addEventListener('change',e=>{
  if(!active)return;
  if(e.target.dataset.labExam){examMode=e.target.checked;renderWorkspace();}
});

window.OCPLABS_UI={
  open(sub){
    active=true;
    if(!sub||!window.OCPLABS[sub]){labId=null;landing();return;}
    if(labId!==sub||!sb)startLab(sub);
    else renderWorkspace();
  },
  close(){active=false;clearInterval(timer);syncExamMode();},
  openEditor:openModalEditor
};
})();
