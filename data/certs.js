/* OpenShift Visual — data/certs.js
   Trilhas de certificação Red Hat OpenShift: EX280, EX288 e EX380.
   Domínios, pesos aproximados, competências e dicas de prova em PT e EN. */
window.CERTS_META={
  source:'https://www.redhat.com/en/services/certifications',
  files:{
    ex280:'EX280 · Red Hat Certified OpenShift Administrator',
    ex288:'EX288 · Red Hat Certified OpenShift Application Developer',
    ex380:'EX380 · Red Hat Certified Specialist in OpenShift Automation and Integration'
  },
  version:'OCP 4.18',
  checked:'2026-12-04'
};

window.CERTS={
 ex280:{
  weights:[['manage',20],['auth',20],['net',20],['store',15],['sched',15],['trouble',10]],
  comp:{
   manage:[['cli',['intro','cluster'],'full'],['proj',['projects'],'full'],['co',['cluster','trouble'],'full'],['mcp',['cluster','nodefail'],'full']],
   auth:[['oauth',['rbac'],'full'],['rbac',['rbac'],'full'],['scc',['scc'],'full'],['sa',['scc','rbac'],'full']],
   net:[['svc',['service'],'full'],['route',['service'],'full'],['tls',['service','config'],'full'],['netpol',['netpol'],'full']],
   store:[['sc',['storage'],'full'],['pvpvc',['storage'],'full'],['odf',['storage'],'full']],
   sched:[['quota',['sched','projects'],'full'],['hpa',['sched'],'full'],['taint',['sched'],'full'],['node',['sched','nodefail'],'full']],
   trouble:[['logs',['trouble','pods'],'full'],['events',['trouble'],'full'],['debug',['trouble','nodefail'],'full']]
  }
 },
 ex288:{
  weights:[['images',20],['builds',25],['deploy',20],['config',20],['net',15]],
  comp:{
   images:[['ubi',['builds','pods'],'full'],['ocnew',['projects','builds'],'full'],['multi',['pods','workloads'],'full']],
   builds:[['s2i',['builds'],'full'],['bc',['builds'],'full'],['is',['builds'],'full'],['hook',['builds'],'full']],
   deploy:[['strat',['rollout'],'full'],['roll',['rollout'],'full'],['helm',['config'],'full'],['probes',['pods'],'full']],
   config:[['cm',['config'],'full'],['sec',['config'],'full'],['scc',['scc'],'full'],['quota',['sched'],'full']],
   net:[['svc',['service'],'full'],['route',['service'],'full'],['netpol',['netpol'],'full']]
  }
 },
 ex380:{
  weights:[['gitops',25],['olm',20],['nodes',20],['sec',20],['obs',15]],
  comp:{
   gitops:[['argo',['gitops'],'full'],['tekton',['gitops','builds'],'full'],['kust',['config','gitops'],'full']],
   olm:[['sub',['operators'],'full'],['crd',['operators'],'full'],['csv',['operators'],'full']],
   nodes:[['mc',['cluster','nodefail'],'full'],['drain',['nodefail'],'full'],['sched',['sched'],'full']],
   sec:[['idp',['rbac'],'full'],['scc',['scc'],'full'],['netpol',['netpol'],'full']],
   obs:[['mon',['trouble','sched'],'full'],['must',['trouble'],'full'],['co',['cluster','trouble'],'full']]
  }
 }
};

