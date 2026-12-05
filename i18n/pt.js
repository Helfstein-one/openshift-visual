window.TXT=window.TXT||{};
window.TXT.pt={lbl:(window.TXT.pt||{}).lbl||{},
ui:{
  refVer:'Conteúdo de referência: OpenShift {v}, base das certificações EX280, EX288 e EX380 (revisado em {d}).',
  refSrc:'documentação oficial',by:'OpenShift Visual',byTitle:'OpenShift Visual',
  examNo:'Esta lição não tem dicas específicas para a {e}.',examSee:'Há dicas em: {o}.',examT:'Na prova',
  lessons:'lições',progress:'Progresso',search:'Buscar lições e conceitos…',noResults:'Nada encontrado.',
  theme:'Tema',themeLight:'Tema claro',themeDark:'Tema escuro',inDiagram:'Neste passo',
  course:'Curso',steps:'passos',lesson:'Lição',of:'de',step:'Passo',
  key:'Ideia-chave',good:'Bom saber',warn:'Atenção',changed:'O que mudou',
  copy:'Copiar',copied:'Copiado',copyFail:'Selecione e copie',
  end:'Fim do curso',nextLesson:'Próxima lição',next:'Próximo',
  replay:'Repetir',pause:'Pausar',resume:'Continuar',full:'Tela cheia',
  inLesson:'Nesta lição',back:'Voltar',kStep:'passo',kReplay:'repetir',kPause:'pausar',
  learn:'Você vai aprender',openMenu:'Abrir lições',lang:'Idioma',
  leg_req:'requisição',leg_heavy:'requisição pesada',leg_hc:'health check',leg_bad:'requisição com falha',leg_tls:'tráfego criptografado',
  extraTag:'fora da prova',extra:'Extra',
  sideHide:'Recolher o menu',sideShow:'Mostrar o menu',fsHide:'Ocultar o texto',fsShow:'Mostrar o texto',
  railProg:'Progresso: {d} de {t} lições',flyEsc:'Esc fecha',flyAll:'Abrir o menu completo',
  simChip:'Simulador',simTag:'Simulador',simChipTime:'tempo real ou acelerado',
  simT:'Simulador: falha de node & drain',simLede:'Derrube e religue workers e veja, segundo a segundo, como o OpenShift reage e reagenda os pods.',
  simIntro:'Três workers RHCOS, um Deployment api com 3 réplicas e um StatefulSet db com 1. Tempos padrão: Lease a cada 10 s, NotReady após 50 s e despejo após 300 s.',
  simPlay:'Tocar',simRestart:'Recomeçar',simBack1:'Voltar 1 s',simFwd1:'Avançar 1 s',simNext:'Próximo evento',simSpeed:'Velocidade',
  simReal:'{t} simulados · {r} reais a {x}×',simDown:'Derrubar {n}',simUp:'Religar {n}',
  simCfg:'Ajustar tempos',simStart:'Tempo de boot do app',simCfgNote:'Mudar um tempo recomeça a simulação.',
  simFeed:'Linha do tempo',simEmpty:'Derrube um node para começar.',simBackLesson:'Voltar para a lição',
  simClock:'Relógio',simNodes:'Nodes Ready',simEps:'EndpointSlice',simTerm:'Terminating',
  simGoals:'Derrubar e religar workers|Ver tempo até NotReady e despejo|Ver requisições falhando antes do NotReady|Ver novo pod nascer em outro worker|Ver StatefulSet esperar o pod antigo sumir|Voltar no tempo e testar outro caminho',
  simF_down:'{n} desligou. O cluster ainda não sabe: os pods dele continuam no EndpointSlice.',
  simF_up:'{n} voltou e o kubelet renovou o Lease.',
  simF_notready:'{n} ficou mais de {g} s sem Lease: NotReady e taint unreachable:NoExecute.',
  simF_ready:'{n} está Ready de novo e o taint saiu.',
  simF_evict:'{p} passou dos {s} s de tolerância: despejado (Terminating).',
  simF_create:'O ReplicaSet criou {p} para manter 3 réplicas.',
  simF_createSts:'O pod antigo sumiu e o StatefulSet recriou {p}.',
  simF_sched:'O scheduler colocou {p} no {n}.',
  simF_running:'{p} ficou pronto e entrou no EndpointSlice.',
  simF_gone:'O kubelet do {n} confirmou e {p} foi removido.',
  simF_stuck:'O StatefulSet não recria {p} enquanto o antigo existir.',
  qzT:'Simulados',qzLede:'Treine para as certificações Red Hat OpenShift com questões estilo prova, explicação detalhada e referência oficial.',
  qzEx280:'EX280 · Red Hat Certified OpenShift Administrator: gerenciamento de cluster, OAuth, RBAC, SCC, Routes, storage e troubleshooting.',
  qzEx288:'EX288 · Red Hat Certified OpenShift Application Developer: S2I, BuildConfigs, ImageStreams, deployments, probes, ConfigMaps e Routes.',
  qzEx380:'EX380 · Red Hat Certified Specialist in OpenShift Automation & Integration: GitOps (ArgoCD), Tekton, OLM, MachineConfig e observabilidade.',
  qzReal:'Prova prática real',qzOurs:'Este simulado',qzFmt:'{n} questões · {m} min · {p}% para passar',
  qzStart:'Começar',qzResume:'Continuar tentativa',qzBest:'Seu melhor resultado: {s}%',
  qzSrcCur:'Página oficial Red Hat',qzSrcFmt:'Formato EX280 / EX288',
  qzNote:'As provas oficiais EX280/EX288 são 100% práticas (hands-on). Este simulado fixa conceitos, comandos oc e decisões arquiteturais.',
  qzQ:'Questão {i} de {n}',qzTime:'Tempo restante',qzMark:'Marcar para revisar',qzPrev:'Anterior',qzNext:'Próxima',qzFinish:'Finalizar',qzKeep:'Continuar',
  qzConfirm:'Finalizar agora? Faltam {u} questão(ões) sem resposta.',qzGrid:'Mapa das questões',
  qzKeys:'Teclado: 1 a 4 (ou A a D) escolhem; ← → mudam de questão.',
  qzScore:'Você acertou {c} de {n} ({p}%)',qzUsed:'tempo usado: {t}',
  qzPass:'Aprovado no simulado (70% ou mais).',qzFail:'Abaixo de 70%. Revise os domínios com menos acertos.',
  qzByDom:'Acertos por domínio',qzDomW:'peso {w}%',qzReview:'Revisar respostas',qzRetry:'Refazer',qzBack:'Voltar aos simulados',
  qzYour:'Sua resposta',qzRight:'Resposta certa',qzBlank:'sem resposta',qzDoc:'Documentação Red Hat'
},
kinds:{contexto:'Contexto',problema:'Problema',solucao:'Solução',conceito:'Conceito',tradeoff:'Trade-off',resumo:'Resumo'},
lv:{beg:'Iniciante',int:'Intermediário',adv:'Avançado'},
mods:['Básico de Infraestrutura','Fundamentos OpenShift','Workloads & Builds','Rede & Exposição','Segurança, Identidade & SCC','Storage, Escala & Plataforma','Operação & Troubleshooting'],
les:{
linuxbasics:{
  t:'Linux Básico para Infraestrutura',
  lede:'Guia completo para iniciantes: Kernel Linux, processos e sinais, arquivos e permissões (chmod/chown), cgroups, namespaces, IP/CIDR, portas e DNS.',
  ml:['Camada','Recurso','Isolamento','No OCP'],
  goals:[['Entender o papel do Kernel Linux, syscalls e hardware',1],['Dominar processos, PIDs, systemd e sinais SIGTERM/SIGKILL',2],['Entender arquivos, UID/GID, chmod (755, 644, g=u) e chown',3],['Compreender IP, CIDR, Portas TCP, localhost vs 0.0.0.0 e DNS',4],['Entender cgroups (limits/OOMKilled) e namespaces',5]],
  exam:{t:['Na EX280 e EX288, erros como Permission Denied ou CrashLoopBackOff quase sempre vêm de chmod/chown incorretos, portas < 1024 ou limites de cgroups (OOMKilled).'],c:['id','ls -la','chmod -R g=u /app/data','ps aux','ss -tulpn','curl -v http://api:8080']},
  steps:[
    {n:'Kernel Linux',h:'O Kernel é o gerente absoluto do hardware',p:['Um servidor é um computador sem monitor composto por CPU, memória RAM, disco (SSD/NVMe) e placa de rede (NIC). Nenhum programa conversa direto com essas peças físicas: quem controla tudo é o Kernel Linux.','Quando uma aplicação precisa ler um arquivo ou abrir uma conexão de rede, ela faz uma chamada de sistema (syscall) para o Kernel. O Kernel decide qual processo usa a CPU por quantos milissegundos e impede que um programa leia a memória de outro.','No OpenShift, todos os nós rodam Red Hat Enterprise Linux CoreOS (RHCOS) — um Linux imutável e otimizado especificamente para rodar containers com segurança (SELinux ativo em modo Enforcing).'],key:'Todo container Linux ainda usa o Kernel do servidor hospedeiro. Entender o Kernel desmistifica 80% da infraestrutura moderna.',m:['Hardware','CPU + RAM','Kernel','RHCOS']},
    {n:'Processos & systemd',h:'Processos, PIDs, systemd e sinais (SIGTERM vs SIGKILL)',p:['Cada programa aberto no Linux vira um processo identificado por um número único chamado PID. O primeiro processo que nasce quando o servidor liga é o PID 1 (o systemd), responsável por iniciar e vigiar todos os serviços (daemons) em segundo plano — como sshd, kubelet e crio.','Para encerrar um processo de forma limpa, o Linux envia o sinal SIGTERM (15), pedindo que o app feche conexões e salve dados. Se ele não responder em 30 segundos, o sistema envia SIGKILL (9), que mata o processo na hora.','No Kubernetes e OpenShift, é exatamente isso que acontece quando um Pod é deletado ou atualizado: o kubelet envia SIGTERM e aguarda terminationGracePeriodSeconds (padrão 30s) antes do SIGKILL.'],cmd:'ps aux',good:'Use `systemctl status kubelet` e `journalctl -u kubelet` (via `oc debug node/`) para investigar serviços no nó.',m:['SO','PID 1..N','SIGTERM/9','systemd']},
    {n:'Arquivos & chmod',h:'Arquivos, UID/GID, chmod e permissões (rwx)',p:['No Linux, tudo segue a árvore de diretórios a partir da raiz `/`: `/etc` (configurações), `/var/log` (logs), `/tmp` (temporários) e `/home` (usuários). Cada arquivo tem um Dono (UID) e um Grupo (GID).','As permissões são divididas em 3 grupos (Dono, Grupo, Outros) com 3 bits cada: Leitura (`r` = 4), Escrita (`w` = 2) e Execução (`x` = 1). Exemplos clássicos: `chmod 755 script.sh` (dono rwx, grupo/outros r-x) e `chmod 644 config.yaml` (dono rw-, resto r--).','O usuário `root` tem UID 0 e ignora bloqueios de permissão. Por segurança, o OpenShift bloqueia UID 0 por padrão e roda containers com um UID aleatório alto (ex.: 1000620000) e GID 0 (grupo root). Por isso, em Dockerfiles para OpenShift, usamos `chgrp -R 0 /pasta && chmod -R g=u /pasta` para o grupo 0 herdar as permissões do dono!'],code:{t:'Containerfile · Permissão compatível com OpenShift',b:'RUN mkdir -p /app/data \\\n && chgrp -R 0 /app/data \\\n && chmod -R g=u /app/data\n# Resultado no pod (UID aleatório + GID 0):\n# drwxrwxr-x 1 1000620000 root 4096 /app/data'},cmd:'id',warn:'Se uma pasta no container tiver apenas `chmod 700` para root, o app falha no OpenShift com "Permission Denied".',m:['Arquivos','UID / GID','chmod 755/g=u','SCC']},
    {n:'IP, CIDR, Portas & DNS',h:'Como serviços se comunicam: IP, CIDR, Portas e DNS',p:['Cada máquina ou Pod recebe um endereço IP. Uma faixa de rede é escrita em notação CIDR, como `10.128.0.0/14` (onde `/14` define quantos bits identificam a rede e o resto os hosts).','Dentro de um mesmo IP, milhares de programas convivem usando Portas TCP/UDP (0 a 65535). Portas `0–1023` (como 80 HTTP e 443 HTTPS) exigem privilégio root no Linux; por isso containers no OpenShift escutam em portas altas (`8080`, `8443`). Atenção: apps que escutam em `127.0.0.1` (localhost) só aceitam conexões de dentro do mesmo Pod; para aceitar tráfego externo/Service, devem escutar em `0.0.0.0`.','O DNS traduz nomes legíveis (`api.loja-dev.svc.cluster.local`) para o IP real do Service. No terminal Linux você testa conectividade com `curl -v`, `ss -tulpn` e `nslookup`.'],code:{t:'ss -tulpn & /etc/resolv.conf dentro do Pod',b:'$ ss -tulpn\ntcp LISTEN 0 128 0.0.0.0:8080 0.0.0.0:* users:(("api",pid=108))\n\n$ cat /etc/resolv.conf\nsearch loja-dev.svc.cluster.local svc.cluster.local cluster.local\nnameserver 172.30.0.10'},cmd:'curl http://api:8080',m:['Rede','CIDR + Porta','0.0.0.0:8080','Service']},
    {n:'cgroups & namespaces',h:'cgroups e namespaces: a base secreta dos containers',p:['Dois recursos do Kernel Linux tornam os containers possíveis sem precisar de uma VM:\n1) Namespaces (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`): criam "óculos" isolados para o processo — ele acha que tem sua própria placa de rede, seu próprio `/`, e que é o único processo rodando (PID 1).','2) cgroups (Control Groups): funcionam como o "limitador de consumo" do Kernel. Quando você define `resources.limits.memory: 512Mi` no YAML do OpenShift, o kubelet configura o cgroup daquele container; se ele tentar usar 513Mi, o Kernel dispara `OOMKilled` (exit code 137).'],code:{t:'YAML · requests vs limits (cgroups v2)',b:'resources:\n  requests:\n    cpu: "100m"      # garantido pelo Scheduler\n    memory: "128Mi"\n  limits:\n    cpu: "500m"      # throttling se passar (não mata)\n    memory: "512Mi"  # passou = OOMKilled (Exit 137)'},key:'CPU é "compressível" (o cgroup faz throttling/desacelera); Memória é "incompressível" (passou do limite = OOMKilled).',m:['Kernel','namespaces','cgroups','OOMKilled']},
    {n:'Resumo',h:'Mapa completo: Linux → OpenShift',p:['Cada erro ou comportamento avançado do OpenShift tem uma explicação direta no Linux abaixo dele.'],tbl:{h:['Conceito Linux','Comando / Exemplo','Onde reaparece no OpenShift'],r:[['Kernel + SELinux','uname -r / getenforce','Segurança dos nós RHCOS'],['PID 1 / SIGTERM','ps aux / kill -15','Shutdown gracioso de Pods (30s)'],['chmod / UID / GID','chmod -R g=u / chgrp -R 0','SCC restricted-v2 (UID aleatório, GID 0)'],['IP / Porta / 0.0.0.0','ss -tulpn / curl -v','containerPort 8080 e Services'],['cgroups / namespaces','limits: cpu/memory','ResourceQuota, LimitRange e OOMKilled']]},m:['Base Linux','Completa','Pronto','+Próximo']}
  ]
},
netproxy:{
  t:'Redes, IPs, Proxies & Todos os Tipos de API',
  lede:'Nivelamento completo da camada de rede e comunicação: IPv4/IPv6, CIDR, NAT, DNS, Forward vs Reverse Proxy, anatomia HTTP e todos os tipos de API (REST, GraphQL, gRPC, WebSocket, SOAP e Eventos).',
  ml:['Camada','Protocolo','Função','No OCP'],
  goals:[['Dominar IPs públicos/privados, CIDR, NAT e resolução DNS',1],['Diferenciar Forward Proxy, Reverse Proxy e Load Balancer',2],['Entender a anatomia completa de uma requisição HTTP/HTTPS',3],['Comparar REST, GraphQL, gRPC, WebSocket, SOAP e Webhooks',4],['Conectar rede, proxy e APIs na arquitetura do OpenShift',5]],
  exam:{t:['No OpenShift, entender Proxy Reverso (HAProxy Router), cabeçalhos X-Forwarded-For, HTTP status 502/503 e APIs REST/WebSocket resolve metade dos problemas de rede.'],c:['ip addr','nslookup api.loja-dev.svc.cluster.local','curl -v http://api:8080','oc get --raw /api/v1/namespaces']},
  steps:[
    {n:'IP, CIDR, NAT & DNS',h:'Endereçamento na rede: IP, CIDR, NAT e DNS',p:['Todo computador, Pod ou roteador precisa de um endereço IP. No IPv4 são 4 octetos (`192.168.1.10`); no IPv6 são 128 bits (`2001:db8::1`).','Redes corporativas e clusters usam IPs privados (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) que não existem na internet pública. Para sair para a internet, o roteador faz NAT/SNAT (troca o IP privado pelo IP público da empresa).','A notação CIDR define o tamanho da rede: `/24` tem 256 endereços; `/14` (padrão dos Pods no OpenShift: `10.128.0.0/14`) comporta mais de 260 mil IPs. Já o DNS funciona como a agenda telefônica: traduz `api.loja.com` para o IP real antes de qualquer pacote viajar.'],cmd:'ip addr',key:'127.0.0.1 (localhost) fala apenas consigo mesmo; 0.0.0.0 escuta em todas as placas de rede; 10.128.x.x é rede interna de Pods.',m:['IPv4/IPv6','CIDR + NAT','DNS :53','OVN-K8s']},
    {n:'Proxies & LB',h:'Forward Proxy vs Reverse Proxy vs Load Balancer',p:['Proxy significa "procurador": um intermediário que fala em nome de alguém.\n• Forward Proxy (Proxy de saída): fica na frente dos CLIENTES. Em empresas, todo acesso à internet passa por ele (variáveis `HTTP_PROXY` / `HTTPS_PROXY`) para filtrar sites e auditar tráfego.\n• Reverse Proxy (Proxy reverso): fica na frente dos SERVIDORES. O usuário acha que fala direto com a API, mas quem atende primeiro é o Reverse Proxy (ex.: NGINX, HAProxy) para terminar TLS, fazer cache e esconder IPs internos.','Já o Load Balancer (Balanceador) distribui conexões entre várias réplicas: L4 (TCP/IP rápido, sem ler HTTP) ou L7 (lê URL, Host e Headers HTTP).'],code:{t:'OpenShift Proxy CR · Proxy Corporativo',b:'apiVersion: config.openshift.io/v1\nkind: Proxy\nmetadata: { name: cluster }\nspec:\n  httpProxy: http://proxy.empresa.local:3128\n  httpsProxy: http://proxy.empresa.local:3128\n  noProxy: .cluster.local,.svc,10.128.0.0/14,172.30.0.0/16'},key:'No OpenShift, o HAProxy Router é um Reverse Proxy L7: lê o Host (ex.: loja.apps.cluster.com), encerra o TLS Edge e roteia para o Pod certo.',m:['Intermediário','Forward × Reverse','L4 / L7','HAProxy Router']},
    {n:'Requisição HTTP',h:'Anatomia de uma requisição e resposta HTTP/HTTPS',p:['Toda chamada web segue um envelope padrão:\n1) Request (Pedido): Método (`GET` ler, `POST` criar, `PUT/PATCH` atualizar, `DELETE` apagar) + URL/Path (`/v1/orders?status=open`) + Headers (`Host`, `Authorization: Bearer <token>`, `Content-Type: application/json`, `X-Forwarded-For`) + Body opcional (JSON).','2) Response (Resposta): Status Code + Headers + Body.\n• `2xx` (200 OK, 201 Created): sucesso.\n• `3xx` (301/302): redirecionamento.\n• `4xx` (401 Sem login, 403 Sem permissão RBAC, 404 Não encontrado): erro do cliente.\n• `5xx` (502 Bad Gateway, 503 Service Unavailable — clássico quando não há Endpoints no OpenShift): erro no servidor/rede.'],code:{t:'HTTP/1.1 Request & Response Real',b:'POST /api/v1/orders HTTP/1.1\nHost: loja.apps.cluster.com\nAuthorization: Bearer eyJhbGciOiJSUzI1NiIs...\nContent-Type: application/json\n\n{"sku":"OCP-418","qty":2}\n\n--- Response ---\nHTTP/1.1 201 Created\n{"id":"ord-901","status":"created"}'},cmd:'curl -v http://api:8080',m:['HTTP/HTTPS','Método + Header','2xx/4xx/5xx','JSON']},
    {n:'Tipos de API',h:'Todos os principais tipos de API do mercado',p:['Não existe só API REST! Cada protocolo resolve um problema:\n• REST (HTTP + JSON/YAML): usa URLs de recursos e verbos HTTP (`GET /pods`). Simples, universal — é a API oficial do Kubernetes e OpenShift.\n• GraphQL: uma única rota (`/graphql`) onde o cliente pede exatamente os campos que quer no JSON (evita tráfego sobrando em apps mobile).\n• gRPC: usa HTTP/2 + Protobuf (binário ultrarrápido com contrato `.proto`). Usado entre microsserviços de alta performance, no `etcd` e no `CRI-O`.','• WebSocket (`ws://` / `wss://`): abre um túnel bidirecional permanente onde servidor e cliente enviam mensagens em tempo real (usado no `oc exec`, `oc rsh`, streaming de logs e chats).\n• SOAP: padrão antigo corporativo baseado em XML rígido e contrato WSDL.\n• Webhooks & Event-Driven: em vez de perguntar toda hora (polling), o sistema envia um `POST` (Webhook) ou publica evento em fila/broker (Kafka, MQTT) assim que algo acontece.'],code:{t:'REST vs GraphQL vs gRPC (.proto) vs WebSocket',b:'# REST:       GET /api/v1/namespaces/loja/pods\n# GraphQL:    POST /graphql { query: "{ pod(name:\\"api\\") { ip status } }" }\n# gRPC:       service PodSvc { rpc Watch(Req) returns (stream PodEvent); }\n# WebSocket:  GET /exec HTTP/1.1 -> Upgrade: websocket (101 Switching)'},m:['REST/GraphQL','gRPC/WS','SOAP/Eventos','Multi-protocolo']},
    {n:'Fluxo no OCP',h:'Da requisição do usuário até o API Server e Pods',p:['Quando um usuário acessa `https://loja.apps.cluster.com/api/pedidos`, o caminho completo passa por: DNS → Load Balancer externo → HAProxy Router (Reverse Proxy TLS) → OVN-Kubernetes → Service (`ClusterIP`) → Pod (`0.0.0.0:8080`).','Por outro lado, quando você digita `oc get pods` ou `oc exec`, o `oc` envia uma requisição REST (`GET`) ou WebSocket (`SPDY/WS`) autenticada com Bearer Token para o API Server na porta `6443`, que consulta o `etcd` via gRPC.'],cmd:'oc get --raw /api/v1/namespaces',m:['Ponta a ponta','Router + Service','API :6443','etcd gRPC']},
    {n:'Resumo',h:'Mapa completo: Rede, Proxies e APIs',p:['Com essa base de rede e protocolos, você entende exatamente o que acontece por baixo de cada Service, Route, Proxy corporativo e chamada ao API Server.'],tbl:{h:['Tipo / Camada','Protocolo / Padrão','Uso Principal','Exemplo no OpenShift'],r:[['REST API','HTTP/1.1 ou 2 + JSON','CRUD de recursos web','API Server (/api/v1, /apis)'],['gRPC','HTTP/2 + Protobuf','Baixa latência interna','etcd, CRI-O e Service Mesh'],['GraphQL','HTTP POST /graphql','Queries flexíveis no front','Apps BFF/Mobile no cluster'],['WebSocket','wss:// bidirecional','Tempo real / terminal','oc exec, oc logs -f, Web Console'],['SOAP / XML','HTTP + WSDL/XML','Sistemas legados/bancos','Integrações enterprise via Route'],['Reverse Proxy','HTTP/TLS L7','Terminar TLS e rotear','HAProxy Router (Ingress/Route)']]},m:['Rede + API','Nivelado','Completo','+Próximo']}
  ]
},
containers:{
  t:'O que é Container e Imagem?',
  lede:'Do problema "na minha máquina funciona" até imagens OCI, cgroups, namespaces, CRI-O e Registries.',
  ml:['Conceito','Tamanho','Boot','Onde fica'],
  goals:[['Entender por que containers foram criados',1],['Diferenciar Imagem (receita) de Container (execução)',2],['Saber como namespaces e cgroups isolam um container',3],['Comparar Container vs Máquina Virtual',4]],
  exam:{t:['No OpenShift 4, quem baixa imagens e roda containers nos workers é o CRI-O (não o Docker Daemon).'],c:['crictl ps']},
  examD:{t:['Na EX288 você constrói imagens com UBI + S2I/Dockerfile e envia para o Internal Registry.'],c:['oc get is']},
  steps:[
    {n:'O problema',h:'“Na minha máquina funciona!”',p:['Você escreve uma API em Python 3.11 no seu notebook. Quando envia só o código para o servidor de produção, lá está instalado o Python 3.8 e bibliotecas antigas. O sistema quebra.','Instalar dependências direto no servidor cria conflitos quando duas aplicações precisam de versões diferentes da mesma biblioteca.'],warn:'Dependências compartilhadas no mesmo servidor são a receita para quebras em produção.',m:['Código solto','—','—','!Quebra']},
    {n:'Imagem OCI',h:'Imagem: a receita congelada em camadas',p:['Uma imagem de container (padrão OCI) empacota tudo que a aplicação precisa em um único arquivo imutável em camadas: sistema base mínimo (ex.: Red Hat UBI) + linguagem/bibliotecas + seu código.','A imagem é somente leitura e estática — como uma receita congelada ou um instalador pronto.'],code:{t:'Containerfile · Red Hat UBI 9 + Non-Root (8080)',b:'FROM registry.access.redhat.com/ubi9/python-311:latest\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN chgrp -R 0 /app && chmod -R g=u /app\nUSER 1001\nEXPOSE 8080\nCMD ["gunicorn", "-b", "0.0.0.0:8080", "app:app"]'},key:'Você constrói a imagem uma vez e ela roda exatamente igual no notebook, em homologação e no OpenShift.',m:['Imagem','~50–200 MB','Estática','Registry']},
    {n:'Container',h:'Container: a imagem em execução no Linux',p:['Quando você inicia uma imagem, o Linux cria um processo isolado chamado Container. Três recursos do Kernel fazem a mágica:','1) Namespaces: dão ao app a ilusão de ter seu próprio disco, rede e lista de processos. 2) cgroups: limitam quanta CPU e RAM ele pode gastar. 3) SELinux: impede que ele acesse arquivos de outros containers.'],cmd:'crictl ps',m:['Container','~50 MB','< 1 segundo','Worker']},
    {n:'Container vs VM',h:'Container NÃO é Máquina Virtual',p:['Uma VM precisa subir um Kernel e um Sistema Operacional completos (leva dezenas de segundos e gasta gigabytes de RAM). Um container compartilha o Kernel do servidor Linux, isolando apenas a aplicação.'],tbl:{h:['Característica','Máquina Virtual (VM)','Container'],r:[['Sistema Operacional','Cada VM tem o seu completo','Compartilha o Kernel do host'],['Tamanho típico','Vários GBs','Dezenas de MBs'],['Tempo para ligar','30s a minutos','Milissegundos a 1s'],['Densidade por servidor','Dezenas','Centenas']]},m:['Comparação','MBs vs GBs','< 1s','+Eficiente']},
    {n:'Registry & CRI-O',h:'Registry: o supermercado de imagens',p:['Onde as imagens ficam guardadas para qualquer servidor baixar? Em um Registry (como Quay.io, Docker Hub, registry.redhat.io ou o Internal Registry do OpenShift).','Nos nós workers do OpenShift, o runtime CRI-O baixa a imagem do Registry e inicia o container.'],m:['Registry','OCI','< 1s','Quay / OCP']},
    {n:'Resumo',h:'Resumo: Imagem → Registry → Container',p:['Você empacota o app em uma Imagem, publica no Registry, e o CRI-O transforma essa imagem em um Container isolado em qualquer servidor.'],m:['Fluxo','Leve','Rápido','+Pronto']}
  ]
},
podsandworkers:{
  t:'O que é Pod, Worker e Nó?',
  lede:'Por que o Kubernetes não gerencia containers soltos, o que vive dentro de um Pod e qual o papel dos nós Workers.',
  ml:['Elemento','Analogia','IP próprio?','Durabilidade'],
  goals:[['Entender o que é um Nó (Node) e um Worker',1],['Entender por que existe o Pod ao redor do Container',2],['Diferenciar Pod simples de Pod multi-container',3],['Entender por que Pods são descartáveis',4]],
  exam:{t:['Na prova, comandos como oc get pods -o wide mostram em qual Worker cada Pod está rodando e qual é o IP dele.'],c:['oc get nodes','oc get pods -o wide']},
  steps:[
    {n:'Node / Worker',h:'Node e Worker: as máquinas onde tudo roda',p:['Um cluster é formado por vários computadores ligados em rede. Cada máquina do cluster se chama Node (Nó).','Os nós onde as aplicações dos usuários realmente rodam são os Workers. Eles fornecem CPU, memória RAM e disco para os containers.'],cmd:'oc get nodes',m:['Worker','Prédio','IP da máquina','Durável']},
    {n:'O que é Pod',h:'Pod: o apartamento do container',p:['O Kubernetes e o OpenShift não agendam containers soltos — eles sempre colocam o container dentro de uma casca chamada Pod (vagem).','O Pod é a menor unidade do Kubernetes: ele dá ao container um endereço IP próprio dentro do cluster, armazenamento montado e regras de segurança (SCC).'],cmd:'oc get pods -o wide',key:'Pense assim: Container = morador; Pod = apartamento com endereço IP próprio; Worker = o prédio.',m:['Pod','Apartamento','10.128.0.14','Efêmero']},
    {n:'1 ou + containers',h:'Quando um Pod tem mais de 1 container?',p:['Em 90% dos casos, 1 Pod = 1 Container. Mas às vezes um container ajudante precisa morar no mesmo apartamento (mesmo IP localhost e mesma pasta):','• initContainer: roda e termina antes do app principal (ex.: esperar o banco subir).\n• sidecar: roda junto o tempo todo (ex.: enviar logs para o Loki).'],m:['Multi-container','Colegas','localhost','Efêmero']},
    {n:'Pods são efêmeros',h:'Pods são descartáveis (nunca se apegue a um IP)',p:['Se um Pod trava ou o Worker reinicia, o Kubernetes NÃO conserta o Pod antigo: ele apaga e cria um Pod novo, com outro nome e outro IP.','Por isso nenhuma aplicação deve apontar para o IP de um Pod — sempre usamos um Service (que dá um nome e IP fixos).'],warn:'Dados salvos apenas dentro do container somem quando o Pod é recriado. Para persistência, use PVC.',m:['Descartável','Rebanho','Muda de IP','!Efêmero']},
    {n:'Resumo',h:'Resumo: Worker × Pod × Container',p:['O Worker é a máquina física/VM; o Pod é o envelope de rede e volumes gerenciado pelo cluster; o Container é o processo da sua aplicação rodando lá dentro.'],tbl:{h:['Peça','O que é','Analogia'],r:[['Worker (Node)','Máquina com CPU/RAM/RHCOS','O prédio'],['Pod','Menor unidade do K8s (IP + volumes)','O apartamento'],['Container','Processo isolado rodando a imagem','O morador']]},m:['3 níveis','Claro','Pronto','+Dominado']}
  ]
},
planes:{
  t:'Control Plane vs Data Plane',
  lede:'A arquitetura fundamental de qualquer cluster moderno: quem toma as decisões (Control Plane) vs quem executa e atende usuários (Data Plane).',
  ml:['Plano','Papel','Componentes','Se cair…'],
  goals:[['Separar Control Plane (cérebro) de Data Plane (músculos)',1],['Conhecer os 4 pilares do Control Plane',2],['Conhecer os componentes do Data Plane nos Workers',3],['Entender o impacto quando um dos planos falha',4]],
  exam:{t:['Na EX280, oc get co verifica os operadores do Control Plane e oc get nodes verifica os nós Master e Worker.'],c:['oc get co','oc get nodes']},
  steps:[
    {n:'Dois Planos',h:'Por que separar Gerência de Execução?',p:['Em um restaurante, o gerente recebe os pedidos e organiza a equipe; os cozinheiros preparam os pratos. Se o gerente misturar panelas na mesa de pedidos, vira caos.','Todo cluster Kubernetes/OpenShift se divide em dois planos: Control Plane (quem decide e vigia) e Data Plane (quem roda os apps e entrega o tráfego aos usuários).'],key:'Control Plane = cérebro / decisão. Data Plane = músculos / execução e tráfego.',m:['Arquitetura','Decisão × Ação','2 planos','Separados']},
    {n:'Control Plane',h:'Control Plane: os 4 componentes do cérebro',p:['Roda nos nós Master e nunca executa aplicações de usuários:','• API Server: a porta de entrada para todo comando oc/kubectl.\n• etcd: o banco chave-valor que guarda o estado oficial do cluster.\n• Scheduler: escolhe em qual Worker um Pod novo vai rodar.\n• Controller Manager: compara desejado × real e corrige diferenças.'],cmd:'oc get co',m:['Control Plane','Decide e vigia','API/etcd/Sched','Sem mudanças']},
    {n:'Data Plane',h:'Data Plane: onde os usuários e apps vivem',p:['É composto pelos nós Workers e pela camada de rede/entrada:','• kubelet: agente em cada Worker que garante os Pods de pé.\n• CRI-O: executa os containers.\n• OVN-Kubernetes: conecta os Pods entre os Workers.\n• HAProxy Router: recebe o tráfego HTTP/HTTPS dos usuários e envia aos Pods.'],cmd:'oc get pods',m:['Data Plane','Roda e atende','Workers + Router','App cai']},
    {n:'E se cair?',h:'Trade-off: o que acontece se o Control Plane cair?',p:['Se o API Server ou o Control Plane inteiro parar por alguns minutos, os Pods já rodando no Data Plane CONTINUAM atendendo os usuários normalmente!','O que para é a capacidade de mudar o cluster: você não consegue rodar oc apply, escalar ou recriar um Pod que morrer até o Control Plane voltar.'],warn:'Por isso em produção o Control Plane do OpenShift sempre roda em 3 nós Master (Alta Disponibilidade).',m:['!CP fora','App segue no ar','Data Plane OK','Sem escala']},
    {n:'Resumo',h:'Resumo: Control Plane × Data Plane',p:['Entender essa divisão explica por que comandos oc falam com o API Server, enquanto clientes finais falam com o Router e os Workers.'],tbl:{h:['Plano','Onde roda','Componentes principais','Função'],r:[['Control Plane','Nós Master','API Server, etcd, Scheduler, Controllers','Orquestrar e guardar estado'],['Data Plane','Nós Worker','kubelet, CRI-O, OVN-K8s, HAProxy Router','Rodar containers e servir tráfego']]},m:['2 planos','Completo','HA 3 Masters','+Claro']}
  ]
},
yamlapi:{
  t:'YAML, API e Estado Declarativo',
  lede:'Por que escrevemos arquivos YAML, o que é a API do OpenShift e como o modelo declarativo mantém tudo funcionando.',
  ml:['Formato','Modelo','Destino','Reconciliação'],
  goals:[['Entender o que é uma API no contexto do OpenShift',1],['Diferenciar modo Imperativo vs Declarativo',2],['Ler qualquer YAML sem medo (apiVersion, kind, metadata, spec)',3],['Ver o ciclo oc apply → API → etcd → Controllers',4]],
  exam:{t:['Na prova você combina os dois mundos: gera o YAML rápido com --dry-run=client -o yaml, ajusta os campos e aplica com oc apply -f.'],c:['oc whoami','oc create deploy api --image=nginx --dry-run=client -o yaml','oc apply -f deployment.yaml']},
  steps:[
    {n:'O que é API',h:'API: o garçom entre você e o cluster',p:['API (Application Programming Interface) é um contrato de comunicação. Quando você digita `oc get pods`, o CLI `oc` envia uma requisição HTTP HTTPS para o API Server e recebe os dados em JSON.','Tanto o Web Console quanto o CLI `oc` e os Operators falam com exatamente a mesma API.'],cmd:'oc whoami',m:['JSON / HTTP','Contrato','API Server','Automática']},
    {n:'Imperativo vs Declarativo',h:'Dar ordens (Imperativo) vs Descrever o fim (Declarativo)',p:['• Imperativo: você dá ordens passo a passo ("crie 1 container agora, depois ligue outro"). Se algo cair depois, ninguém lembra a ordem.\n• Declarativo: você entrega um arquivo dizendo o estado final desejado ("quero 3 réplicas da imagem api:1.0"). O cluster persegue esse estado para sempre.'],key:'Comandos rápidos como `oc new-app` ou `oc expose` são ótimos para agilidade, mas em produção tudo vira YAML declarativo no Git.',m:['YAML','Declarativo','Estado desejado','+Confiável']},
    {n:'Anatomia YAML',h:'Lendo qualquer YAML em 4 blocos',p:['YAML é apenas texto estruturado usando indentação com espaços (nunca Tab!). Todo manifesto Kubernetes/OpenShift tem 4 blocos principais:','1) apiVersion: qual grupo/versão da API (ex.: apps/v1).\n2) kind: qual objeto é (Deployment, Route, Service).\n3) metadata: nome, Project (namespace) e labels.\n4) spec: o que você quer que ele faça (réplicas, imagem, portas, probes, segurança).'],code:{t:'Deployment completo · Produção + SCC restricted-v2',b:'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\n  namespace: loja-dev\nspec:\n  replicas: 2\n  selector: { matchLabels: { app: api } }\n  template:\n    metadata: { labels: { app: api } }\n    spec:\n      containers:\n      - name: api\n        image: quay.io/org/api:1.0\n        ports: [{ containerPort: 8080 }]\n        securityContext:\n          allowPrivilegeEscalation: false\n          runAsNonRoot: true\n          capabilities: { drop: ["ALL"] }'},m:['YAML','4 blocos','Espaços (2)','Padrão']},
    {n:'oc apply',h:'Do seu arquivo YAML até os Pods rodando',p:['Ao rodar `oc apply -f deployment.yaml`, o `oc` envia o YAML para o API Server, que valida permissões (RBAC/SCC), grava o desejo no `etcd` e os Controllers criam os Pods nos Workers.'],cmd:'oc apply -f deployment.yaml',m:['YAML','oc apply','API + etcd','+Reconciliado']},
    {n:'Resumo',h:'Resumo: YAML + API + Reconciliação',p:['YAML é a linguagem do estado desejado; a API é a porta de entrada única; e os Controllers garantem que a realidade nunca fuja do seu YAML.'],tbl:{h:['Bloco do YAML','Para que serve','Exemplo'],r:[['apiVersion','Grupo e versão na API','apps/v1 ou route.openshift.io/v1'],['kind','Tipo do objeto','Deployment, Service, Route'],['metadata','Identificação e etiquetas','name: api, namespace: loja-dev'],['spec','Configuração desejada','replicas: 3, image: quay.io/org/api:1.0']]},m:['YAML','API','Declarativo','+Pronto']}
  ]
},
intro:{
  t:'Por que OpenShift?',
  lede:'Do Kubernetes puro até uma plataforma completa pronta para empresas: o que o OpenShift acrescenta.',
  ml:['Usuários','Nodes','Plataforma','Quem opera'],
  goals:[['Entender a relação entre Kubernetes e OpenShift',1],['Ver os problemas de operar K8s puro em produção',2],['Conhecer os pilares extras do OpenShift (RHCOS, CRI-O, Router, OLM)',3],['Ver o fluxo de oc new-app até a Route',4]],
  exam:{t:['A EX280 cobra domínio do CLI oc e dos recursos exclusivos do OpenShift sobre o Kubernetes.'],c:['oc version','oc get clusterversion']},
  examD:{t:['Na EX288 você usa oc new-app, BuildConfigs, ImageStreams e Routes para publicar apps rapidamente.'],c:['oc new-app','oc status']},
  steps:[
    {n:'Um servidor',h:'Tudo começa com uma aplicação em um servidor',p:['No começo você coloca a loja em um servidor Linux. Cada acesso do usuário gera uma requisição HTTP.','Se esse servidor falha ou recebe picos de tráfego, a aplicação cai.'],m:['100','1','Manual','Você']},
    {n:'Escala e caos',h:'Vários servidores, mas quem orquestra?',p:['Você espalha containers em vários nós. Mas quando o worker-1 cai, alguém precisa decidir onde recriar os containers e como atualizar sem downtime.','Kubernetes resolve a orquestração básica, mas ainda deixa de fora registry integrado, ingress pronto, autenticação corporativa e atualizações do sistema operacional dos nós.'],warn:'Subir Kubernetes puro exige integrar dezenas de ferramentas externas por conta própria.',m:['12 mil','!2/3','K8s puro','Scripts']},
    {n:'OpenShift',h:'OpenShift = Kubernetes + Plataforma Enterprise',p:['O Red Hat OpenShift Container Platform (OCP) usa o Kubernetes certificado como núcleo e empacota tudo que falta para produção: Red Hat Enterprise Linux CoreOS (RHCOS), CRI-O, OVN-Kubernetes, OAuth integrado, HAProxy Router, Registry interno e OLM (Operators).','Tudo é gerenciado de forma declarativa e atualizado em conjunto via ClusterOperators.'],key:'Você não instala apenas um orquestrador; você opera uma plataforma inteira gerenciada por Operators.',m:['12 mil','3','OCP 4.x','+Operators']},
    {n:'Do Git à URL',h:'oc new-app: do código à URL em minutos',p:['Com um único comando oc new-app, o OpenShift cria BuildConfig (para compilar a imagem), ImageStream, Deployment, Service e você expõe via Route.'],cmd:'oc new-app https://github.com/org/loja',m:['12 mil','3','S2I + Route','+oc CLI']},
    {n:'Resumo',h:'Resumo: a visão completa',p:['Os usuários entram pelo Router (Route), o tráfego vai para os Pods nos workers RHCOS, e o Control Plane + Operators mantêm o cluster saudável e seguro por padrão.'],m:['12 mil','3','Full Stack','+OpenShift']}
  ]
},
layers:{
  t:'Camadas: Linux → Containers → Kubernetes → OpenShift',
  lede:'Entenda o que cada camada da pilha resolve, do kernel Linux até os recursos enterprise do OpenShift.',
  ml:['Camada','Isolamento','Unidade','No OCP'],
  goals:[['Entender cgroups, namespaces e SELinux no Linux',1],['Ver como o CRI-O executa imagens OCI',2],['Separar o núcleo Kubernetes da plataforma OpenShift',4]],
  exam:{t:['Na EX280, saber que o RHCOS usa CRI-O e SELinux ajuda a diagnosticar permissões e logs com oc debug node/.'],c:['crictl ps','oc get co']},
  steps:[
    {n:'Linux / RHCOS',h:'Camada 1: Kernel Linux (cgroups, namespaces, SELinux)',p:['Todo container ainda é um processo Linux. Namespaces isolam o que o processo vê (PID, rede, filesystem), cgroups limitam CPU/memória e SELinux protege o host contra escapes.','No OpenShift, os nós rodam RHCOS (Red Hat Enterprise Linux CoreOS), um sistema operacional imutável gerenciado pelo cluster.'],m:['Linux','Namespaces','Processo','RHCOS']},
    {n:'CRI-O',h:'Camada 2: Container Runtime (CRI-O) & Imagens OCI',p:['O CRI-O baixa imagens no padrão OCI (Open Container Initiative) e cria containers leves diretamente via interface CRI do Kubernetes, sem precisar do daemon Docker.'],cmd:'crictl ps',m:['Runtime','OCI','Container','CRI-O']},
    {n:'Kubernetes Core',h:'Camada 3: Orquestração Kubernetes',p:['Sobre o runtime entra o Kubernetes: kubelet, kube-apiserver, etcd, scheduler e controllers. Aqui nascem Pods, ReplicaSets, Deployments, Services e PVCs.'],cmd:'oc get deploy,svc',m:['Kubernetes','Pod / NS','Pod / Deploy','K8s v1.31']},
    {n:'Plataforma OCP',h:'Camada 4: Camada Enterprise OpenShift',p:['O OpenShift adiciona o que falta para produção: HAProxy Router (Routes), OVN-Kubernetes, OAuth integrado, SCC (segurança por padrão), S2I/BuildConfigs, Internal Registry, OLM (Operators) e MachineConfigOperator.'],cmd:'oc get co,route,scc',m:['OpenShift','Project / SCC','Route / OLM','OCP 4.18']},
    {n:'Resumo',h:'Resumo das 4 camadas',p:['Cada camada abstrai a anterior para dar velocidade ao desenvolvedor e controle ao administrador.'],tbl:{h:['Camada','O que entrega','Exemplo no OCP'],r:[['Linux / RHCOS','cgroups, namespaces, SELinux','MachineConfigPool'],['CRI-O','Execução de imagens OCI','crictl / Podman'],['Kubernetes','Pods, Deployments, Services, PVC','kube-apiserver / etcd'],['OpenShift','Routes, SCC, OAuth, S2I, OLM','oc CLI / Web Console']]},m:['4 camadas','End-to-End','Plataforma','+Completo']}
  ]
},
abstractions:{
  t:'Kubernetes vs OpenShift: Abstrações na Prática',
  lede:'De Namespace a Project, de Ingress a Route, de PSS a SCC: o que muda na prática e por que o OpenShift estende o Kubernetes.',
  ml:['Kubernetes','OpenShift','Diferença','Comando'],
  goals:[['Comparar Namespace vs Project e Ingress vs Route',1],['Entender Pod Security Standards vs SCC',3],['Ver como S2I e ImageStreams simplificam builds',4]],
  exam:{t:['A EX280 cobra exatamente as abstrações do OpenShift: Project, Route (Edge/Passthrough/Re-encrypt), OAuth e SCC.'],c:['oc new-project loja','oc expose svc/web','oc get scc']},
  examD:{t:['Na EX288, ImageStreams e BuildConfigs S2I automatizam o ciclo de build e rollout.'],c:['oc new-app https://github.com/org/api']},
  steps:[
    {n:'Namespace → Project',h:'Namespace (K8s) vs Project (OpenShift)',p:['No Kubernetes, Namespace é apenas um agrupador lógico. No OpenShift, um Project é um Namespace com governança: anotações de dono, range automático de UIDs da SCC e template padrão (ProjectRequest).'],cmd:'oc new-project loja',m:['Namespace','Project','UID Range + RBAC','oc new-project']},
    {n:'Ingress → Route',h:'Ingress (K8s) vs Route (OpenShift)',p:['Enquanto o Ingress do K8s exige instalar e configurar um Ingress Controller à parte, o OpenShift já traz o HAProxy Router integrado com o recurso Route (HTTP, Edge, Passthrough, Re-encrypt e Canary weights).'],cmd:'oc expose svc/web',m:['Ingress','Route','HAProxy + Canary','oc expose']},
    {n:'PSS → SCC',h:'Pod Security Standards vs SCC',p:['O OpenShift introduziu Security Context Constraints (SCC) antes mesmo dos Pod Security Standards do K8s. Por padrão (restricted-v2), containers rodam com UID aleatório e sem root.'],cmd:'oc get scc',m:['PSS','SCC','restricted-v2','oc get scc']},
    {n:'Docker → S2I',h:'Build externo vs BuildConfig S2I + ImageStream',p:['No K8s puro você constrói imagens fora do cluster. No OpenShift, BuildConfigs (S2I ou Docker) constroem dentro do cluster e atualizam ImageStreams que disparam novos deploys automaticamente.'],cmd:'oc new-app https://github.com/org/api',m:['CI externo','S2I + IS','Trigger auto','oc new-app']},
    {n:'Resumo',h:'Tabela de equivalência K8s × OpenShift',p:['Todo objeto padrão do Kubernetes funciona no OpenShift (kubectl e oc são compatíveis), mas as abstrações do OpenShift aceleram operação e segurança.'],tbl:{h:['Conceito','Kubernetes','OpenShift'],r:[['Isolamento','Namespace','Project (+ quotas/UIDs)'],['Exposição HTTP/S','Ingress / Gateway','Route (Edge/Pass/Re-enc)'],['Segurança Pod','Pod Security Standards','SCC (restricted-v2 / anyuid)'],['Build de Imagem','Externo','BuildConfig (S2I) + ImageStream'],['Upgrade de Nó','Manual / kubeadm','MachineConfigOperator (RHCOS)']]},m:['K8s 100%','+OCP','Equivalência','+Pronto']}
  ]
},
api:{
  t:'API OpenShift, GVK & Pipeline de Admissão',
  lede:'Como a API do OpenShift organiza recursos em Group/Version/Kind, como consultar com oc explain e o caminho até o etcd.',
  ml:['Grupo API','Validação','Armazenamento','Ferramenta'],
  goals:[['Entender Group, Version e Kind (GVK)',1],['Usar oc api-resources e oc explain na prova',2],['Conhecer o pipeline AuthN → RBAC → Mutating → Validating/SCC',3],['Identificar APIs depreciadas (ex.: DeploymentConfig)',4]],
  exam:{t:['oc api-resources e oc explain economizam muito tempo na EX280 e EX288 para descobrir apiVersion e campos YAML sem sair do terminal.'],c:['oc api-resources','oc explain route.spec.tls']},
  steps:[
    {n:'GVK',h:'Group, Version e Kind (GVK) e caminhos REST',p:['Todo objeto na API tem `apiVersion` (Group/Version) e `kind`. Recursos nativos antigos do Kubernetes (`Pod`, `Service`, `Secret`) ficam no grupo core (`/api/v1`); recursos de workloads ficam em `/apis/apps/v1`; e recursos exclusivos do OpenShift ficam em grupos como `/apis/route.openshift.io/v1` e `/apis/config.openshift.io/v1`.','Você pode inclusive consultar a API bruta direto pelo terminal usando `oc get --raw /apis/route.openshift.io/v1` para ver o JSON exato que o API Server retorna.'],cmd:'oc api-resources',m:['apps / ocp','REST / JSON','GVK','oc api-resources']},
    {n:'oc explain',h:'oc explain: a documentação dentro do terminal',p:['Esqueceu o nome exato do campo de TLS na Route ou de probes no Pod? oc explain route.spec.tls consulta o schema OpenAPI direto do API Server.'],cmd:'oc explain route.spec.tls',key:'Use --recursive para ver toda a árvore de campos de um recurso.',m:['OpenAPI','Schema','Documentado','oc explain']},
    {n:'Admissão',h:'Pipeline de Admissão até o etcd',p:['Antes de gravar um objeto no etcd, o API Server passa a requisição por: 1) Autenticação (OAuth), 2) Autorização (RBAC), 3) Mutating Webhooks (injetam UIDs/defaults), 4) Validating Webhooks + SCC.'],m:['API Server','4 portões','etcd','+Validado']},
    {n:'Depreciações',h:'Depreciações de API: DeploymentConfig → Deployment',p:['No OpenShift 4, o antigo DeploymentConfig (apps.openshift.io/v1) foi depreciado em favor do apps/v1 Deployment padrão do Kubernetes.'],warn:'Em provas atuais (OCP 4.14+), prefira sempre kind: Deployment (apps/v1) ao criar novas aplicações.',m:['!Depreciado','apps/v1','—','+Moderno']},
    {n:'Resumo',h:'Resumo dos principais Grupos de API',p:['Conhecer os grupos principais facilita ler qualquer manifesto YAML ou erro de admissão.'],tbl:{h:['Grupo (apiVersion)','Recursos comuns','Onde aparece'],r:[['v1 (core)','Pod, Service, Secret, ConfigMap, PVC','Todo cluster'],['apps/v1','Deployment, StatefulSet, DaemonSet','Workloads'],['route.openshift.io/v1','Route','Exposição HTTP/TLS'],['config.openshift.io/v1','OAuth, Project, Ingress, ClusterVersion','Config global (EX280)'],['operators.coreos.com/v1alpha1','Subscription, CSV','OLM (EX380)']]},m:['5 grupos','Validado','etcd','+Dominado']}
  ]
},
cluster:{
  t:'Arquitetura do Cluster OpenShift',
  lede:'Control plane, workers RHCOS, ClusterOperators (co) e MachineConfigPools (mcp): como o OCP se mantém íntegro.',
  ml:['Nodes','ClusterOperators','Foco','Estado'],
  goals:[['Identificar Control Plane e Workers RHCOS',1],['Inspecionar a saúde com oc get co',2],['Entender MachineConfigPools (oc get mcp)',3],['Conhecer CRI-O e componentes do nó',4]],
  exam:{t:['Sempre rode oc get co e oc get mcp após alterar configurações globais (OAuth, Ingress, MachineConfig).','Se algum ClusterOperator estiver Degraded=True, investigue os logs do namespace correspondente.'],c:['oc get co','oc get mcp','oc get nodes']},
  examS:{t:['Na EX380, automação de nós passa diretamente por MachineConfig e MachineConfigPool.'],c:['oc describe mcp worker']},
  steps:[
    {n:'Nodes',h:'Control Plane e Workers RHCOS',p:['Um cluster OpenShift possui nós control plane (masters) e nós worker rodando Red Hat Enterprise Linux CoreOS (RHCOS), um sistema imutável gerenciado pelo próprio cluster.','O CLI oc conversa sempre com o kube-apiserver.'],cmd:'oc get nodes',m:['3+3','—','Nodes','+Ready']},
    {n:'ClusterOperators',h:'oc get co: a saúde da plataforma',p:['Cada subsistema do OpenShift (authentication, ingress, dns, network, storage) é gerenciado por um ClusterOperator.','O comando oc get co mostra três colunas vitais: AVAILABLE, PROGRESSING e DEGRADED.'],cmd:'oc get co',key:'Na prova EX280, AVAILABLE=True, PROGRESSING=False e DEGRADED=False significa que o componente está 100% saudável.',m:['3+3','30+','co','+Available']},
    {n:'MachineConfigPool',h:'MachineConfigPool: o SO gerenciado via API',p:['Você nunca faz SSH para editar /etc/sysctl.conf ou chrony.conf nos nós. Você cria um objeto MachineConfig na API.','O MachineConfigPool (master ou worker) agrupa esses configs e faz o rolling reboot dos nós um por um.'],cmd:'oc get mcp',m:['3+3','—','MCP','+Updated']},
    {n:'CRI-O',h:'CRI-O: o runtime leve feito para Kubernetes',p:['Diferente do Docker engine tradicional, o OpenShift usa o CRI-O como container runtime padrão, focado exclusivamente na interface CRI do Kubernetes e integrado ao SELinux.'],cmd:'oc get pods -n openshift-apiserver',m:['3+3','—','CRI-O','+Running']},
    {n:'Resumo',h:'Resumo da arquitetura',p:['O Control Plane orquestra Kubernetes + ClusterOperators; o MachineConfigOperator cuida do RHCOS nos nós; e o CRI-O executa os containers dentro dos Pods.'],m:['3+3','30+','Cluster','+Saudável']}
  ]
},
projects:{
  t:'Projects, Namespaces & oc new-app',
  lede:'Como o OpenShift isola equipes e aplicações com Projects e acelera deploys com oc new-app.',
  ml:['Project','Contexto','Recursos','Acesso'],
  goals:[['Diferenciar Project (OCP) de Namespace (K8s)',1],['Alternar contextos com oc project',2],['Inspecionar a topologia com oc status',3]],
  exam:{t:['oc new-project já atribui o papel admin ao criador e muda o contexto ativo.','Sempre confira em qual Project você está com oc project -q antes de criar recursos.'],c:['oc new-project loja-dev','oc project -q','oc status']},
  examD:{t:['Use oc new-app para gerar Deployment + Service rapidamente a partir de imagem ou Git.'],c:['oc new-app --name=api quay.io/org/api:1.0']},
  steps:[
    {n:'oc new-project',h:'Project = Namespace com governança',p:['No OpenShift, um Project é um Namespace do Kubernetes acrescido de anotações (displayName, description, intervalo de UIDs da SCC) e permissões automáticas para quem o criou.'],cmd:'oc new-project loja-dev',m:['loja-dev','ativo','—','admin']},
    {n:'Isolamento',h:'Contexto ativo e multi-tenancy',p:['Um usuário pode ter acesso de admin em loja-dev e nenhum acesso em loja-prod. O comando oc projects lista todos os projetos visíveis para você.'],cmd:'oc projects',m:['loja-dev','trocável','isolado','RBAC']},
    {n:'Project Template',h:'Template padrão com LimitRange e Quota',p:['Na EX280, você pode customizar o Project Template em openshift-config (project-request) para que todo novo oc new-project já nasça com LimitRange e ResourceQuota automáticos.'],cmd:'oc adm create-bootstrap-project-template -o yaml',key:'Referencie o template em project.config.openshift.io/cluster (spec.projectRequestTemplate.name).',m:['loja-dev','ativo','LimitRange','+Auto']},
    {n:'oc status',h:'oc status: raio-X do Project',p:['O comando oc status mostra em segundos os Deployments, Services, Routes, BuildConfigs e possíveis problemas no Project atual.'],cmd:'oc status',key:'Ótimo primeiro comando ao entrar em um Project desconhecido na prova.',m:['loja-dev','ativo','svc + route','+ok']},
    {n:'Resumo',h:'Resumo: organizando ambientes',p:['Use Projects separados para dev, qa e prod ou por equipe/domínio. Cada Project recebe seu próprio range de UIDs de segurança e cotas.'],m:['3 projects','ativo','isolado','+ok']}
  ]
},
builds:{
  t:'S2I, BuildConfigs & ImageStreams',
  lede:'Construindo imagens direto do código-fonte dentro do cluster com Source-to-Image (S2I) e ImageStreams.',
  ml:['Estratégia','Build','Registry','Trigger'],
  goals:[['Entender Source-to-Image (S2I)',1],['Acompanhar BuildConfigs e logs de build',2],['Usar ImageStreams para disparar deploys automáticos',3]],
  examD:{t:['EX288 cobra muito BuildConfig, S2I, ImageStreamTag e troubleshooting de builds com oc logs bc/<nome>.'],c:['oc new-app python:3.11~https://github.com/org/api','oc start-build api --follow','oc logs bc/api']},
  steps:[
    {n:'S2I',h:'Source-to-Image (S2I): sem Dockerfile',p:['Com S2I, você fornece um repositório Git e uma imagem builder (ex.: UBI Python, Node.js, OpenJDK). O OpenShift injeta o código e gera uma nova imagem pronta para rodar.'],cmd:'oc new-app python:3.11~https://github.com/org/api',m:['S2I','—','—','Git → Img']},
    {n:'Build Pod',h:'O BuildConfig executa um Pod temporário',p:['O BuildConfig dispara um Pod de build que compila o código e faz push automático da imagem resultante para o Internal Registry do OpenShift, atualizando o ImageStream.'],cmd:'oc logs bc/api -f',m:['S2I','Running','Internal Reg','Push']},
    {n:'Binary Build',h:'Build binário com --from-dir',p:['Quando o código está na sua máquina local (ou compilado pelo CI), você pode enviar o diretório ou JAR direto para o BuildConfig usando oc start-build api --from-dir=.'],cmd:'oc start-build api --from-dir=.',m:['Binary','Running','Internal Reg','+v2']},
    {n:'ImageStream',h:'ImageStream: abstração e gatilho',p:['Um ImageStream (is) aponta para tags da imagem. Quando a tag api:latest é atualizada pelo build, o ImageChangeTrigger dispara automaticamente um novo rollout do Deployment.'],cmd:'oc get is',key:'ImageStreams permitem apontar para imagens sem acoplar o Deployment a um hash fixo.',m:['S2I','Complete','api:latest','+Auto']},
    {n:'Falha no Build',h:'Quando o build falha',p:['Se houver erro de dependência ou sintaxe no código, o Build falha e a imagem antiga no ImageStream permanece intacta, sem derrubar a aplicação em produção.'],cmd:'oc start-build api --follow',warn:'Use oc logs bc/<nome> para ver a saída exata do script assemble do S2I.',m:['S2I','!Failed','antiga','Preservada']},
    {n:'Resumo',h:'Resumo do ciclo de Build',p:['Git → BuildConfig (S2I ou Docker) → Internal Registry → ImageStream → Deployment. Tudo nativo no OpenShift.'],m:['S2I / Docker','Complete','Ready','+Auto']}
  ]
},
pods:{
  t:'Pods, Deployments & Probes',
  lede:'A menor unidade do OpenShift, padrões multi-container e como probes garantem zero-downtime.',
  ml:['Pods','Probes','Restart','Estado'],
  goals:[['Entender o Pod e containers sidecar',1],['Configurar readinessProbe e livenessProbe',3],['Ver o Deployment recriar pods com falha',4]],
  exam:{t:['Na EX280 e EX288, sempre verifique oc describe pod <nome> quando um Pod não ficar Ready 1/1.'],c:['oc get pods -o wide','oc describe pod api']},
  examD:{t:['ReadinessProbe controla entrada nos Endpoints do Service; LivenessProbe reinicia containers travados.'],c:['oc set probe deploy/api --readiness --get-url=http://:8080/health']},
  steps:[
    {n:'O Pod',h:'Pod: envelope de rede e volumes',p:['Um Pod agrupa um ou mais containers que compartilham o mesmo IP (localhost) e os mesmos volumes montados.'],cmd:'oc run api --image=quay.io/org/api:1.0',m:['1','—','0','+Running']},
    {n:'Sidecar',h:'Padrão Sidecar no mesmo Pod',p:['Containers auxiliares (como coletores de log ou proxies) rodam lado a lado no mesmo Pod compartilhando um volume emptyDir.'],m:['1 (2 cont)','—','0','+Running']},
    {n:'Probes',h:'Readiness vs Liveness Probe',p:['Se a readinessProbe falhar, o Pod sai da lista de Endpoints do Service (não recebe tráfego). Se a livenessProbe falhar, o kubelet reinicia o container.'],cmd:'oc describe pod api',warn:'Sem readinessProbe, o Router envia requisições para o Pod antes da aplicação terminar de subir.',m:['3','!Falha','1','!NotReady']},
    {n:'Auto-cura',h:'Deployment mantém o estado desejado',p:['Se um Pod for deletado ou um nó cair, o ReplicaSet do Deployment cria imediatamente um substituto em outro worker saudável.'],cmd:'oc get pods -o wide',m:['3','OK','0','+3/3 Ready']},
    {n:'Resumo',h:'Resumo: Pods resilientes',p:['Nunca crie Pods soltos em produção. Use Deployments com readinessProbe e livenessProbe configuradas.'],m:['3','OK','0','+Resiliente']}
  ]
},
workloads:{
  t:'DaemonSet, StatefulSet, Jobs & CronJobs',
  lede:'Escolhendo o controlador certo para agentes por nó, bancos de dados e tarefas em lote.',
  ml:['Controlador','Identidade','Escopo','Uso típico'],
  goals:[['Usar DaemonSet para 1 Pod por nó',1],['Entender StatefulSet para bancos com identidade fixa',2],['Rodar tarefas pontuais e agendadas com Job e CronJob',3]],
  exam:{t:['DaemonSets são comuns em openshift-monitoring, openshift-ovn-kubernetes e logging.'],c:['oc get ds -A','oc get sts']},
  examD:{t:['oc create job e oc create cronjob --schedule geram rapidamente o manifesto base na EX288.'],c:['oc create job relatorio --image=ubi9 -- echo ok']},
  steps:[
    {n:'DaemonSet',h:'DaemonSet: um Pod em cada nó',p:['Garante que todos os nós (ou um subconjunto via nodeSelector) rodem exatamente uma cópia do Pod — ideal para coletores de log, métricas e rede.'],cmd:'oc get ds -A',m:['DaemonSet','Por nó','Cluster','Logs / CNI']},
    {n:'StatefulSet',h:'StatefulSet: identidade e disco fixos',p:['Cada réplica recebe nome ordinal previsível (db-0, db-1, db-2) e seu próprio PersistentVolumeClaim exclusivo que sobrevive a reinícios.'],cmd:'oc get sts',key:'Indispensável para bancos de dados e sistemas distribuídos com estado.',m:['StatefulSet','db-0..2','Ordenado','Bancos']},
    {n:'Job & CronJob',h:'Jobs e CronJobs: execução até completar',p:['Jobs rodam até retornar exit code 0 (Completed). CronJobs disparam Jobs em horários definidos no formato cron.'],cmd:'oc create job relatorio --image=ubi9 -- echo ok',m:['Job','Efêmero','Até fim','Batch']},
    {n:'Resumo',h:'Resumo dos Workloads',p:['Deployment para apps stateless; StatefulSet para estado; DaemonSet para agentes de nó; Job/CronJob para batch.'],m:['4 tipos','—','—','+Completo']}
  ]
},
rollout:{
  t:'Estratégias de Deploy & Rollout',
  lede:'Atualizações sem downtime, rollback imediato e tráfego Canary nativo via OpenShift Route.',
  ml:['Versão ativa','Estratégia','Tráfego','Rollback'],
  goals:[['Executar RollingUpdate com Deployment',1],['Fazer rollback rápido com oc rollout undo',3],['Dividir tráfego Canary com oc set route-backends',4]],
  examD:{t:['oc rollout status, oc rollout history e oc rollout undo são essenciais na EX288.','Canary sem Service Mesh: oc set route-backends divide porcentagem de tráfego entre Services na própria Route.'],c:['oc rollout undo deploy/loja','oc set route-backends loja svc-v1=80 svc-v2=20']},
  steps:[
    {n:'Estado inicial',h:'v1 rodando com 3 réplicas',p:['Todas as requisições passam pelo Service e chegam nos 3 Pods da versão v1.'],cmd:'oc get deploy loja',m:['v1','Estável','100% v1','Pronto']},
    {n:'RollingUpdate',h:'Atualização gradual para v2',p:['Ao trocar a imagem, o Deployment sobe Pods v2 aos poucos e só derruba os v1 depois que os novos passam na readinessProbe.'],cmd:'oc set image deploy/loja app=quay.io/org/loja:2.0',m:['v1 + v2','Rolling','Gradual','Seguro']},
    {n:'Rollback',h:'Deu erro? oc rollout undo',p:['Se a v2 falhar na probe ou apresentar erro em produção, oc rollout undo volta instantaneamente para a revisão anterior.'],cmd:'oc rollout undo deploy/loja',warn:'Sempre acompanhe com oc rollout status deploy/loja.',m:['v1','Rollback','100% v1','+Recuperado']},
    {n:'Canary Route',h:'Canary nativo com Route',p:['No OpenShift, o HAProxy Router permite apontar uma Route para dois Services com pesos diferentes (ex.: 80% v1, 20% v2).'],cmd:'oc set route-backends loja svc-v1=80 svc-v2=20',key:'Zero configuração extra de Service Mesh necessária para split simples HTTP/HTTPS.',m:['v1 + v2','Canary','80% / 20%','Route']},
    {n:'Resumo',h:'Resumo de Rollouts',p:['Combine readinessProbes + RollingUpdate para deploys seguros, e use Route weights quando quiser validar uma versão com uma fração dos usuários.'],m:['v2','Concluído','100% v2','+Sucesso']}
  ]
},
appexamples:{
  t:'Exemplos Reais de Aplicações no OpenShift',
  lede:'Como peças do OpenShift se juntam em uma aplicação 3 camadas (Web + API + Postgres) e em microsserviços com initContainer e sidecar.',
  ml:['Camada','Segurança','Escala','Estado'],
  goals:[['Conectar Frontend, API e Banco em uma arquitetura 3-tier',1],['Combinar S2I, ConfigMap, Secret e NetworkPolicy',2],['Aplicar HPA, Probes e padrão initContainer + sidecar',4]],
  examD:{t:['Na EX288, você frequentemente combina S2I/Deployment + ConfigMap/Secret + Probes + Route + HPA na mesma aplicação.'],c:['oc status','oc new-app python:3.11~https://github.com/org/api','oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70']},
  steps:[
    {n:'3-Tier',h:'Exemplo 1: Aplicação Web + API + PostgreSQL',p:['Usuários acessam a Route HTTPS (Edge), que encaminha para o Service do Frontend (React/NGINX), que chama a API (Python/Node) pelo DNS interno, que grava no PostgreSQL (StatefulSet com PVC).'],cmd:'oc status',m:['Web+API+DB','Route TLS','3 réplicas','+Online']},
    {n:'Build & Config',h:'S2I + ConfigMap + Secret sem hardcode',p:['A API é compilada via BuildConfig S2I, recebe URLs não sensíveis via ConfigMap e a senha do banco via Secret montado ou variável de ambiente.'],cmd:'oc new-app python:3.11~https://github.com/org/api',m:['API','Secret + CM','Auto','+Configurada']},
    {n:'Zero-Trust',h:'NetworkPolicy isolando o banco de dados',p:['Uma NetworkPolicy no banco (db-0) bloqueia todo acesso externo e libera apenas Pods com label app=api na porta 5432. O Frontend não fala direto com o banco.'],cmd:'oc apply -f allow-api-to-db.yaml',m:['DB Isolado','NetPol + SCC','—','+Protegido']},
    {n:'Escala',h:'HPA + Probes segurando picos de tráfego',p:['Com CPU em 84% durante um pico, o HPA cria novas réplicas da API automaticamente. A readinessProbe garante que tráfego só chegue quando a API estiver pronta.'],cmd:'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70',m:['API','readiness','2 → 6 pods','+Escalado']},
    {n:'Multi-container',h:'Exemplo 2: initContainer + Sidecar no mesmo Pod',p:['Antes da API subir, um initContainer aguarda o PostgreSQL responder na porta 5432. Ao lado da API, um container sidecar coleta logs de um volume compartilhado.'],m:['Pod API','restricted-v2','init + sidecar','+Resiliente']}
  ]
},
distapps:{
  t:'Aplicações Distribuídas, Dados & Telemetria',
  lede:'Além da certificação: arquiteturas reais com OpenShift distribuído (Hub + Edge), streaming de dados com Kafka, telemetria industrial (IIoT/MQTT) e workloads orientados a eventos.',
  ml:['Domínio','Topologia','Protocolo','Escala'],
  goals:[['Projetar OpenShift distribuído (Hub ACM + Single Node / MicroShift na borda)',1],['Entender streaming de dados em tempo real com AMQ Streams (Kafka)',2],['Estruturar telemetria industrial (OPC-UA / MQTT → Time-Series → Grafana)',3],['Aplicar arquiteturas orientadas a eventos e Serverless (Knative)',4]],
  steps:[
    {n:'Hub & Edge',h:'OpenShift Distribuído: Hub Central + Edge Computing',p:['Em varejo, telecom, bancos e indústria, nem tudo roda em um único datacenter. Um Cluster Hub central com Red Hat Advanced Cluster Management (ACM) e GitOps (ArgoCD) governa dezenas ou centenas de clusters remotos.','Na ponta (fábricas, lojas, plataformas offshore), rodam clusters compactos: Single Node OpenShift (SNO, 1 servidor completo) ou Red Hat Device Edge / MicroShift (ultraleve em ARM/x86). Mesmo se a internet cair, a unidade local continua operando de forma autônoma.'],cmd:'oc get managedclusters',key:'GitOps + ACM garantem que 500 fábricas recebam a mesma atualização de aplicação de forma declarativa e auditável.',m:['Hub + Edge','SNO / MicroShift','Autônomo','+Distribuído']},
    {n:'Dados & Kafka',h:'Streaming de Dados & Analytics em Escala',p:['Para processar milhões de eventos por segundo (transações financeiras, cliques, logs ou IoT), o padrão é usar Red Hat AMQ Streams (Apache Kafka gerenciado por Operator em StatefulSets com PVCs rápidos).','Produtores publicam mensagens em tópicos particionados; múltiplos Pods consumidores processam em paralelo (escalando automaticamente com KEDA conforme o tamanho da fila); e pipelines de dados ou modelos de IA (OpenShift AI / Spark) consomem esse fluxo para gerar alertas e previsões.'],code:{t:'Kafka CR (AMQ Streams) · StatefulSet + PVC',b:'apiVersion: kafka.strimzi.io/v1beta2\nkind: Kafka\nmetadata: { name: eventos-cluster, namespace: dados }\nspec:\n  kafka:\n    replicas: 3\n    storage: { type: persistent-claim, size: 100Gi, class: gp3-csi }'},cmd:'oc get kafka,sts',m:['AMQ Streams','Kafka + KEDA','StatefulSet','Alta Vazão']},
    {n:'Telemetria IIoT',h:'Telemetria Industrial (Chão de Fábrica → Cloud)',p:['Em uma planta industrial, sensores e CLPs (Controladores Lógicos Programáveis) falam protocolos como OPC-UA e Modbus. Um Pod coletor na borda (MicroShift/SNO) traduz esses sinais e publica via MQTT (protocolo leve pub/sub) para um Broker no cluster.','Os dados de temperatura, vibração e consumo são gravados em bancos de séries temporais (InfluxDB / TimescaleDB / Prometheus), alimentando dashboards em tempo real no Grafana e alertas de manutenção preditiva antes da máquina quebrar.'],code:{t:'Payload MQTT IIoT · Tópico factory/sp/line1/plc04',b:'{\n  "ts": "2026-12-05T13:00:00Z",\n  "device": "plc-04",\n  "protocol": "opc-ua",\n  "temp_c": 74.2,\n  "vibration_rms": 1.84,\n  "status": "WARN_BEARING"\n}'},key:'Telemetria crítica processa alarmes localmente na borda (baixa latência) e replica agregados históricos para o cluster central.',m:['OPC-UA / MQTT','Edge Broker','Time-Series','Grafana']},
    {n:'Eventos & Serverless',h:'Arquitetura Event-Driven & Serverless (Knative)',p:['Nem todo processamento precisa ficar ligado 24h consumindo CPU e RAM. Com OpenShift Serverless (Knative), funções e microsserviços acordam automaticamente quando chega um Webhook HTTP, uma mensagem no Kafka ou um arquivo novo no Object Storage (S3/ODF).','Quando não há eventos, o Knative escala os Pods para `0 réplicas` (Scale-to-Zero), economizando recursos para os workloads críticos do cluster.'],code:{t:'Knative Service · Scale-to-Zero (0 → N)',b:'apiVersion: serving.knative.dev/v1\nkind: Service\nmetadata: { name: processa-alerta, namespace: iiot }\nspec:\n  template:\n    metadata:\n      annotations:\n        autoscaling.knative.dev/min-scale: "0"\n        autoscaling.knative.dev/max-scale: "20"'},m:['Knative','Scale 0 → N','Webhooks/Kafka','+Econômico']},
    {n:'Resumo',h:'Guia de Arquiteturas Reais no OpenShift',p:['O mesmo OpenShift que roda uma API web 3-tier sustenta sistemas distribuídos de missão crítica, pipelines de dados e telemetria industrial de ponta a ponta.'],tbl:{h:['Caso de Uso','Componentes Principais','Protocolos / Dados','Benefício Chave'],r:[['App Web 3-Tier','Route TLS, Deployment, PostgreSQL','HTTP/REST + SQL','Simplicidade e HPA rápido'],['OpenShift Distribuído','ACM Hub + SNO / MicroShift + ArgoCD','GitOps + mTLS','Operação offline na borda'],['Streaming de Dados','AMQ Streams (Kafka) + KEDA + OpenShift AI','Eventos particionados','Desacoplamento e alta vazão'],['Telemetria Industrial','Coletores Edge + Broker MQTT + Grafana','OPC-UA, MQTT, Time-Series','Manutenção preditiva em tempo real'],['Serverless / Eventos','OpenShift Serverless (Knative)','CloudEvents / Webhooks','Escala de 0 a N sob demanda']]},m:['5 Padrões','Produção','End-to-End','+Dominado']}
  ]
},
service:{
  t:'Services & Routes (HTTP e TLS)',
  lede:'Como o tráfego interno usa Services e como o HAProxy Router expõe apps com Routes HTTP, Edge, Passthrough e Re-encrypt.',
  ml:['Exposição','TLS','Terminação','Destino'],
  goals:[['Entender Services e Endpoints internos',1],['Expor Services externamente com oc expose',2],['Diferenciar Routes Edge, Passthrough e Re-encrypt',3]],
  exam:{t:['EX280 cobra criação e troubleshooting de Routes com todos os modos TLS (edge, passthrough, reencrypt).'],c:['oc expose svc/api','oc create route edge --service=api','oc create route passthrough --service=api','oc create route reencrypt --service=api --dest-ca-cert=ca.crt']},
  examD:{t:['Lembre que Route aponta para um Service, e o Service seleciona os Pods via labels.'],c:['oc get routes','oc get endpoints']},
  steps:[
    {n:'Service',h:'Service: IP fixo e balanceamento interno',p:['Como IPs de Pods são efêmeros e mudam a cada restart, o Service cria um IP virtual estável (`ClusterIP`, ex.: `172.30.10.5`) e mantém uma lista dinâmica dos IPs dos Pods saudáveis em `Endpoints` / `EndpointSlice`.','Importante: o Service roteia para a `targetPort` onde o container escuta (`8080`, por exemplo) — que precisa estar em `0.0.0.0`, nunca em `127.0.0.1`.'],cmd:'oc get svc,endpoints',m:['ClusterIP','—','Interno','Pods']},
    {n:'Route HTTP',h:'oc expose: criando uma Route',p:['Para receber tráfego externo pela URL *.apps.<cluster>, o OpenShift usa o recurso Route, atendido pelo Ingress Controller (HAProxy Router).'],cmd:'oc expose svc/api',m:['Route HTTP','Não','—','Externa']},
    {n:'Edge TLS',h:'Edge: TLS termina no Router',p:['O cliente fala HTTPS com o Router usando o certificado da Route. Do Router até o Pod, o tráfego segue em HTTP simples dentro da rede do cluster.'],cmd:'oc create route edge --service=api',key:'Modo mais comum quando a aplicação dentro do Pod escuta apenas HTTP na porta 8080.',m:['Route Edge','HTTPS','No Router','HTTP → Pod']},
    {n:'Passthrough',h:'Passthrough: TLS vai direto ao Pod',p:['O Router não descriptografa nada: lê apenas o SNI e encaminha o túnel TLS intacto direto para o Pod.'],cmd:'oc create route passthrough --service=api',m:['Passthrough','HTTPS','No Pod','TLS → Pod']},
    {n:'Re-encrypt',h:'Re-encrypt: criptografia ponta a ponta',p:['O Router termina o TLS externo e abre uma nova conexão TLS até o Pod, validando o certificado do Pod via destinationCACertificate.'],cmd:'oc get routes',m:['Re-encrypt','HTTPS','Router + Pod','+Duplo TLS']}
  ]
},
network:{
  t:'OVN-Kubernetes & DNS Interno',
  lede:'Como Pods se comunicam entre nós com OVN-Kubernetes e como funciona a resolução de nomes no OpenShift DNS.',
  ml:['CNI','Pod CIDR','Service CIDR','DNS'],
  goals:[['Entender a rede de Pods gerenciada pelo OVN-Kubernetes',1],['Ver a resolução de nomes <svc>.<project>.svc.cluster.local',3]],
  exam:{t:['Inspecione a configuração de rede do cluster com oc get network.config cluster -o yaml.'],c:['oc get network.config cluster -o yaml','oc get pods -n openshift-ovn-kubernetes']},
  steps:[
    {n:'Pod Network',h:'Cada nó recebe uma sub-rede de Pods',p:['Por padrão, cada nó recebe um bloco /23 da rede 10.128.0.0/14. Todo Pod consegue falar diretamente com qualquer outro Pod sem NAT.'],cmd:'oc get network.config cluster -o yaml',m:['OVN-K8s','10.128/14','172.30/16','—']},
    {n:'OVN-Kubernetes',h:'Overlay e roteamento distribuído',p:['O OVN-Kubernetes cria túneis Geneve entre os nós e programa fluxos OpenFlow para rotear pacotes e aplicar Services e NetworkPolicies.'],m:['OVN-K8s','Geneve','OpenFlow','+Roteado']},
    {n:'OpenShift DNS',h:'Descoberta de serviços via DNS',p:['O CoreDNS no namespace openshift-dns resolve <svc>.<project>.svc.cluster.local para o ClusterIP do Service.'],cmd:'oc exec web -- nslookup db.dados.svc',key:'Dentro do mesmo Project, basta chamar pelo nome curto do Service (ex.: http://db:5432).',m:['OVN-K8s','—','172.30.0.10','+Resolvido']},
    {n:'Resumo',h:'Resumo do caminho de rede',p:['Usuário → Route (HAProxy) → Service (ClusterIP/OVN) → Pod IP no worker de destino.'],m:['OVN-K8s','End-to-End','CoreDNS','+OK']}
  ]
},
netpol:{
  t:'NetworkPolicies: Isolamento de Rede',
  lede:'Por padrão, todos os Pods conversam entre si. Veja como bloquear tudo e liberar apenas o necessário.',
  ml:['Padrão','Política','Origem permitida','Tráfego'],
  goals:[['Entender que Projects não bloqueiam tráfego por padrão',1],['Aplicar uma política deny-all',2],['Liberar apenas o namespace/pod autorizado',3]],
  exam:{t:['A EX280 e a EX380 cobram criar NetworkPolicies usando podSelector e namespaceSelector.', 'Cuidado: se o Router (openshift-ingress) precisar acessar o Pod, lembre de liberar o namespace openshift-ingress!'],c:['oc get netpol','oc apply -f netpol.yaml']},
  steps:[
    {n:'Sem filtro',h:'Tudo aberto por padrão',p:['Sem NetworkPolicy, até mesmo um Pod em outro Project (como ns: rogue) consegue conectar diretamente no banco de dados.'],warn:'Criar Projects separados isola permissões RBAC, mas NÃO isola tráfego de rede sem NetworkPolicy.',m:['Aberto','Nenhuma','Qualquer','!Risco']},
    {n:'Deny-all',h:'Bloqueando tudo por padrão',p:['Uma NetworkPolicy com podSelector: {} e policyTypes: ["Ingress"] sem regras ingress bloqueia todo tráfego de entrada no Project.'],cmd:'oc apply -f deny-all.yaml',m:['Fechado','deny-all','Nenhuma','Bloqueado']},
    {n:'Allow seletivo',h:'Liberando apenas o frontend autorizado',p:['Adicionamos uma regra ingress com namespaceSelector/podSelector permitindo apenas Pods web do namespace frontend na porta do banco.'],cmd:'oc apply -f allow-web-to-db.yaml',key:'NetworkPolicies são aditivas: basta uma política permitir para o tráfego passar.',m:['Seletivo','allow-web','ns: frontend','+Seguro']},
    {n:'Resumo',h:'Resumo Zero-Trust',p:['Comece com deny-all no Project e libere explicitamente apenas as portas, Pods e namespaces necessários (incluindo openshift-ingress para Routes).'],m:['Zero-Trust','Ativa','Apenas web','+Protegido']}
  ]
},
rbac:{
  t:'OAuth, Users, Groups & RBAC',
  lede:'Como o OpenShift autentica usuários via OAuth/HTPasswd e controla permissões com Roles e ClusterRoles.',
  ml:['Identidade','Escopo','Papel (Role)','Acesso'],
  goals:[['Entender o fluxo OAuth e Identity Providers',1],['Conceder papéis locais e globais com oc adm policy',2],['Organizar permissões usando Groups',3]],
  exam:{t:['Configurar HTPasswd: gere o arquivo com htpasswd, crie Secret no namespace openshift-config e referencie no CR OAuth/cluster.', 'Conceda papéis com oc adm policy add-role-to-user ou add-cluster-role-to-user.'],c:['oc whoami','oc create secret generic htpass --from-file=htpasswd -n openshift-config','oc adm policy add-role-to-user edit ana -n loja']},
  steps:[
    {n:'OAuth',h:'Autenticação: quem é você?',p:['O OpenShift inclui um servidor OAuth integrado. Você configura Identity Providers (HTPasswd, LDAP, OIDC) no recurso OAuth/cluster referenciando um Secret em openshift-config.'],cmd:'oc whoami',m:['ana','OAuth','—','Autenticada']},
    {n:'RoleBinding',h:'RBAC: o que você pode fazer neste Project?',p:['Papéis padrão como view, edit e admin são aplicados em um Project específico via RoleBinding usando oc adm policy add-role-to-user.'],cmd:'oc adm policy add-role-to-user edit ana -n loja',key:'add-role-to-user vale só no Project; add-cluster-role-to-user vale no cluster inteiro.',m:['ana','Project loja','edit','+Permitido']},
    {n:'ClusterRole',h:'ClusterRoleBinding e remoção do kubeadmin',p:['Permissões globais como cluster-admin são dadas com add-cluster-role-to-user. Após criar um admin no HTPasswd, remova o secret kubeadmin de kube-system.'],cmd:'oc adm policy add-cluster-role-to-user cluster-admin admin1',m:['admin1','Cluster','cluster-admin','+Global']},
    {n:'Groups',h:'Grupos simplificam a administração',p:['Em vez de dar permissão usuário por usuário, crie um Group (oc adm groups new devs ana) e associe o papel ao grupo.'],cmd:'oc adm groups new devs ana',m:['Group devs','Project loja','edit','+Escalável']},
    {n:'Resumo',h:'Os 3 portões da API',p:['Toda requisição passa por: 1) Autenticação (OAuth), 2) Autorização (RBAC) e 3) Admission (SCC, Quotas, Webhooks).'],m:['ana','3 portões','RBAC + SCC','+Aprovado']}
  ]
},
scc:{
  t:'Security Context Constraints (SCC)',
  lede:'O diferencial de segurança do OpenShift: por que containers não rodam como root por padrão e como usar ServiceAccounts + SCCs.',
  ml:['SCC ativa','UID do Pod','Root?','Status'],
  goals:[['Entender a SCC padrão restricted-v2',1],['Diagnosticar bloqueios de UID 0 nos eventos',2],['Associar anyuid a uma ServiceAccount dedicada',3]],
  exam:{t:['Na EX280 e EX288, NUNCA edite a SCC restricted-v2.', 'Crie uma ServiceAccount no Project, dê anyuid a ela com oc adm policy add-scc-to-user anyuid -z <sa> e vincule ao Deployment.'],c:['oc get scc','oc create sa legacy-sa','oc adm policy add-scc-to-user anyuid -z legacy-sa','oc set sa deploy/legacy legacy-sa']},
  steps:[
    {n:'restricted-v2',h:'SCC restricted-v2: segura por padrão',p:['Todo Pod sem configuração especial cai na SCC `restricted-v2`: o OpenShift injeta um UID aleatório alto (ex.: `1000620000`, definido na anotação do Project) com `GID 0`, proíbe escalação de privilégio e remove capabilities perigosas do Kernel Linux.','Por isso, imagens preparadas para OpenShift usam `chgrp -R 0 /app && chmod -R g=u /app` no build: assim o processo com UID aleatório e GID 0 consegue ler e escrever nos arquivos necessários sem precisar de `root`!'],cmd:'oc get scc',m:['restricted-v2','1000620000','Não','+Running']},
    {n:'Bloqueio',h:'Quando a imagem exige root (UID 0)',p:['Se uma imagem legada tentar rodar como root ou gravar em diretórios sem permissão de grupo 0, o ReplicaSet/Pod é bloqueado na admissão ou falha ao iniciar.'],cmd:'oc get events',warn:'Imagens bem construídas (como Red Hat UBI) funcionam com UID aleatório sem precisar relaxar a SCC.',m:['restricted-v2','!UID 0','!Bloqueado','!Failed']},
    {n:'SA + anyuid',h:'Solução limpa: ServiceAccount dedicada',p:['Você cria uma ServiceAccount (legacy-sa), concede a SCC anyuid apenas a ela e configura serviceAccountName: legacy-sa no Deployment.'],cmd:'oc adm policy add-scc-to-user anyuid -z legacy-sa',key:'Assim o restante do Project continua protegido pela restricted-v2.',m:['anyuid','0 (via SA)','Permitido','+Running']},
    {n:'Resumo',h:'Resumo de SCC',p:['restricted-v2 para 99% dos apps; anyuid/nonroot apenas via ServiceAccount dedicada quando estritamente necessário.'],m:['Por SA','Controlado','Mínimo','+Seguro']}
  ]
},
config:{
  t:'ConfigMaps, Secrets & Kustomize',
  lede:'Separando código de configuração com ConfigMaps, Secrets e overlays Kustomize.',
  ml:['Config','Segredo','Deploy','Ambiente'],
  goals:[['Injetar variáveis e arquivos com ConfigMaps',1],['Proteger senhas e certificados com Secrets',2],['Gerenciar variações dev/prod com oc apply -k',3]],
  examD:{t:['Use oc set env para injetar ConfigMaps/Secrets rapidamente em Deployments na EX288.'],c:['oc create cm app-cfg --from-literal=ENV=prod','oc set env deploy/api --from=configmap/app-cfg','oc apply -k overlays/prod']},
  steps:[
    {n:'ConfigMap',h:'ConfigMap: configurações não sensíveis',p:['Guarda pares chave-valor ou arquivos inteiros (ex.: nginx.conf) fora da imagem do container, permitindo usar a mesma imagem em dev e prod.'],cmd:'oc create cm app-cfg --from-literal=ENV=prod',m:['ConfigMap','—','env / vol','dev / prod']},
    {n:'Secret',h:'Secret: senhas, tokens e certificados TLS',p:['Funciona como o ConfigMap, mas armazenado em base64 com controle RBAC mais restrito e suporte nativo a certificados TLS e pull secrets.'],cmd:'oc create secret generic db-pass --from-literal=PASS=s3cr3t',m:['ConfigMap','Secret','Montado','+Protegido']},
    {n:'Kustomize',h:'Kustomize nativo no oc',p:['Sem duplicar YAMLs, você mantém uma pasta base/ e aplica patches por ambiente usando oc apply -k overlays/prod.'],cmd:'oc apply -k overlays/prod',m:['base + patch','Secret','oc apply -k','+prod']},
    {n:'Resumo',h:'Resumo de Configuração',p:['Imagens imutáveis + ConfigMaps para parâmetros + Secrets para credenciais + Kustomize/Helm para empacotamento.'],m:['ConfigMap','Secret','Declarativo','+Limpo']}
  ]
},
storage:{
  t:'StorageClasses, PV & PVC',
  lede:'Persistência de dados no OpenShift: provisionamento dinâmico, AccessModes (RWO vs RWX) e StorageClasses.',
  ml:['PVC','PV','Modo','StorageClass'],
  goals:[['Solicitar disco com PersistentVolumeClaim (PVC)',1],['Entender o provisionamento dinâmico via StorageClass',2],['Diferenciar RWO e RWX (OpenShift Data Foundation)',3]],
  exam:{t:['Confira qual StorageClass é a padrão (default) com oc get sc antes de criar PVCs.', 'Se o PVC ficar Pending, rode oc describe pvc <nome> para ver os eventos do provisionador.'],c:['oc get sc','oc get pv,pvc','oc describe pvc dados-pvc']},
  steps:[
    {n:'StorageClass',h:'PVC pede, StorageClass provisiona',p:['O desenvolvedor cria um PVC pedindo tamanho (10Gi) e modo de acesso. Se houver uma StorageClass padrão, o provisionador CSI cria o disco automaticamente.'],cmd:'oc get sc',m:['Pending','—','RWO','gp3-csi']},
    {n:'Bound',h:'PV criado e ligado (Bound) ao PVC',p:['O StorageClass cria o PersistentVolume (PV) no storage subjacente e liga ao PVC (status Bound). O Pod monta o PVC em um diretório.'],cmd:'oc get pv,pvc',key:'Mesmo que o Pod seja recriado em outro nó, o volume continua preservado.',m:['+Bound','10Gi','RWO','+Ativo']},
    {n:'RWX (ODF)',h:'ReadWriteMany (RWX) para múltiplos Pods',p:['Bancos usam ReadWriteOnce (RWO, um nó por vez). Apps web que compartilham uploads entre várias réplicas precisam de ReadWriteMany (RWX), comum no OpenShift Data Foundation (ODF) ou NFS.'],m:['Bound','Compartilhado','RWX','ODF / CSI']},
    {n:'Resumo',h:'Resumo de Storage',p:['Pod → PVC (pedido) → PV (volume real) ← StorageClass (fábrica dinâmica).'],m:['Bound','Persistente','RWO / RWX','+Seguro']}
  ]
},
sched:{
  t:'Scheduling, Quotas & HPA',
  lede:'Controlando recursos com ResourceQuota e LimitRange, direcionando Pods com Taints e escalando com HPA.',
  ml:['Quota','LimitRange','Agendamento','Escala'],
  goals:[['Limitar consumo por Project com ResourceQuota e LimitRange',1],['Reservar nós específicos com Taints e Tolerations',2],['Configurar HorizontalPodAutoscaler (HPA)',3]],
  exam:{t:['Na EX280, se um Deployment não cria Pods em um Project com ResourceQuota, verifique se falta requests/limits ou um LimitRange.'],c:['oc describe quota','oc adm taint nodes worker-3 dedicated=gpu:NoSchedule','oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70']},
  steps:[
    {n:'Quota & Limit',h:'ResourceQuota e LimitRange',p:['ResourceQuota define o teto total de CPU, memória e objetos do Project. LimitRange define os valores padrão e limites por container.'],cmd:'oc describe quota',m:['4 CPU / 8Gi','Padrão ativo','Normal','Fixo']},
    {n:'Taints',h:'Taints e Tolerations: reservando nós',p:['Aplicar um Taint NoSchedule em worker-3 impede que Pods comuns sejam agendados lá — apenas Pods com a Toleration correspondente entram.'],cmd:'oc adm taint nodes worker-3 dedicated=gpu:NoSchedule',m:['Ativa','Ativa','worker-1,2','Reservado']},
    {n:'HPA',h:'HPA: escala horizontal automática',p:['O HorizontalPodAutoscaler monitora CPU/memória via metrics-server e ajusta o número de réplicas entre min e max automaticamente.'],cmd:'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70',m:['Ativa','Ativa','Balanceado','+2 → 3+']},
    {n:'Resumo',h:'Resumo de Scheduling',p:['Quotas protegem o cluster; Taints/NodeSelectors controlam onde o Pod roda; HPA ajusta a capacidade conforme a carga.'],m:['Protegido','Definido','Otimizado','+Auto']}
  ]
},
operators:{
  t:'Operators & OLM',
  lede:'Como o Operator Lifecycle Manager (OLM) instala, configura e atualiza softwares complexos no OpenShift.',
  ml:['Catálogo','Assinatura','CRD','Estado'],
  goals:[['Conhecer o OperatorHub e o OLM',1],['Entender Subscription, OperatorGroup e CSV',1],['Ver o Operator reconciliando um Custom Resource',2]],
  exam:{t:['Na EX280/EX380, instalar um Operator via YAML exige Namespace, OperatorGroup e Subscription.', 'Verifique o status da instalação com oc get csv e oc get installplan.'],c:['oc get packagemanifests','oc get sub,csv -A','oc get crd']},
  steps:[
    {n:'OperatorHub',h:'OperatorHub, OperatorGroup e Subscription',p:['O OLM gerencia o ciclo de vida dos Operators. Para instalar via YAML em um namespace, você cria um OperatorGroup (escopo) e uma Subscription apontando para o pacote e canal.'],cmd:'oc get packagemanifests',m:['OperatorHub','Subscription','—','Solicitado']},
    {n:'InstallPlan & CSV',h:'InstallPlan aprova e CSV sobe o Operator',p:['O OLM gera um InstallPlan que instala o ClusterServiceVersion (CSV) com o Deployment do Operator e suas permissões RBAC.'],cmd:'oc get installplan,csv',m:['OLM','InstallPlan','CSV','+Succeeded']},
    {n:'CRD + Reconcile',h:'Custom Resources em ação',p:['O Operator registra novos tipos de objetos (CRDs), como AppDB. Quando você cria um CR, o Operator reconcilia StatefulSets, Services e backups automaticamente.'],cmd:'oc get crd',key:'Um Operator codifica o conhecimento operacional humano dentro de um controlador Kubernetes.',m:['OLM','Ativa','AppDB','+Reconciled']},
    {n:'ClusterOperators',h:'ClusterOperators da plataforma',p:['Além dos Operators de apps via OLM, o próprio OpenShift é composto por ~30 ClusterOperators (authentication, ingress, dns) visíveis com oc get co.'],cmd:'oc get co',m:['Platform','co','30+','+Available']},
    {n:'Resumo',h:'Resumo de Operators',p:['Todo o OpenShift é construído sobre Operators: desde o control plane (ClusterOperators) até bancos e ferramentas via OLM.'],m:['OLM','Ativa','CRDs','+Automatizado']}
  ]
},
gitops:{
  t:'OpenShift GitOps & Pipelines',
  lede:'Entrega contínua nativa com OpenShift Pipelines (Tekton) e sincronização declarativa com OpenShift GitOps (ArgoCD).',
  ml:['Fonte','CI / CD','Cluster','Sync'],
  goals:[['Entender o modelo Pull do OpenShift GitOps (ArgoCD)',1],['Ver a correção automática de drift (selfHeal)',2],['Conectar CI (Tekton) ao GitOps',3]],
  examS:{t:['EX380 cobra criação de Applications e ApplicationSets no namespace openshift-gitops, além de syncPolicy automated (prune + selfHeal).'],c:['oc get applications -n openshift-gitops','oc get pipelineruns']},
  steps:[
    {n:'ArgoCD',h:'Git como única fonte da verdade',p:['O OpenShift GitOps (baseado em ArgoCD) observa o repositório Git e garante que o estado do cluster seja idêntico ao declarado nos manifestos.'],cmd:'oc get applications -n openshift-gitops',m:['Git','ArgoCD','prod','+Synced']},
    {n:'Drift',h:'Correção automática de drift',p:['Se alguém alterar um Deployment manualmente com oc edit, o ArgoCD detecta OutOfSync e, com selfHeal habilitado, desfaz a alteração manual.'],warn:'Nunca faça correções permanentes direto no cluster quando usar GitOps; faça o commit no Git.',m:['Git','ArgoCD','!Editado','+Reverted']},
    {n:'Tekton',h:'OpenShift Pipelines (Tekton)',p:['Pipelines nativos em Kubernetes: cada etapa do CI (clone, test, buildah, push) roda como um Pod efêmero sem servidor central de CI.'],cmd:'oc get pipelineruns',m:['Git','Tekton','Registry','+Push']},
    {n:'Resumo',h:'Fluxo completo CI + GitOps',p:['Tekton constrói e publica a imagem; atualiza o Git; ArgoCD sincroniza o cluster automaticamente com auditabilidade total.'],m:['Git','Tekton + Argo','prod','+Synced']}
  ]
},
observability:{
  t:'Observabilidade: Prometheus, ServiceMonitor & Logging',
  lede:'Monitoramento da plataforma, User Workload Monitoring para aplicações e coleta centralizada de logs com Vector e LokiStack.',
  ml:['Coleta','Alvo','Namespace','Saída'],
  goals:[['Conhecer o Prometheus nativo em openshift-monitoring',1],['Habilitar User Workload Monitoring via ConfigMap',2],['Configurar ServiceMonitor casando labels do Service',3],['Entender ClusterLogForwarder (Vector → LokiStack)',4]],
  examS:{t:['EX380 cobra habilitar enableUserWorkload: true em openshift-monitoring/cluster-monitoring-config e criar ServiceMonitors casando labels do Service (não do Pod).'],c:['oc get cm cluster-monitoring-config -n openshift-monitoring','oc apply -f servicemonitor.yaml']},
  steps:[
    {n:'Prometheus',h:'Stack nativo em openshift-monitoring',p:['O OpenShift já instala Prometheus, Alertmanager e Thanos Querier em openshift-monitoring para vigiar nós, Control Plane e ClusterOperators.'],cmd:'oc get pods -n openshift-monitoring',m:['Prometheus','Cluster','openshift-monitoring','+Ativo']},
    {n:'User Workload',h:'Habilitando métricas para apps de usuários',p:['Por padrão, o Prometheus da plataforma não raspa métricas de projetos de usuários. Você ativa definindo enableUserWorkload: true no ConfigMap cluster-monitoring-config em openshift-monitoring.'],cmd:'oc get cm cluster-monitoring-config -n openshift-monitoring',m:['ConfigMap','Habilitado','openshift-user-workload','+Ativo']},
    {n:'ServiceMonitor',h:'ServiceMonitor: atenção às labels e porta!',p:['Um ServiceMonitor usa spec.selector.matchLabels para selecionar o Service (e não o Pod!) e spec.endpoints.port com o nome exato da porta no Service.'],cmd:'oc apply -f servicemonitor.yaml',warn:'Se o Service não tiver o nome da porta declarado (ex.: name: web), o ServiceMonitor não coleta nada!',m:['ServiceMonitor','svc/api:web','Projeto app','+/metrics']},
    {n:'Logging',h:'ClusterLogForwarder: Vector → LokiStack',p:['No OpenShift Logging, coletores Vector (DaemonSet) leem logs de aplicação, infraestrutura e auditoria e os encaminham segundo o ClusterLogForwarder para LokiStack ou SIEM externo.'],cmd:'oc get clusterlogforwarder -n openshift-logging',m:['Vector','Logs','openshift-logging','Loki / SIEM']},
    {n:'Resumo',h:'Resumo de Observabilidade',p:['Métricas de plataforma + User Workload ServiceMonitors + ClusterLogForwarder cobrem 100% da visibilidade em produção.'],tbl:{h:['Componente','Namespace','Função'],r:[['Prometheus Plataforma','openshift-monitoring','Métricas do cluster e alertas'],['User Workload','openshift-user-workload-monitoring','ServiceMonitor / PrometheusRule dos apps'],['ClusterLogForwarder','openshift-logging','Roteamento de logs (Vector → Loki/SIEM)']]},m:['Métricas','Logs','Centralizado','+Visível']}
  ]
},
nodefail:{
  t:'Falha de Node & Manutenção',
  lede:'O que acontece quando um worker cai ou entra em manutenção com cordon/drain e MachineConfigPool.',
  ml:['Nodes Ready','Pods','Ação','Simulador'],
  goals:[['Ver o tempo de reação do cluster quando um nó cai',2],['Executar oc adm drain com segurança',3],['Acompanhar rolling updates de MachineConfigPool',4]],
  exam:{t:['Antes de qualquer manutenção em nós na EX280, use oc adm cordon e oc adm drain --ignore-daemonsets --delete-emptydir-data.', 'Não esqueça do oc adm uncordon após o nó voltar!'],c:['oc get nodes','oc adm drain worker-2 --ignore-daemonsets --delete-emptydir-data','oc adm uncordon worker-2']},
  steps:[
    {n:'Normal',h:'Três workers saudáveis',p:['Os três workers renovam seu Lease a cada 10 segundos e rodam as réplicas do Deployment api.'],cmd:'oc get nodes',m:['3/3','3/3','Normal','—']},
    {n:'Nó cai',h:'Worker-2 para de responder',p:['O worker-2 perde conexão. Após ~50 segundos sem Lease, o nó fica NotReady e recebe o taint unreachable:NoExecute. Após 300 s, os Pods são despejados e recriados.'],warn:'Use o botão Simulador acima para derrubar nós e testar os tempos segundo a segundo!',m:['!2/3','!2/3','NotReady','▶ Simulador']},
    {n:'Drain',h:'Manutenção planejada com oc adm drain',p:['Em manutenção planejada você não espera 5 minutos: oc adm drain marca o nó como SchedulingDisabled e move os Pods imediatamente.'],cmd:'oc adm drain worker-2 --ignore-daemonsets --delete-emptydir-data',m:['2/3 sched','3/3','Drain','+Seguro']},
    {n:'MCP Update',h:'Atualização de MachineConfigPool',p:['Durante atualizações de sistema ou MachineConfig, o próprio MachineConfigOperator executa cordon, drain, reboot do RHCOS e uncordon automaticamente.'],cmd:'oc get mcp',m:['2/3 + 1 upd','3/3','MCP','Updating']},
    {n:'Resumo',h:'Resumo de resiliência',p:['Réplicas + PodDisruptionBudgets + Drain controlado garantem alta disponibilidade mesmo durante falhas ou upgrades do cluster.'],m:['3/3','3/3','Normal','+Resiliente']}
  ]
},
upgrades:{
  t:'Upgrades do Cluster, etcd & OADP/Velero',
  lede:'Como o OpenShift atualiza Control Plane e RHCOS de forma coordenada, além de backup do etcd e restore de aplicações com OADP.',
  ml:['Escopo','Ferramenta','Alvo','Estado'],
  goals:[['Acompanhar upgrades pelo ClusterVersion (CVO)',1],['Entender o rolling upgrade Control Plane → Workers',2],['Saber fazer backup do etcd e usar OADP (Velero)',3]],
  exam:{t:['Verifique oc get clusterversion e oc get co antes e depois de qualquer upgrade.'],c:['oc get clusterversion','oc adm upgrade']},
  examS:{t:['EX380 aborda OADP (OpenShift API for Data Protection) para backup/restore de Projects e PVs.'],c:['oc get backup -n openshift-adp']},
  steps:[
    {n:'ClusterVersion',h:'ClusterVersion Operator (CVO)',p:['Um upgrade no OpenShift atualiza Kubernetes, Operators e o sistema operacional RHCOS juntos a partir de um único grafo de release (ex.: 4.18.6 → 4.18.8).'],cmd:'oc get clusterversion',m:['Cluster','CVO','4.18.8','+Available']},
    {n:'Rolling Upgrade',h:'Control Plane primeiro, depois Workers',p:['O CVO atualiza os ClusterOperators e o Control Plane. Em seguida, o MachineConfigPool executa cordon, drain, atualização ostree e reboot de um worker por vez.'],cmd:'oc adm upgrade',m:['Nodes','MCO + MCP','RHCOS','Updating']},
    {n:'etcd Backup',h:'Backup do estado do cluster (etcd)',p:['Antes de mudanças críticas ou upgrades, você gera um snapshot do etcd usando /usr/local/bin/cluster-backup.sh diretamente em um nó master via oc debug node/.'],cmd:'oc debug node/master-1',key:'O script salva snapshot.db e os static pod manifests para disaster recovery.',m:['Control Plane','cluster-backup.sh','etcd','+Salvo']},
    {n:'OADP / Velero',h:'OADP: backup e restore de aplicações e PVs',p:['Enquanto o backup do etcd protege o cluster inteiro, o OADP (baseado em Velero) faz backup granular de Projects específicos e seus PersistentVolumes para Object Storage (S3).'],cmd:'oc get backup -n openshift-adp',m:['App + PV','OADP / Velero','S3 Bucket','+Protegido']},
    {n:'Resumo',h:'Resumo de Ciclo de Vida e Backup',p:['CVO para upgrades atômicos, etcd snapshot para DR do cluster e OADP para portabilidade e backup de aplicações.'],tbl:{h:['Cenário','Ferramenta','Escopo'],r:[['Upgrade de versão OCP','ClusterVersion (oc adm upgrade)','Cluster + RHCOS'],['Disaster Recovery do Control Plane','cluster-backup.sh (etcd)','Cluster inteiro'],['Backup de Project e PVs','OADP (Velero)','Namespace / App']]},m:['Upgrades','etcd','OADP','+Seguro']}
  ]
},
trouble:{
  t:'Troubleshooting & Observabilidade',
  lede:'O roteiro definitivo de diagnóstico para a prova EX280: events, logs, oc debug node e ClusterOperators.',
  ml:['Sintoma','Ferramenta','Alvo','Diagnóstico'],
  goals:[['Ler eventos ordenados por tempo',1],['Inspecionar logs atuais e anteriores (--previous)',2],['Entrar em nós RHCOS com oc debug node/',3],['Investigar ClusterOperators degradados e must-gather',4]],
  exam:{t:['Roteiro de ouro na EX280: 1) oc get pods/events, 2) oc describe, 3) oc logs --previous, 4) oc get co, 5) oc debug node/.'],c:['oc get events --sort-by=.lastTimestamp','oc logs pod/api --previous','oc debug node/worker-1','oc adm must-gather']},
  steps:[
    {n:'Events',h:'Passo 1: eventos e describe',p:['Pods em Pending ou CrashLoopBackOff quase sempre explicam o motivo exato na seção Events de oc describe ou em oc get events.'],cmd:'oc get events --sort-by=.lastTimestamp',m:['Pending/Crash','oc get events','Pod / PVC','Causa raiz']},
    {n:'ImagePull',h:'Passo 2: ImagePullBackOff & pull-secret',p:['Se o Pod falhar ao baixar imagem de um registry privado, crie um secret docker-registry e vincule à ServiceAccount com oc secrets link default pull-sec --for=pull.'],cmd:'oc secrets link default pull-sec --for=pull',m:['ImagePull','oc secrets link','SA default','+Resolvido']},
    {n:'Logs',h:'Passo 3: logs e --previous',p:['Se o container reiniciou (CrashLoopBackOff), oc logs sem flags mostra o container novo vazio. Use --previous (-p) para ver o erro que derrubou o anterior.'],cmd:'oc logs pod/api --previous',key:'Sempre verifique também se há múltiplos containers no Pod (-c <container>).',m:['Restarting','oc logs -p','Container','Stacktrace']},
    {n:'oc debug',h:'Passo 3: oc debug node/ sem SSH',p:['Precisa ver systemd, kubelet ou disco no nó RHCOS? oc debug node/worker-1 sobe um Pod privilegiado com chroot /host.'],cmd:'oc debug node/worker-1',m:['Falha no nó','oc debug','worker-1','chroot /host']},
    {n:'ClusterOperators',h:'Passo 4: ClusterOperators e must-gather',p:['Se um componente da plataforma estiver Degraded=True, inspecione oc describe co/<nome> e os logs do operador correspondente. Para suporte completo, rode oc adm must-gather.'],cmd:'oc get co',m:['Degraded','oc get co','Platform','must-gather']},
    {n:'Resumo',h:'Checklist final da prova',p:['Com oc status, get events, describe, logs -p, get co e debug node você resolve qualquer cenário de troubleshooting das certificações Red Hat.'],m:['Saudável','oc CLI','Cluster','+Pronto']}
  ]
}
},
cap:{
  linuxbasics:['O Kernel Linux gerencia CPU, memória, disco e rede do servidor.','Processos (PID) rodando em segundo plano vigiados pelo systemd.','Usuário root (UID 0) vs usuário comum (UID 1000) e permissões rwx.','DNS traduz nomes para IPs e portas separam serviços no mesmo servidor.','VM simula um computador inteiro; processo isolado divide o Kernel.','Blocos fundamentais do Linux que sustentam o OpenShift.'],
  netproxy:['IP público vs privado, máscara CIDR, NAT e resolução DNS.','Forward Proxy protege clientes; Reverse Proxy / LB protege e roteia servidores.','Requisição HTTP: Método, Headers, Body e Status Codes (2xx, 4xx, 5xx).','Tipos de API: REST, GraphQL, gRPC, WebSocket, SOAP e Event-Driven.','Fluxo completo: Cliente → DNS → HAProxy Router → Service → Pod → API Server.','Mapa consolidado de redes, proxies e protocolos de API.'],
  containers:['Sem container, versões diferentes entre notebook e servidor quebram o app.','Imagem OCI empacota sistema base + bibliotecas + código em camadas.','Container é um processo Linux isolado por namespaces, cgroups e SELinux.','VM (GBs, boot lento) vs Container (MBs, boot em milissegundos).','Registry armazena imagens e o CRI-O baixa para rodar nos workers.','Ciclo completo: Registry → Imagem OCI → Container CRI-O.'],
  podsandworkers:['Workers são as máquinas que executam as aplicações no cluster.','Pod é a casca ao redor do container, com IP próprio e volumes.','Pod multi-container: app principal + sidecar dividindo localhost.','Pods são descartáveis: quando morrem, nascem novos com outro IP.','Relação hierárquica: Worker → Pod → Container.'],
  planes:['Control Plane (gerência) separado do Data Plane (execução).','Control Plane: API Server, etcd, Scheduler e Controllers.','Data Plane: Workers, CRI-O, OVN-K8s e HAProxy Router atendendo usuários.','Se o Control Plane cair, apps no Data Plane continuam atendendo.','Visão completa: Control Plane decide, Data Plane executa.'],
  yamlapi:['oc envia requisições HTTP/JSON para o API Server.','Imperativo (comandos) vs Declarativo (YAML de estado desejado).','Os 4 blocos do YAML: apiVersion, kind, metadata e spec.','oc apply grava no etcd e os controllers criam os Pods nos workers.','Fluxo completo: YAML → API Server → etcd → Pods rodando.'],
  intro:['Um único servidor atendendo usuários.','Sem orquestrador, falhas e atualizações exigem intervenção manual.','Control plane OpenShift assume a orquestração dos workers RHCOS.','oc new-app automatiza BuildConfig, ImageStream, Deployment e Route.','Fluxo completo: usuários → Router → Pods nos workers.'],
  layers:['Kernel Linux (cgroups, namespaces, SELinux) no nó RHCOS.','CRI-O executando containers a partir de imagens OCI.','Núcleo Kubernetes gerenciando Pods, Deployments e Services.','Camada Enterprise OpenShift: Routes, OAuth, SCC, S2I e OLM.','Visão completa das 4 camadas da pilha.'],
  abstractions:['Namespace (K8s) vs Project (OpenShift com RBAC e UID range).','Ingress (K8s) vs Route (HAProxy Router nativo com TLS).','Pod Security Standards (K8s) vs SCC (restricted-v2 por padrão).','Dockerfile externo vs BuildConfig S2I + ImageStream.','Equivalência completa entre Kubernetes e OpenShift.'],
  api:['oc api-resources lista os Group/Version/Kind disponíveis.','oc explain consulta o schema OpenAPI direto do API Server.','Pipeline de admissão: AuthN → RBAC → Mutating → Validating/SCC → etcd.','DeploymentConfig depreciado em favor de apps/v1 Deployment.','Principais grupos da API do Kubernetes e OpenShift.'],
  cluster:['Control plane gerenciando 3 workers RHCOS.','oc get co mostra saúde de authentication, ingress e demais operadores.','MachineConfigPool coordena a configuração imutável do RHCOS.','CRI-O executa os containers em cada worker.','Cluster saudável e sincronizado.'],
  projects:['oc new-project cria o Project com isolamento e permissões.','Usuário dev-user com acesso admin apenas em loja-dev.','Project Template injeta LimitRange e ResourceQuota automaticamente.','oc status mapeia Route → Service → Pods no Project.','Ambientes separados em Projects distintos.'],
  builds:['Git + UBI Builder entram no BuildConfig S2I.','Build Pod compila e envia imagem para o Internal Registry e ImageStream.','Binary Build (--from-dir) envia código local direto para o BuildConfig.','Nova tag no ImageStream dispara rollout nos workers.','Falha no build preserva a versão anterior funcionando.','Pipeline completo do Git até os Pods em execução.'],
  pods:['Pod simples com container api e IP próprio.','Pod multi-container com volume compartilhado e sidecar.','Falha na probe tira o Pod de serviço.','Deployment recria o Pod saudável automaticamente.','3 réplicas ativas distribuídas nos workers.'],
  workloads:['DaemonSet mantém 1 Pod de agente em cada worker.','StatefulSet mantém identidade fixa db-0, db-1, db-2.','Jobs executam até completar e encerram.','DaemonSet, StatefulSet e CronJob lado a lado.'],
  rollout:['Service distribuindo tráfego para 3 réplicas v1.','RollingUpdate substituindo gradualmente por v2.','Rollback retorna para v1 após falha na v2.','Route dividindo tráfego Canary: 80% v1 e 20% v2.','Rollout concluído com 100% em v2.'],
  appexamples:['Arquitetura 3-tier: Route TLS → Web → API → PostgreSQL.','API compilada via S2I recebendo ConfigMap e Secret.','NetworkPolicy permitindo apenas API → DB na porta 5432.','HPA escalando a API automaticamente sob carga pesada.','Pod com initContainer (aguarda DB) + sidecar de logs.'],
  distapps:['Hub central (ACM + GitOps) gerenciando clusters Edge (SNO / MicroShift).','AMQ Streams (Kafka) + consumidores escalados por KEDA + OpenShift AI.','Telemetria industrial: OPC-UA / MQTT na borda → Time-Series → Grafana.','Knative Serverless acordando funções sob demanda (Scale 0 → N).','Comparativo dos 5 padrões de arquiteturas distribuídas no OpenShift.'],
  service:['Service ClusterIP balanceando internamente entre os Pods.','Route HTTP expondo o Service para usuários externos.','Route Edge: TLS termina no HAProxy Router.','Route Passthrough: TLS vai direto até o Pod.','Route Re-encrypt: TLS até o Router e novo TLS até o Pod.'],
  network:['Cada Pod recebe IP na rede OVN-Kubernetes.','OVN-K8s roteia o tráfego entre os nós.','OpenShift DNS resolve o nome do Service para o ClusterIP.','Caminho completo: Route → Service → Pods.'],
  netpol:['Sem NetworkPolicy, o Pod invasor alcança o banco.','Política deny-all bloqueia todo tráfego de entrada.','Regra libera apenas o namespace frontend autorizado.','Isolamento zero-trust ativo entre Projects.'],
  rbac:['Usuário autentica via TLS no HTPasswd IdP (Secret em openshift-config).','RoleBinding concede edit apenas no Project loja.','ClusterRoleBinding concede cluster-admin em todos os Projects.','Grupo devs recebe permissões para toda a equipe.','Requisição passa por OAuth (TLS) → RBAC → SCC.'],
  scc:['SCC restricted-v2 aplica UID aleatório ao Pod.','Imagem exigindo UID 0 é bloqueada pela SCC padrão.','ServiceAccount dedicada recebe SCC anyuid.','Apps normais em restricted-v2 e legado isolado em SA própria.'],
  config:['ConfigMap injeta variáveis e configs nos Pods.','Secret protege senhas e chaves.','Kustomize aplica base + overlay de produção.','ConfigMaps e Secrets separados da imagem.'],
  storage:['PVC solicita volume à StorageClass padrão.','StorageClass provisiona o PV e liga ao PVC (Bound).','Volume RWX compartilhado entre múltiplos Pods.','Fluxo Pod → PVC → PV.'],
  sched:['ResourceQuota e LimitRange controlam consumo do Project.','Taint em worker-3 impede agendamento de Pods comuns.','HPA escala réplicas automaticamente com CPU alta.','Quotas + HPA mantendo estabilidade e elasticidade.'],
  operators:['OperatorHub + OperatorGroup + Subscription iniciam a instalação via OLM.','InstallPlan aprova e instala o CSV do Operator.','Operator observa o Custom Resource e cria o banco StatefulSet.','ClusterOperators (co) gerenciam a própria plataforma OpenShift.','OLM gerenciando o ciclo de vida completo.'],
  gitops:['ArgoCD mantém o cluster sincronizado com o Git.','Edição manual gera OutOfSync e é revertida pelo ArgoCD.','Tekton Pipeline constrói e publica a imagem.','CI (Tekton) + CD (ArgoCD) integrados.'],
  observability:['Prometheus nativo vigiando o cluster em openshift-monitoring.','User Workload Monitoring habilitado via ConfigMap.','ServiceMonitor apontando para svc/api:web (/metrics).','Vector enviando logs via ClusterLogForwarder para LokiStack.','Métricas e logs centralizados para plataforma e apps.'],
  nodefail:['Três workers saudáveis rodando as réplicas.','Worker-2 cai e entra em NotReady.','oc adm drain move os Pods imediatamente para outro nó.','MachineConfigPool atualiza e reinicia o nó com segurança.','Cluster recuperado com todas as réplicas ativas.'],
  upgrades:['ClusterVersion gerenciando upgrade para 4.18.8.','CVO + MCO atualizando nós RHCOS de forma coordenada.','Backup do etcd salvo via cluster-backup.sh.','OADP (Velero) salvando app + PV para S3.','Visão completa de upgrades, etcd backup e OADP.'],
  trouble:['oc get events identifica Pods Pending ou CrashLoop.','oc secrets link resolve ImagePullBackOff em registries privados.','oc logs --previous mostra o erro do container anterior.','oc debug node/ abre shell privilegiado em worker-1.','oc get co aponta ClusterOperator Degraded para diagnóstico.','Cluster verificado e saudável.']
}
};