window.CERTTXT={
 pt:{
  tabs:{learn:'Aprender',ex280:'EX280',ex288:'EX288',ex380:'EX380',labs:'Labs',quiz:'Simulados'},
  st:{full:'Coberto',partial:'Parcial',planned:'Em breve'},
  ui:{
   domains:'Domínios e competências',coverage:'Cobertura do curso',studied:'estudados',
   tips:'Dicas para a prova',facts:'Como é a prova',roadmap:'Ordem de estudo sugerida',
   weight:'do exame',open:'Abrir lição',mark:'Marcar como estudado',
   src:'Referência: objetivos oficiais da Red Hat ({f}), revisado em {d}. Confira sempre a página oficial do exame antes de agendar.'
  },
  plan:{},
  ex280:{
   t:'EX280 · Red Hat Certified OpenShift Administrator',
   lede:'Para administradores que configuram, operam e resolvem problemas em clusters OpenShift. Prova 100% prática no terminal (oc) e Web Console.',
   facts:[['Formato','Prática (hands-on) em ambiente real OpenShift'],['Duração','3 horas'],['Aprovação','210 de 300 pontos (70%)'],['Validade','3 anos'],['Versão','OpenShift Container Platform 4.x'],['Consulta','Documentação do produto embarcada / offline no ambiente']],
   dom:{manage:'Gerenciamento do cluster e Projects',auth:'Identidade, RBAC e SCC',net:'Rede, Services, Routes e NetworkPolicy',store:'Storage persistente e StorageClasses',sched:'Scheduling, Quotas e Autoscale',trouble:'Troubleshooting e Diagnóstico'},
   c:{
    cli:'Usar o CLI oc e o Web Console para gerenciar recursos do cluster',
    proj:'Criar e configurar Projects, limites padrão e templates de projeto',
    co:'Inspecionar ClusterOperators (oc get co) e saúde do control plane',
    mcp:'Gerenciar MachineConfigPools e atualizações de nós RHCOS',
    oauth:'Configurar Identity Providers (HTPasswd, LDAP) via recurso OAuth',
    rbac:'Gerenciar usuários, grupos, Roles, ClusterRoles e bindings (oc adm policy)',
    scc:'Configurar e associar Security Context Constraints (restricted-v2, anyuid, nonroot)',
    sa:'Criar ServiceAccounts e conceder permissões mínimas e SCCs',
    svc:'Expor aplicações internamente com Services (ClusterIP, headless)',
    route:'Criar e configurar Routes HTTP, Edge, Passthrough e Re-encrypt',
    tls:'Configurar certificados TLS em Routes e ingress controller',
    netpol:'Restringir tráfego entre Projects e Pods com NetworkPolicies',
    sc:'Configurar StorageClasses e provisionamento dinâmico',
    pvpvc:'Gerenciar PersistentVolumes, PersistentVolumeClaims e modos de acesso',
    odf:'Entender storage compartilhado (RWX) e operadores de storage (ODF/CSI)',
    quota:'Aplicar ResourceQuota e LimitRange por Project',
    hpa:'Configurar HorizontalPodAutoscaler com base em CPU/memória',
    taint:'Controlar agendamento com NodeSelectors, Taints e Tolerations',
    node:'Gerenciar capacidade dos nós, cordon, uncordon e drain',
    logs:'Analisar logs de containers e eventos do cluster (oc logs, oc get events)',
    events:'Diagnosticar falhas de agendamento, ImagePullBackOff e CrashLoopBackOff',
    debug:'Usar oc debug node/ e oc rsh para investigar nós e pods'
   },
   tips:[
    ['Domine o comando oc adm','Quase metade das tarefas administrativas usa oc adm: policy add-role-to-user, policy add-scc-to-user, cordon, drain e must-gather.'],
    ['OAuth e HTPasswd de cor','Criar secret com htpasswd, referenciar no CR OAuth/cluster e aguardar os pods do namespace openshift-authentication reiniciarem cai praticamente sempre.'],
    ['Cuidado com SCC','Quando um container precisa rodar como root ou porta < 1024, NÃO edite a SCC padrão: crie uma ServiceAccount dedicada e dê anyuid a ela.'],
    ['Routes TLS: saiba os 3 modos','Edge (TLS termina no Router), Passthrough (TLS vai até o Pod) e Re-encrypt (Router re-criptografa até o Pod).'],
    ['Verifique ClusterOperators após mudanças','Sempre rode oc get co e oc get mcp após alterar OAuth, Ingress ou MachineConfigs para confirmar que tudo estabilizou.'],
    ['Use oc explain e --dry-run=client','oc explain route.spec.tls e oc create ... --dry-run=client -o yaml economizam muito tempo na prova.']
   ]
  },
  ex288:{
   t:'EX288 · Red Hat Certified OpenShift Application Developer',
   lede:'Para desenvolvedores que constroem, configuram, implantam e expõem aplicações containerizadas no OpenShift.',
   facts:[['Formato','Prática (hands-on) no terminal e Console'],['Duração','3 horas'],['Aprovação','210 de 300 pontos (70%)'],['Validade','3 anos'],['Versão','OpenShift Container Platform 4.x'],['Consulta','Documentação do produto disponível no ambiente']],
   dom:{images:'Imagens de container e oc new-app',builds:'Builds, S2I e ImageStreams',deploy:'Deployments, Rollouts, Helm e Probes',config:'Configuração, Secrets e Segurança do App',net:'Exposição com Services, Routes e NetworkPolicy'},
   c:{
    ubi:'Construir imagens seguras usando Red Hat UBI sem rodar como root',
    ocnew:'Implantar aplicações rapidamente com oc new-app a partir de Git ou imagem',
    multi:'Projetar pods multi-container (initContainers e sidecars)',
    s2i:'Usar Source-to-Image (S2I) para gerar imagens direto do código-fonte',
    bc:'Configurar BuildConfigs, estratégias (Source/Docker) e triggers',
    is:'Gerenciar ImageStreams, tags e triggers de atualização automática',
    hook:'Configurar webhooks e lifecycle hooks de build/deploy',
    strat:'Implementar estratégias RollingUpdate, Recreate, Blue/Green e Canary',
    roll:'Controlar revisões e rollbacks com oc rollout',
    helm:'Instalar e customizar aplicações usando Helm Charts e Kustomize',
    probes:'Implementar readinessProbe, livenessProbe e startupProbe',
    cm:'Injetar configurações via ConfigMaps (variáveis de ambiente e volumes)',
    sec:'Gerenciar dados sensíveis e imagePullSecrets com Secrets',
    scc:'Adaptar aplicações para rodar sob a SCC restricted-v2 (UID aleatório)',
    quota:'Definir requests e limits compatíveis com LimitRanges do Project',
    svc:'Configurar Services e portas nomeadas para comunicação interna',
    route:'Expor aplicações com Routes (hostname customizado, TLS, weight)',
    netpol:'Isolar camadas (frontend → backend → db) com NetworkPolicy'
   },
   tips:[
    ['oc new-app é seu melhor amigo','oc new-app --name=app --image=... ou apontando para um repo Git cria BuildConfig, ImageStream, Deployment e Service de uma vez.'],
    ['UID aleatório da SCC restricted-v2','No OpenShift, o container roda com UID aleatório e GID 0. Garanta permissões de grupo (chgrp -R 0 && chmod -R g=u) nos diretórios graváveis.'],
    ['Troubleshoot de BuildConfig','Se um build falhar, rode oc logs bc/<nome> -f e oc describe bc/<nome> para ver o erro exato da etapa S2I ou Dockerfile.'],
    ['Canary com Route','oc set route-backends <route> svc-v1=80 svc-v2=20 divide o tráfego HTTP diretamente no HAProxy Router sem precisar de Service Mesh.'],
    ['Probes sempre!','ReadinessProbe evita que o Service/Route mande tráfego antes do app subir; LivenessProbe reinicia containers travados.']
   ]
  },
  ex380:{
   t:'EX380 · Red Hat Certified Specialist in OpenShift Automation & Integration',
   lede:'Para engenheiros de plataforma que automatizam clusters OpenShift com GitOps, Operators, MachineConfigs e observabilidade em escala.',
   facts:[['Formato','Prática (hands-on) em clusters multi-nó'],['Duração','4 horas'],['Pré-requisito','EX280 recomendada'],['Validade','3 anos'],['Versão','OpenShift Container Platform 4.x'],['Consulta','Documentação oficial no ambiente']],
   dom:{gitops:'OpenShift GitOps (ArgoCD) e Pipelines',olm:'Operators e Operator Lifecycle Manager (OLM)',nodes:'Automação de Nós e MachineConfig',sec:'Identidade avançada, SCC e Segurança',obs:'Observabilidade, Alertas e Diagnóstico'},
   c:{
    argo:'Configurar Applications e ApplicationSets no OpenShift GitOps (ArgoCD)',
    tekton:'Orquestrar pipelines CI/CD nativos com OpenShift Pipelines (Tekton)',
    kust:'Estruturar overlays de Kustomize por ambiente (dev/stage/prod)',
    sub:'Instalar e atualizar Operators via Subscription e InstallPlan (OLM)',
    crd:'Criar instâncias de Custom Resource Definitions (CRDs)',
    csv:'Inspecionar ClusterServiceVersions e OperatorGroups',
    mc:'Aplicar configurações de SO (sysctl, chrony, kubelet) via MachineConfig',
    drain:'Planejar manutenção automatizada com cordon/drain e MachineConfigPool',
    sched:'Configurar node affinity, pod anti-affinity e topologySpreadConstraints',
    idp:'Integrar Identity Providers corporativos e sincronização de grupos',
    scc:'Criar SCCs customizadas e vincular a workloads específicos',
    netpol:'Implementar políticas de isolamento zero-trust entre namespaces',
    mon:'Consultar métricas de workload do usuário e alertas no Prometheus',
    must:'Coletar diagnósticos completos com oc adm must-gather',
    co:'Monitorar e recuperar ClusterOperators degradados'
   },
   tips:[
    ['MachineConfigPool: atenção ao reboot','Qualquer MachineConfig aplicado a worker ou master faz rolling reboot dos nós. Acompanhe com oc get mcp -w.'],
    ['OLM: Subscription + OperatorGroup','Para instalar um Operator via YAML em um namespace específico, você precisa de Namespace, OperatorGroup e Subscription.'],
    ['ArgoCD OutOfSync vs Degraded','No OpenShift GitOps, confira os status Health e Sync. Campos modificados por mutating webhooks podem exigir ignoreDifferences.'],
    ['Kustomize nativo no oc','oc apply -k overlays/prod aplica Kustomize diretamente sem precisar instalar binários extras.']
   ]
  }
 },
 en:{
  tabs:{learn:'Learn',ex280:'EX280',ex288:'EX288',ex380:'EX380',labs:'Labs',quiz:'Mock exams'},
  st:{full:'Covered',partial:'Partial',planned:'Coming soon'},
  ui:{
   domains:'Domains and competencies',coverage:'Course coverage',studied:'studied',
   tips:'Exam tips',facts:'About the exam',roadmap:'Suggested study order',
   weight:'of the exam',open:'Open lesson',mark:'Mark as studied',
   src:'Reference: official Red Hat exam objectives ({f}), reviewed on {d}. Always verify the latest exam page before booking.'
  },
  plan:{},
  ex280:{
   t:'EX280 · Red Hat Certified OpenShift Administrator',
   lede:'For administrators who configure, operate and troubleshoot OpenShift clusters. 100% hands-on exam using the oc CLI and Web Console.',
   facts:[['Format','Hands-on on a live OpenShift environment'],['Duration','3 hours'],['Passing score','210 out of 300 (70%)'],['Valid for','3 years'],['Version','OpenShift Container Platform 4.x'],['Reference','Embedded product documentation available during exam']],
   dom:{manage:'Cluster Management & Projects',auth:'Identity, RBAC & SCC',net:'Networking, Services, Routes & NetworkPolicy',store:'Persistent Storage & StorageClasses',sched:'Scheduling, Quotas & Autoscaling',trouble:'Troubleshooting & Diagnostics'},
   c:{
    cli:'Use the oc CLI and Web Console to manage cluster resources',
    proj:'Create and configure Projects, default limits and project templates',
    co:'Inspect ClusterOperators (oc get co) and control plane health',
    mcp:'Manage MachineConfigPools and RHCOS node updates',
    oauth:'Configure Identity Providers (HTPasswd, LDAP) via OAuth resource',
    rbac:'Manage users, groups, Roles, ClusterRoles and bindings (oc adm policy)',
    scc:'Configure and bind Security Context Constraints (restricted-v2, anyuid, nonroot)',
    sa:'Create ServiceAccounts and grant least-privilege roles and SCCs',
    svc:'Expose applications internally with Services (ClusterIP, headless)',
    route:'Create and configure HTTP, Edge, Passthrough and Re-encrypt Routes',
    tls:'Configure TLS certificates on Routes and the Ingress Controller',
    netpol:'Restrict traffic between Projects and Pods using NetworkPolicies',
    sc:'Configure StorageClasses and dynamic volume provisioning',
    pvpvc:'Manage PersistentVolumes, PersistentVolumeClaims and access modes',
    odf:'Understand shared storage (RWX) and storage operators (ODF/CSI)',
    quota:'Enforce ResourceQuota and LimitRange per Project',
    hpa:'Configure HorizontalPodAutoscaler based on CPU/memory',
    taint:'Control scheduling with NodeSelectors, Taints and Tolerations',
    node:'Manage node capacity, cordon, uncordon and drain',
    logs:'Analyse container logs and cluster events (oc logs, oc get events)',
    events:'Diagnose scheduling failures, ImagePullBackOff and CrashLoopBackOff',
    debug:'Use oc debug node/ and oc rsh to inspect nodes and pods'
   },
   tips:[
    ['Master oc adm commands','Nearly half of admin tasks rely on oc adm: policy add-role-to-user, policy add-scc-to-user, cordon, drain and must-gather.'],
    ['OAuth & HTPasswd by heart','Creating an htpasswd Secret, referencing it in OAuth/cluster and waiting for openshift-authentication pods to roll out is a classic task.'],
    ['Be careful with SCCs','When a container needs root or port < 1024, NEVER edit the default SCC: create a dedicated ServiceAccount and grant anyuid to it.'],
    ['Route TLS: know all 3 modes','Edge (TLS terminates at Router), Passthrough (TLS goes straight to Pod), and Re-encrypt (Router re-encrypts to Pod).'],
    ['Check ClusterOperators after changes','Always run oc get co and oc get mcp after editing OAuth, Ingress or MachineConfigs to verify stability.'],
    ['Use oc explain and --dry-run=client','oc explain route.spec.tls and oc create ... --dry-run=client -o yaml save huge amounts of time.']
   ]
  },
  ex288:{
   t:'EX288 · Red Hat Certified OpenShift Application Developer',
   lede:'For developers who build, configure, deploy and expose containerized applications on OpenShift.',
   facts:[['Format','Hands-on in terminal and Web Console'],['Duration','3 hours'],['Passing score','210 out of 300 (70%)'],['Valid for','3 years'],['Version','OpenShift Container Platform 4.x'],['Reference','Product documentation available in the exam environment']],
   dom:{images:'Container Images & oc new-app',builds:'Builds, S2I & ImageStreams',deploy:'Deployments, Rollouts, Helm & Probes',config:'Configuration, Secrets & App Security',net:'Exposing Apps with Services, Routes & NetworkPolicy'},
   c:{
    ubi:'Build secure images using Red Hat UBI without running as root',
    ocnew:'Deploy applications quickly with oc new-app from Git or container image',
    multi:'Design multi-container pods (initContainers and sidecars)',
    s2i:'Use Source-to-Image (S2I) to build images directly from source code',
    bc:'Configure BuildConfigs, build strategies (Source/Docker) and triggers',
    is:'Manage ImageStreams, tags and automatic deployment triggers',
    hook:'Configure webhooks and build/deploy lifecycle hooks',
    strat:'Implement RollingUpdate, Recreate, Blue/Green and Canary strategies',
    roll:'Control revisions and rollbacks with oc rollout',
    helm:'Install and customize applications using Helm Charts and Kustomize',
    probes:'Implement readinessProbe, livenessProbe and startupProbe',
    cm:'Inject configuration via ConfigMaps (env vars and mounted volumes)',
    sec:'Manage sensitive data and imagePullSecrets with Secrets',
    scc:'Adapt apps to run under the restricted-v2 SCC (arbitrary UID)',
    quota:'Define requests and limits compatible with Project LimitRanges',
    svc:'Configure Services and named ports for internal communication',
    route:'Expose apps with Routes (custom hostname, TLS, traffic weight)',
    netpol:'Isolate tiers (frontend → backend → db) with NetworkPolicy'
   },
   tips:[
    ['oc new-app is your best friend','oc new-app --name=app --image=... or pointing to a Git repo scaffolds BuildConfig, ImageStream, Deployment and Service at once.'],
    ['Arbitrary UID in restricted-v2','OpenShift runs containers with a random UID and GID 0. Ensure group permissions (chgrp -R 0 && chmod -R g=u) on writable paths.'],
    ['Troubleshooting BuildConfigs','If a build fails, run oc logs bc/<name> -f and oc describe bc/<name> to inspect the exact S2I or Dockerfile failure.'],
    ['Canary with Route weights','oc set route-backends <route> svc-v1=80 svc-v2=20 splits HTTP traffic directly in the HAProxy Router without needing Service Mesh.'],
    ['Always configure Probes','ReadinessProbe prevents traffic before the app is ready; LivenessProbe restarts stuck containers.']
   ]
  },
  ex380:{
   t:'EX380 · Red Hat Certified Specialist in OpenShift Automation & Integration',
   lede:'For platform engineers automating OpenShift clusters with GitOps, Operators, MachineConfigs and observability at scale.',
   facts:[['Format','Hands-on on multi-node clusters'],['Duration','4 hours'],['Prerequisite','EX280 recommended'],['Valid for','3 years'],['Version','OpenShift Container Platform 4.x'],['Reference','Official docs available in environment']],
   dom:{gitops:'OpenShift GitOps (ArgoCD) & Pipelines',olm:'Operators & Operator Lifecycle Manager (OLM)',nodes:'Node Automation & MachineConfig',sec:'Advanced Identity, SCC & Security',obs:'Observability, Alerts & Diagnostics'},
   c:{
    argo:'Configure Applications and ApplicationSets in OpenShift GitOps (ArgoCD)',
    tekton:'Orchestrate native CI/CD pipelines with OpenShift Pipelines (Tekton)',
    kust:'Structure Kustomize overlays per environment (dev/stage/prod)',
    sub:'Install and upgrade Operators via Subscription and InstallPlan (OLM)',
    crd:'Create Custom Resource Definition (CRD) instances',
    csv:'Inspect ClusterServiceVersions and OperatorGroups',
    mc:'Apply OS-level configuration (sysctl, chrony, kubelet) via MachineConfig',
    drain:'Plan automated maintenance with cordon/drain and MachineConfigPool',
    sched:'Configure node affinity, pod anti-affinity and topologySpreadConstraints',
    idp:'Integrate enterprise Identity Providers and group sync',
    scc:'Create custom SCCs and bind them to specific workloads',
    netpol:'Implement zero-trust isolation policies across namespaces',
    mon:'Query user-workload metrics and alerts in Prometheus',
    must:'Collect full cluster diagnostics with oc adm must-gather',
    co:'Monitor and recover degraded ClusterOperators'
   },
   tips:[
    ['MachineConfigPool: watch for reboots','Any MachineConfig applied to worker or master triggers a rolling node reboot. Watch progress with oc get mcp -w.'],
    ['OLM: Subscription + OperatorGroup','To install a namespaced Operator via YAML, you need Namespace, OperatorGroup and Subscription.'],
    ['ArgoCD OutOfSync vs Degraded','In OpenShift GitOps, check both Health and Sync status. Webhook-mutated fields may need ignoreDifferences.'],
    ['Built-in Kustomize in oc','oc apply -k overlays/prod applies Kustomize directly without extra binaries.']
   ]
  }
 }
};

window.CERTS_TAB=function(tips,pref,picked){
  var has=['ex280','ex288','ex380'].filter(function(k){return tips&&tips[k]});
  if(!has.length)return null;
  if(picked||tips[pref]||has.length!==1)return pref;
  return has[0];
};
