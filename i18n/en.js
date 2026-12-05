window.TXT=window.TXT||{};
window.TXT.en={lbl:(window.TXT.en||{}).lbl||{},
ui:{
  refVer:'Reference content: OpenShift {v}, the basis for EX280, EX288 and EX380 certifications (reviewed on {d}).',
  refSrc:'official docs',by:'OpenShift Visual',byTitle:'OpenShift Visual',
  examNo:'This lesson has no specific tips for {e}.',examSee:'Tips available in: {o}.',examT:'On the exam',
  lessons:'lessons',progress:'Progress',search:'Search lessons and concepts…',noResults:'Nothing found.',
  theme:'Theme',themeLight:'Light theme',themeDark:'Dark theme',inDiagram:'In this step',
  course:'Course',steps:'steps',lesson:'Lesson',of:'of',step:'Step',
  key:'Key idea',good:'Good to know',warn:'Watch out',changed:'What changed',
  copy:'Copy',copied:'Copied',copyFail:'Select and copy',
  end:'End of course',nextLesson:'Next lesson',next:'Next',
  replay:'Replay',pause:'Pause',resume:'Resume',full:'Fullscreen',
  inLesson:'In this lesson',back:'Back',kStep:'step',kReplay:'replay',kPause:'pause',
  learn:'What you will learn',openMenu:'Open lessons',lang:'Language',
  leg_req:'request',leg_heavy:'heavy request',leg_hc:'health check',leg_bad:'failing request',leg_tls:'encrypted traffic',
  extraTag:'off exam',extra:'Extra',
  sideHide:'Collapse menu',sideShow:'Show menu',fsHide:'Hide text',fsShow:'Show text',
  railProg:'Progress: {d} of {t} lessons',flyEsc:'Esc closes',flyAll:'Open full menu',
  simChip:'Simulator',simTag:'Simulator',simChipTime:'real time or sped up',
  simT:'Simulator: node failure & drain',simLede:'Take workers down and bring them back to watch, second by second, how OpenShift reacts and reschedules pods.',
  simIntro:'Three RHCOS workers, an api Deployment with 3 replicas and a db StatefulSet with 1. Default timings: Lease every 10s, NotReady after 50s and eviction after 300s.',
  simPlay:'Play',simRestart:'Restart',simBack1:'Back 1s',simFwd1:'Forward 1s',simNext:'Jump to next event',simSpeed:'Speed',
  simReal:'{t} simulated · {r} real at {x}×',simDown:'Kill {n}',simUp:'Start {n}',
  simCfg:'Adjust timings',simStart:'App boot time',simCfgNote:'Changing a timing restarts the simulation.',
  simFeed:'Timeline',simEmpty:'Take a node down to begin.',simBackLesson:'Back to lesson',
  simClock:'Clock',simNodes:'Ready nodes',simEps:'EndpointSlice',simTerm:'Terminating',
  simGoals:'Take workers down and back up|See how long NotReady and eviction take|Watch requests fail before NotReady|See a new pod scheduled on another worker|Watch StatefulSet wait for old pod to vanish|Rewind time and try another path',
  simF_down:'{n} went down. The cluster does not know yet: its pods stay in EndpointSlice.',
  simF_up:'{n} came back and kubelet renewed its Lease.',
  simF_notready:'{n} missed Lease for over {g}s: NotReady and unreachable:NoExecute taint applied.',
  simF_ready:'{n} is Ready again and the taint is gone.',
  simF_evict:'{p} exceeded {s}s taint toleration: evicted (Terminating).',
  simF_create:'ReplicaSet created {p} to maintain 3 replicas.',
  simF_createSts:'Old pod vanished and StatefulSet recreated {p}.',
  simF_sched:'Scheduler placed {p} on {n}.',
  simF_running:'{p} became Ready and joined EndpointSlice.',
  simF_gone:'Kubelet on {n} confirmed and {p} was removed.',
  simF_stuck:'StatefulSet will not recreate {p} while the old one exists.',
  qzT:'Mock exams',qzLede:'Practise for Red Hat OpenShift certifications with exam-style questions, detailed explanations and official documentation links.',
  qzEx280:'EX280 · Red Hat Certified OpenShift Administrator: cluster management, OAuth, RBAC, SCC, Routes, storage and troubleshooting.',
  qzEx288:'EX288 · Red Hat Certified OpenShift Application Developer: S2I, BuildConfigs, ImageStreams, deployments, probes, ConfigMaps and Routes.',
  qzEx380:'EX380 · Red Hat Certified Specialist in OpenShift Automation & Integration: GitOps (ArgoCD), Tekton, OLM, MachineConfig and observability.',
  qzReal:'Real hands-on exam',qzOurs:'This mock exam',qzFmt:'{n} questions · {m} min · {p}% to pass',
  qzStart:'Start',qzResume:'Resume attempt',qzBest:'Your best score: {s}%',
  qzSrcCur:'Red Hat official page',qzSrcFmt:'EX280 / EX288 format',
  qzNote:'The official EX280/EX288 exams are 100% hands-on. This mock exam reinforces core concepts, oc commands and architectural decisions.',
  qzQ:'Question {i} of {n}',qzTime:'Time left',qzMark:'Flag for review',qzPrev:'Previous',qzNext:'Next',qzFinish:'Finish',qzKeep:'Keep answering',
  qzConfirm:'Finish now? {u} question(s) are unanswered.',qzGrid:'Question map',
  qzKeys:'Keyboard: 1–4 (or A–D) pick an option; ← → switch questions.',
  qzScore:'You scored {c} out of {n} ({p}%)',qzUsed:'time used: {t}',
  qzPass:'Passed the mock exam (70% or higher).',qzFail:'Below 70%. Review the weaker domains.',
  qzByDom:'Score by domain',qzDomW:'weight {w}%',qzReview:'Review answers',qzRetry:'Try again',qzBack:'Back to mock exams',
  qzYour:'Your answer',qzRight:'Correct answer',qzBlank:'unanswered',qzDoc:'Red Hat Docs'
},
kinds:{contexto:'Context',problema:'Problem',solucao:'Solution',conceito:'Concept',tradeoff:'Trade-off',resumo:'Summary'},
lv:{beg:'Beginner',int:'Intermediate',adv:'Advanced'},
mods:['Infrastructure Basics','OpenShift Fundamentals','Workloads & Builds','Networking & Exposure','Security, Identity & SCC','Storage, Scale & Platform','Operations & Troubleshooting'],
les:{
linuxbasics:{
  t:'Linux Basics for Infrastructure',
  lede:'Complete beginner guide: Linux Kernel, processes & signals, files & permissions (chmod/chown), cgroups, namespaces, IP/CIDR, ports and DNS.',
  ml:['Layer','Resource','Isolation','In OCP'],
  goals:[['Understand the Linux Kernel role, syscalls and hardware',1],['Master processes, PIDs, systemd and SIGTERM/SIGKILL',2],['Understand files, UID/GID, chmod (755, 644, g=u) and chown',3],['Understand IP, CIDR, TCP Ports, localhost vs 0.0.0.0 and DNS',4],['Understand cgroups (limits/OOMKilled) and namespaces',5]],
  exam:{t:['On EX280 and EX288, errors like Permission Denied or CrashLoopBackOff almost always trace back to chmod/chown issues, ports < 1024 or cgroups (OOMKilled).'],c:['id','ls -la','chmod -R g=u /app/data','ps aux','ss -tulpn','curl -v http://api:8080']},
  steps:[
    {n:'Linux Kernel',h:'The Kernel is the hardware manager',p:['A server is a headless computer made of CPU, RAM, disk (SSD/NVMe) and network card (NIC). No program talks directly to hardware: the Linux Kernel mediates everything.','When an app reads a file or opens a socket, it makes a system call (syscall) to the Kernel. The Kernel schedules CPU time and isolates memory between processes.','In OpenShift, every node runs Red Hat Enterprise Linux CoreOS (RHCOS) — an immutable Linux tuned for containers with SELinux in Enforcing mode.'],key:'Every Linux container still runs on top of the host Linux Kernel. Understanding this demystifies 80% of cloud infrastructure.',m:['Hardware','CPU + RAM','Kernel','RHCOS']},
    {n:'Processes & systemd',h:'Processes, PIDs, systemd and signals (SIGTERM vs SIGKILL)',p:['Every running program becomes a process with a unique PID. The first process started at boot is PID 1 (systemd), which supervises background services (daemons) like sshd, kubelet and crio.','To stop a process gracefully, Linux sends SIGTERM (15) so the app can close connections and flush data. If it ignores it for 30s, Linux sends SIGKILL (9) to kill it immediately.','In Kubernetes and OpenShift, when a Pod is deleted, kubelet sends SIGTERM and waits terminationGracePeriodSeconds (default 30s) before SIGKILL.'],cmd:'ps aux',good:'Use `systemctl status kubelet` and `journalctl -u kubelet` (via `oc debug node/`) to inspect node services.',m:['OS','PID 1..N','SIGTERM/9','systemd']},
    {n:'Files & chmod',h:'Files, UID/GID, chmod and permissions (rwx)',p:['Linux organizes everything under `/`: `/etc` (configs), `/var/log` (logs), `/tmp` (temp files) and `/home` (users). Every file has an Owner (UID) and Group (GID).','Permissions have 3 groups (Owner, Group, Others) with 3 bits each: Read (`r`=4), Write (`w`=2), Execute (`x`=1). Classic examples: `chmod 755 script.sh` and `chmod 644 config.yaml`.','`root` has UID 0 and bypasses checks. For security, OpenShift blocks UID 0 by default and runs containers with a random high UID (e.g. 1000620000) and GID 0. That is why OpenShift Containerfiles run `chgrp -R 0 /path && chmod -R g=u /path` so group 0 inherits owner permissions!'],code:{t:'Containerfile · OpenShift-compatible permissions',b:'RUN mkdir -p /app/data \\\n && chgrp -R 0 /app/data \\\n && chmod -R g=u /app/data\n# Inside Pod (random UID + GID 0):\n# drwxrwxr-x 1 1000620000 root 4096 /app/data'},cmd:'id',warn:'If a folder inside a container is `chmod 700` owned by root, the app fails on OpenShift with "Permission Denied".',m:['Files','UID / GID','chmod 755/g=u','SCC']},
    {n:'IP, CIDR, Ports & DNS',h:'How services talk: IP, CIDR, Ports and DNS',p:['Every machine or Pod gets an IP address. Network ranges use CIDR notation like `10.128.0.0/14` (`/14` defines the network prefix).','On one IP, thousands of apps coexist using TCP/UDP Ports (0–65535). Ports `0–1023` (80 HTTP, 443 HTTPS) require root; OpenShift apps listen on high ports (`8080`, `8443`). Crucial trap: binding to `127.0.0.1` only accepts local Pod traffic; to accept Service traffic, apps must bind to `0.0.0.0`.','DNS translates names (`api.loja-dev.svc.cluster.local`) to Service IPs. Test with `curl -v`, `ss -tulpn` and `nslookup`.'],code:{t:'ss -tulpn & /etc/resolv.conf inside Pod',b:'$ ss -tulpn\ntcp LISTEN 0 128 0.0.0.0:8080 0.0.0.0:* users:(("api",pid=108))\n\n$ cat /etc/resolv.conf\nsearch loja-dev.svc.cluster.local svc.cluster.local cluster.local\nnameserver 172.30.0.10'},cmd:'curl http://api:8080',m:['Network','CIDR + Port','0.0.0.0:8080','Service']},
    {n:'cgroups & namespaces',h:'cgroups and namespaces: the engine behind containers',p:['Two Linux Kernel features power containers without needing a VM:\n1) Namespaces (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`): give the process isolated views of network, filesystem and PIDs.','2) cgroups (Control Groups): enforce resource caps. When you set `resources.limits.memory: 512Mi`, kubelet configures the cgroup; exceeding 512Mi triggers `OOMKilled` (exit code 137).'],code:{t:'YAML · requests vs limits (cgroups v2)',b:'resources:\n  requests:\n    cpu: "100m"      # guaranteed by Scheduler\n    memory: "128Mi"\n  limits:\n    cpu: "500m"      # throttled if exceeded (no kill)\n    memory: "512Mi"  # exceeded = OOMKilled (Exit 137)'},key:'CPU is compressible (cgroup throttles); Memory is incompressible (exceeding limit = OOMKilled).',m:['Kernel','namespaces','cgroups','OOMKilled']},
    {n:'Summary',h:'Map: Linux → OpenShift',p:['Every advanced OpenShift behavior traces directly back to these Linux fundamentals.'],tbl:{h:['Linux Concept','Command / Example','Where it appears in OpenShift'],r:[['Kernel + SELinux','uname -r / getenforce','RHCOS node security'],['PID 1 / SIGTERM','ps aux / kill -15','Graceful Pod shutdown (30s)'],['chmod / UID / GID','chmod -R g=u / chgrp -R 0','restricted-v2 SCC (random UID, GID 0)'],['IP / Port / 0.0.0.0','ss -tulpn / curl -v','containerPort 8080 and Services'],['cgroups / namespaces','limits: cpu/memory','ResourceQuota, LimitRange and OOMKilled']]},m:['Linux Base','Complete','Ready','+Next']}
  ]
},
netproxy:{
  t:'Networking, IPs, Proxies & All API Types',
  lede:'Complete foundation for networking and communication: IPv4/IPv6, CIDR, NAT, DNS, Forward vs Reverse Proxy, HTTP anatomy and all API types (REST, GraphQL, gRPC, WebSocket, SOAP & Events).',
  ml:['Layer','Protocol','Role','In OCP'],
  goals:[['Master public/private IPs, CIDR, NAT and DNS resolution',1],['Distinguish Forward Proxy, Reverse Proxy and Load Balancer',2],['Understand the full anatomy of an HTTP/HTTPS request',3],['Compare REST, GraphQL, gRPC, WebSocket, SOAP and Webhooks',4],['Connect networking, proxies and APIs inside OpenShift',5]],
  exam:{t:['In OpenShift, understanding Reverse Proxy (HAProxy Router), X-Forwarded-For headers, HTTP 502/503 and REST/WebSocket APIs solves half of all networking issues.'],c:['ip addr','nslookup api.loja-dev.svc.cluster.local','curl -v http://api:8080','oc get --raw /api/v1/namespaces']},
  steps:[
    {n:'IP, CIDR, NAT & DNS',h:'Network addressing: IP, CIDR, NAT and DNS',p:['Every machine, Pod or router needs an IP address. IPv4 uses 4 octets (`192.168.1.10`); IPv6 uses 128 bits (`2001:db8::1`).','Corporate networks and clusters use private IPs (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) not routable on the public internet. To reach the internet, routers perform NAT/SNAT (translating private IP to public IP).','CIDR notation defines network size: `/24` has 256 addresses; `/14` (OpenShift default Pod CIDR: `10.128.0.0/14`) holds over 260,000 IPs. DNS works like a phonebook: it translates `api.loja.com` into an IP before any packet travels.'],cmd:'ip addr',key:'127.0.0.1 (localhost) talks only to itself; 0.0.0.0 listens on all NICs; 10.128.x.x is the internal Pod network.',m:['IPv4/IPv6','CIDR + NAT','DNS :53','OVN-K8s']},
    {n:'Proxies & LB',h:'Forward Proxy vs Reverse Proxy vs Load Balancer',p:['A Proxy is an intermediary speaking on behalf of someone else.\n• Forward Proxy (outbound): sits in front of CLIENTS. Enterprises route outbound internet through it (`HTTP_PROXY` / `HTTPS_PROXY`) to filter and audit traffic.\n• Reverse Proxy (inbound): sits in front of SERVERS. Users think they talk to the API, but the Reverse Proxy (e.g. NGINX, HAProxy) handles TLS termination, caching and hides internal IPs.','A Load Balancer distributes connections across replicas: L4 (fast TCP/IP without reading HTTP) or L7 (reads URL, Host and HTTP Headers).'],code:{t:'OpenShift Proxy CR · Corporate Proxy',b:'apiVersion: config.openshift.io/v1\nkind: Proxy\nmetadata: { name: cluster }\nspec:\n  httpProxy: http://proxy.corp.local:3128\n  httpsProxy: http://proxy.corp.local:3128\n  noProxy: .cluster.local,.svc,10.128.0.0/14,172.30.0.0/16'},key:'In OpenShift, the HAProxy Router is an L7 Reverse Proxy: it reads the Host (e.g. loja.apps.cluster.com), terminates Edge TLS and routes to the right Pod.',m:['Intermediary','Forward × Reverse','L4 / L7','HAProxy Router']},
    {n:'HTTP Request',h:'Anatomy of an HTTP/HTTPS request and response',p:['Every web call follows a standard envelope:\n1) Request: Method (`GET` read, `POST` create, `PUT/PATCH` update, `DELETE` remove) + URL/Path (`/v1/orders?status=open`) + Headers (`Host`, `Authorization: Bearer <token>`, `Content-Type: application/json`, `X-Forwarded-For`) + optional Body (JSON).','2) Response: Status Code + Headers + Body.\n• `2xx` (200 OK, 201 Created): success.\n• `3xx` (301/302): redirect.\n• `4xx` (401 Unauthenticated, 403 RBAC Forbidden, 404 Not Found): client error.\n• `5xx` (502 Bad Gateway, 503 Service Unavailable — classic when OpenShift has 0 Endpoints): server/network error.'],code:{t:'Real HTTP/1.1 Request & Response',b:'POST /api/v1/orders HTTP/1.1\nHost: loja.apps.cluster.com\nAuthorization: Bearer eyJhbGciOiJSUzI1NiIs...\nContent-Type: application/json\n\n{"sku":"OCP-418","qty":2}\n\n--- Response ---\nHTTP/1.1 201 Created\n{"id":"ord-901","status":"created"}'},cmd:'curl -v http://api:8080',m:['HTTP/HTTPS','Method + Header','2xx/4xx/5xx','JSON']},
    {n:'API Types',h:'All major API types in modern infrastructure',p:['REST is not the only API! Each protocol solves a specific need:\n• REST (HTTP + JSON/YAML): resource URLs + HTTP verbs (`GET /pods`). Simple, universal — powers Kubernetes and OpenShift APIs.\n• GraphQL: single endpoint (`/graphql`) where clients request exact JSON fields (reduces over-fetching on mobile).\n• gRPC: HTTP/2 + Protobuf (ultra-fast binary with `.proto` contracts). Used by microservices, `etcd` and `CRI-O`.','• WebSocket (`ws://` / `wss://`): persistent bidirectional tunnel for real-time messaging (powers `oc exec`, `oc rsh`, log streaming and chats).\n• SOAP: legacy enterprise standard using strict XML and WSDL contracts.\n• Webhooks & Event-Driven: instead of polling, systems push a `POST` Webhook or publish events to a broker (Kafka, MQTT).'],code:{t:'REST vs GraphQL vs gRPC (.proto) vs WebSocket',b:'# REST:       GET /api/v1/namespaces/loja/pods\n# GraphQL:    POST /graphql { query: "{ pod(name:\\"api\\") { ip status } }" }\n# gRPC:       service PodSvc { rpc Watch(Req) returns (stream PodEvent); }\n# WebSocket:  GET /exec HTTP/1.1 -> Upgrade: websocket (101 Switching)'},m:['REST/GraphQL','gRPC/WS','SOAP/Events','Multi-protocol']},
    {n:'Flow in OCP',h:'From user request to API Server and Pods',p:['When a user opens `https://loja.apps.cluster.com/api/orders`, the full path is: DNS → External Load Balancer → HAProxy Router (Reverse Proxy TLS) → OVN-Kubernetes → Service (`ClusterIP`) → Pod (`0.0.0.0:8080`).','Meanwhile, when you run `oc get pods` or `oc exec`, `oc` sends a REST (`GET`) or WebSocket (`SPDY/WS`) request with a Bearer Token to the API Server on port `6443`, which talks to `etcd` over gRPC.'],cmd:'oc get --raw /api/v1/namespaces',m:['End-to-end','Router + Service','API :6443','etcd gRPC']},
    {n:'Summary',h:'Complete map: Networking, Proxies & APIs',p:['With this networking and protocol foundation, you understand every layer underneath Services, Routes, corporate proxies and API Server calls.'],tbl:{h:['Type / Layer','Protocol / Standard','Primary Use','OpenShift Example'],r:[['REST API','HTTP/1.1 or 2 + JSON','Web resource CRUD','API Server (/api/v1, /apis)'],['gRPC','HTTP/2 + Protobuf','Low-latency internal RPC','etcd, CRI-O and Service Mesh'],['GraphQL','HTTP POST /graphql','Flexible frontend queries','BFF/Mobile apps on cluster'],['WebSocket','wss:// bidirectional','Real-time / terminal','oc exec, oc logs -f, Web Console'],['SOAP / XML','HTTP + WSDL/XML','Legacy/banking systems','Enterprise integrations via Route'],['Reverse Proxy','HTTP/TLS L7','Terminate TLS & route','HAProxy Router (Ingress/Route)']]},m:['Net + API','Leveled','Complete','+Next']}
  ]
},
containers:{
  t:'What is a Container & Image?',
  lede:'From "works on my machine" to OCI images, cgroups, namespaces, CRI-O and Registries.',
  ml:['Concept','Size','Boot','Location'],
  goals:[['Understand why containers were invented',1],['Distinguish Image (recipe) from Container (running)',2],['Know how namespaces and cgroups isolate a container',3],['Compare Container vs Virtual Machine',4]],
  exam:{t:['In OpenShift 4, CRI-O pulls images and runs containers on worker nodes (not the Docker Daemon).'],c:['crictl ps']},
  examD:{t:['On EX288 you build images with UBI + S2I/Dockerfile and push to the Internal Registry.'],c:['oc get is']},
  steps:[
    {n:'The problem',h:'“Works on my machine!”',p:['You write a Python 3.11 API on your laptop. When you copy the code to production, the server has Python 3.8 and older libraries. The app crashes.','Installing dependencies directly on servers causes conflicts when two apps need different versions of the same library.'],warn:'Shared dependencies on a single server are a recipe for production outages.',m:['Bare code','—','—','!Breaks']},
    {n:'OCI Image',h:'Image: the frozen layered recipe',p:['A container image (OCI standard) packages everything the app needs into one immutable layered file: minimal base OS (e.g. Red Hat UBI) + runtime/libraries + your code.','An image is read-only and static — like a frozen recipe or ready-to-run installer.'],code:{t:'Containerfile · Red Hat UBI 9 + Non-Root (8080)',b:'FROM registry.access.redhat.com/ubi9/python-311:latest\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN chgrp -R 0 /app && chmod -R g=u /app\nUSER 1001\nEXPOSE 8080\nCMD ["gunicorn", "-b", "0.0.0.0:8080", "app:app"]'},key:'Build the image once and it runs identically on your laptop, staging and OpenShift.',m:['Image','~50–200 MB','Static','Registry']},
    {n:'Container',h:'Container: the running image on Linux',p:['When you start an image, Linux creates an isolated process called a Container. Three Kernel features make it work:','1) Namespaces: give the app its own view of disk, network and processes. 2) cgroups: cap CPU and RAM usage. 3) SELinux: blocks access to other containers.'],cmd:'crictl ps',m:['Container','~50 MB','< 1 second','Worker']},
    {n:'Container vs VM',h:'A Container is NOT a Virtual Machine',p:['A VM boots a full Kernel and OS (taking tens of seconds and gigabytes of RAM). A container shares the host Linux Kernel and isolates just the app.'],tbl:{h:['Feature','Virtual Machine (VM)','Container'],r:[['Operating System','Full OS per VM','Shares host Kernel'],['Typical size','Several GBs','Tens of MBs'],['Boot time','30s to minutes','Milliseconds to 1s'],['Density per server','Tens','Hundreds']]},m:['Comparison','MBs vs GBs','< 1s','+Efficient']},
    {n:'Registry & CRI-O',h:'Registry: the image supermarket',p:['Where are images stored so any server can pull them? In a Registry (like Quay.io, Docker Hub, registry.redhat.io or OpenShift Internal Registry).','On OpenShift workers, the CRI-O runtime pulls the image and starts the container.'],m:['Registry','OCI','< 1s','Quay / OCP']},
    {n:'Summary',h:'Summary: Image → Registry → Container',p:['Package your app into an Image, push to a Registry, and CRI-O turns it into an isolated Container on any server.'],m:['Flow','Lightweight','Fast','+Ready']}
  ]
},
podsandworkers:{
  t:'What is a Pod, Worker & Node?',
  lede:'Why Kubernetes does not manage bare containers, what lives inside a Pod, and the role of Worker nodes.',
  ml:['Element','Analogy','Own IP?','Lifespan'],
  goals:[['Understand what a Node and a Worker are',1],['Understand why Pods wrap Containers',2],['Distinguish single-container vs multi-container Pods',3],['Understand why Pods are disposable',4]],
  exam:{t:['In the exam, commands like oc get pods -o wide show which Worker each Pod runs on and its IP address.'],c:['oc get nodes','oc get pods -o wide']},
  steps:[
    {n:'Node / Worker',h:'Node and Worker: the machines running everything',p:['A cluster is a group of networked computers. Each machine is called a Node.','The nodes where user applications actually run are Workers. They provide CPU, RAM and disk for containers.'],cmd:'oc get nodes',m:['Worker','Building','Host IP','Durable']},
    {n:'What is a Pod',h:'Pod: the container’s apartment',p:['Kubernetes and OpenShift never schedule bare containers — they always wrap them in a shell called a Pod.','A Pod is the smallest unit in Kubernetes: it gives the container its own cluster IP, mounted storage and security rules (SCC).'],cmd:'oc get pods -o wide',key:'Think of it like this: Container = resident; Pod = apartment with its own IP; Worker = the building.',m:['Pod','Apartment','10.128.0.14','Ephemeral']},
    {n:'1 or + containers',h:'When does a Pod have more than 1 container?',p:['90% of the time, 1 Pod = 1 Container. Sometimes a helper container must share the same apartment (same localhost IP and folder):','• initContainer: runs and finishes before the main app (e.g. wait for DB).\n• sidecar: runs alongside the app (e.g. ship logs to Loki).'],m:['Multi-container','Roommates','localhost','Ephemeral']},
    {n:'Ephemeral Pods',h:'Pods are disposable (never rely on a Pod IP)',p:['If a Pod crashes or a Worker reboots, Kubernetes does NOT repair the old Pod: it deletes it and creates a brand-new Pod with a new name and new IP.','That is why no app should hardcode a Pod IP — always use a Service (which gives a stable name and IP).'],warn:'Data saved only inside the container disappears when the Pod is recreated. Use a PVC for persistence.',m:['Disposable','Cattle','IP changes','!Ephemeral']},
    {n:'Summary',h:'Summary: Worker × Pod × Container',p:['The Worker is the physical/VM machine; the Pod is the network/volume wrapper managed by the cluster; the Container is your running app process.'],tbl:{h:['Piece','What it is','Analogy'],r:[['Worker (Node)','Machine with CPU/RAM/RHCOS','The building'],['Pod','Smallest K8s unit (IP + volumes)','The apartment'],['Container','Isolated process running the image','The resident']]},m:['3 levels','Clear','Ready','+Mastered']}
  ]
},
planes:{
  t:'Control Plane vs Data Plane',
  lede:'The foundational architecture of every modern cluster: who makes decisions (Control Plane) vs who executes and serves users (Data Plane).',
  ml:['Plane','Role','Components','If it fails…'],
  goals:[['Separate Control Plane (brain) from Data Plane (muscles)',1],['Know the 4 pillars of the Control Plane',2],['Know the Data Plane components on Workers',3],['Understand the impact when either plane fails',4]],
  exam:{t:['On EX280, oc get co checks Control Plane operators and oc get nodes checks Master and Worker nodes.'],c:['oc get co','oc get nodes']},
  steps:[
    {n:'Two Planes',h:'Why separate Management from Execution?',p:['In a restaurant, the manager takes orders and coordinates staff; cooks prepare the dishes. Mixing pans onto the order desk causes chaos.','Every Kubernetes/OpenShift cluster splits into two planes: Control Plane (decides and watches) and Data Plane (runs apps and serves user traffic).'],key:'Control Plane = brain / decisions. Data Plane = muscles / execution and traffic.',m:['Architecture','Decision × Action','2 planes','Separated']},
    {n:'Control Plane',h:'Control Plane: the 4 brain components',p:['Runs on Master nodes and never runs user workloads:','• API Server: the single front door for every oc/kubectl command.\n• etcd: key-value database storing the official cluster state.\n• Scheduler: picks which Worker runs a new Pod.\n• Controller Manager: compares desired × actual and fixes diffs.'],cmd:'oc get co',m:['Control Plane','Decides & watches','API/etcd/Sched','No changes']},
    {n:'Data Plane',h:'Data Plane: where users and apps live',p:['Consists of Worker nodes and the network/ingress layer:','• kubelet: agent on each Worker keeping Pods running.\n• CRI-O: runs the containers.\n• OVN-Kubernetes: connects Pods across Workers.\n• HAProxy Router: receives user HTTP/HTTPS traffic and routes to Pods.'],cmd:'oc get pods',m:['Data Plane','Runs & serves','Workers + Router','App down']},
    {n:'What if it fails?',h:'Trade-off: what if the Control Plane goes down?',p:['If the API Server or entire Control Plane stops for a few minutes, Pods already running on the Data Plane KEEP serving users normally!','What stops is the ability to change the cluster: you cannot run oc apply, scale or recreate a crashed Pod until Control Plane recovers.'],warn:'That is why production OpenShift Control Planes always run across 3 Master nodes (High Availability).',m:['!CP down','App stays up','Data Plane OK','No scaling']},
    {n:'Summary',h:'Summary: Control Plane × Data Plane',p:['Understanding this split explains why oc commands talk to the API Server while end users talk to the Router and Workers.'],tbl:{h:['Plane','Where it runs','Core components','Role'],r:[['Control Plane','Master nodes','API Server, etcd, Scheduler, Controllers','Orchestrate and store state'],['Data Plane','Worker nodes','kubelet, CRI-O, OVN-K8s, HAProxy Router','Run containers and serve traffic']]},m:['2 planes','Complete','HA 3 Masters','+Clear']}
  ]
},
yamlapi:{
  t:'YAML, API & Declarative State',
  lede:'Why we write YAML files, what the OpenShift API is, and how the declarative model keeps everything running.',
  ml:['Format','Model','Target','Reconciliation'],
  goals:[['Understand what an API is in OpenShift',1],['Distinguish Imperative vs Declarative mode',2],['Read any YAML without fear (apiVersion, kind, metadata, spec)',3],['Follow the oc apply → API → etcd → Controllers flow',4]],
  exam:{t:['In the exam you combine both worlds: generate YAML fast with --dry-run=client -o yaml, tweak fields and apply with oc apply -f.'],c:['oc whoami','oc create deploy api --image=nginx --dry-run=client -o yaml','oc apply -f deployment.yaml']},
  steps:[
    {n:'What is an API',h:'API: the waiter between you and the cluster',p:['API (Application Programming Interface) is a communication contract. When you run `oc get pods`, the `oc` CLI sends an HTTPS request to the API Server and gets JSON back.','The Web Console, the `oc` CLI and Operators all talk to the exact same API.'],cmd:'oc whoami',m:['JSON / HTTP','Contract','API Server','Automated']},
    {n:'Imperative vs Declarative',h:'Giving orders (Imperative) vs Describing the goal (Declarative)',p:['• Imperative: step-by-step commands ("start 1 container now, then another"). If something crashes later, nobody remembers the steps.\n• Declarative: you submit a file stating the desired end state ("I want 3 replicas of api:1.0"). The cluster chases that state forever.'],key:'Quick commands like `oc new-app` or `oc expose` are great for speed, but in production everything becomes declarative YAML in Git.',m:['YAML','Declarative','Desired state','+Reliable']},
    {n:'YAML Anatomy',h:'Reading any YAML in 4 blocks',p:['YAML is just structured text using spaces for indentation (never Tab!). Every Kubernetes/OpenShift manifest has 4 main blocks:','1) apiVersion: API group/version (e.g. apps/v1).\n2) kind: object type (Deployment, Route, Service).\n3) metadata: name, Project (namespace) and labels.\n4) spec: what you want it to do (replicas, image, ports, probes, security).'],code:{t:'Hardened Deployment · Production + SCC restricted-v2',b:'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\n  namespace: loja-dev\nspec:\n  replicas: 2\n  selector: { matchLabels: { app: api } }\n  template:\n    metadata: { labels: { app: api } }\n    spec:\n      containers:\n      - name: api\n        image: quay.io/org/api:1.0\n        ports: [{ containerPort: 8080 }]\n        securityContext:\n          allowPrivilegeEscalation: false\n          runAsNonRoot: true\n          capabilities: { drop: ["ALL"] }'},m:['YAML','4 blocks','Spaces (2)','Standard']},
    {n:'oc apply',h:'From your YAML file to running Pods',p:['When you run `oc apply -f deployment.yaml`, `oc` sends the YAML to the API Server, which checks permissions (RBAC/SCC), writes the desired state to `etcd`, and Controllers spawn Pods on Workers.'],cmd:'oc apply -f deployment.yaml',m:['YAML','oc apply','API + etcd','+Reconciled']},
    {n:'Summary',h:'Summary: YAML + API + Reconciliation',p:['YAML is the language of desired state; the API is the single entry door; Controllers ensure reality never drifts from your YAML.'],tbl:{h:['YAML Block','Purpose','Example'],r:[['apiVersion','API group and version','apps/v1 or route.openshift.io/v1'],['kind','Object type','Deployment, Service, Route'],['metadata','Identity and labels','name: api, namespace: loja-dev'],['spec','Desired configuration','replicas: 3, image: quay.io/org/api:1.0']]},m:['YAML','API','Declarative','+Ready']}
  ]
},
intro:{
  t:'Why OpenShift?',
  lede:'From plain Kubernetes to a complete enterprise-ready container platform: what OpenShift adds.',
  ml:['Users','Nodes','Platform','Operated by'],
  goals:[['Understand the relationship between Kubernetes and OpenShift',1],['See the gaps of running bare Kubernetes in production',2],['Learn OpenShift pillars (RHCOS, CRI-O, Router, OLM)',3],['Follow the flow from oc new-app to a Route',4]],
  exam:{t:['EX280 requires fluency with the oc CLI and OpenShift-specific resources built on top of Kubernetes.'],c:['oc version','oc get clusterversion']},
  examD:{t:['On EX288 you use oc new-app, BuildConfigs, ImageStreams and Routes to ship apps fast.'],c:['oc new-app','oc status']},
  steps:[
    {n:'One server',h:'Everything starts on a single server',p:['At first, your store runs on one Linux server. Each visitor triggers an HTTP request.','If that server fails or traffic spikes, the application goes down.'],m:['100','1','Manual','You']},
    {n:'Scale & chaos',h:'Multiple servers, but who orchestrates?',p:['You spread containers across nodes. When worker-1 crashes, something must reschedule containers and roll out updates without downtime.','Plain Kubernetes solves basic orchestration, but leaves out an integrated registry, out-of-the-box ingress, enterprise auth and OS-level node updates.'],warn:'Running bare Kubernetes requires integrating dozens of external tools yourself.',m:['12k','!2/3','Bare K8s','Scripts']},
    {n:'OpenShift',h:'OpenShift = Kubernetes + Enterprise Platform',p:['Red Hat OpenShift Container Platform (OCP) builds on certified Kubernetes and bundles everything needed for production: Red Hat Enterprise Linux CoreOS (RHCOS), CRI-O, OVN-Kubernetes, integrated OAuth, HAProxy Router, internal Registry and OLM (Operators).','Everything is managed declaratively and upgraded together via ClusterOperators.'],key:'You do not just install an orchestrator; you operate a full platform managed by Operators.',m:['12k','3','OCP 4.x','+Operators']},
    {n:'Git to URL',h:'oc new-app: from source code to URL in minutes',p:['With a single oc new-app command, OpenShift creates a BuildConfig (to build the image), ImageStream, Deployment, Service and lets you expose it via a Route.'],cmd:'oc new-app https://github.com/org/store',m:['12k','3','S2I + Route','+oc CLI']},
    {n:'Summary',h:'Summary: the complete picture',p:['Users enter through the Router (Route), traffic flows to Pods on RHCOS workers, and the Control Plane + Operators keep the cluster healthy and secure by default.'],m:['12k','3','Full Stack','+OpenShift']}
  ]
},
layers:{
  t:'Layers: Linux → Containers → Kubernetes → OpenShift',
  lede:'Understand what each layer of the stack solves, from the Linux kernel up to OpenShift enterprise capabilities.',
  ml:['Layer','Isolation','Unit','In OCP'],
  goals:[['Understand cgroups, namespaces and SELinux on Linux',1],['See how CRI-O runs OCI images',2],['Separate Kubernetes core from the OpenShift platform',4]],
  exam:{t:['On EX280, knowing RHCOS uses CRI-O and SELinux helps diagnose permissions and logs via oc debug node/.'],c:['crictl ps','oc get co']},
  steps:[
    {n:'Linux / RHCOS',h:'Layer 1: Linux Kernel (cgroups, namespaces, SELinux)',p:['Every container is still a Linux process. Namespaces isolate what it sees (PID, network, filesystem), cgroups cap CPU/memory, and SELinux protects the host against escapes.','In OpenShift, nodes run RHCOS (Red Hat Enterprise Linux CoreOS), an immutable OS managed by the cluster.'],m:['Linux','Namespaces','Process','RHCOS']},
    {n:'CRI-O',h:'Layer 2: Container Runtime (CRI-O) & OCI Images',p:['CRI-O pulls OCI (Open Container Initiative) images and runs lightweight containers directly via Kubernetes CRI, without needing the Docker daemon.'],cmd:'crictl ps',m:['Runtime','OCI','Container','CRI-O']},
    {n:'Kubernetes Core',h:'Layer 3: Kubernetes Orchestration',p:['On top of the runtime sits Kubernetes: kubelet, kube-apiserver, etcd, scheduler and controllers. Pods, ReplicaSets, Deployments, Services and PVCs live here.'],cmd:'oc get deploy,svc',m:['Kubernetes','Pod / NS','Pod / Deploy','K8s v1.31']},
    {n:'OCP Platform',h:'Layer 4: OpenShift Enterprise Layer',p:['OpenShift adds everything needed for production: HAProxy Router (Routes), OVN-Kubernetes, integrated OAuth, SCC (secure by default), S2I/BuildConfigs, Internal Registry, OLM (Operators) and MachineConfigOperator.'],cmd:'oc get co,route,scc',m:['OpenShift','Project / SCC','Route / OLM','OCP 4.18']},
    {n:'Summary',h:'Summary of the 4 layers',p:['Each layer abstracts the one below to give developers speed and administrators control.'],tbl:{h:['Layer','What it provides','Example in OCP'],r:[['Linux / RHCOS','cgroups, namespaces, SELinux','MachineConfigPool'],['CRI-O','Running OCI images','crictl / Podman'],['Kubernetes','Pods, Deployments, Services, PVC','kube-apiserver / etcd'],['OpenShift','Routes, SCC, OAuth, S2I, OLM','oc CLI / Web Console']]},m:['4 layers','End-to-End','Platform','+Complete']}
  ]
},
abstractions:{
  t:'Kubernetes vs OpenShift: Practical Abstractions',
  lede:'From Namespace to Project, Ingress to Route, PSS to SCC: what changes in practice and why OpenShift extends Kubernetes.',
  ml:['Kubernetes','OpenShift','Difference','Command'],
  goals:[['Compare Namespace vs Project and Ingress vs Route',1],['Understand Pod Security Standards vs SCC',3],['See how S2I and ImageStreams simplify builds',4]],
  exam:{t:['EX280 tests OpenShift abstractions directly: Project, Route (Edge/Passthrough/Re-encrypt), OAuth and SCC.'],c:['oc new-project loja','oc expose svc/web','oc get scc']},
  examD:{t:['On EX288, ImageStreams and S2I BuildConfigs automate the build-and-rollout loop.'],c:['oc new-app https://github.com/org/api']},
  steps:[
    {n:'Namespace → Project',h:'Namespace (K8s) vs Project (OpenShift)',p:['In Kubernetes, a Namespace is just a logical grouping. In OpenShift, a Project is a Namespace with governance: owner annotations, an automatic SCC UID range and a default template (ProjectRequest).'],cmd:'oc new-project loja',m:['Namespace','Project','UID Range + RBAC','oc new-project']},
    {n:'Ingress → Route',h:'Ingress (K8s) vs Route (OpenShift)',p:['While Kubernetes Ingress requires installing a separate Ingress Controller, OpenShift ships with HAProxy Router and the Route resource (HTTP, Edge, Passthrough, Re-encrypt and Canary weights).'],cmd:'oc expose svc/web',m:['Ingress','Route','HAProxy + Canary','oc expose']},
    {n:'PSS → SCC',h:'Pod Security Standards vs SCC',p:['OpenShift introduced Security Context Constraints (SCC) before Kubernetes Pod Security Standards. By default (restricted-v2), containers run with an arbitrary UID and no root.'],cmd:'oc get scc',m:['PSS','SCC','restricted-v2','oc get scc']},
    {n:'Docker → S2I',h:'External build vs S2I BuildConfig + ImageStream',p:['In bare K8s you build images outside the cluster. In OpenShift, BuildConfigs (S2I or Docker) build inside the cluster and update ImageStreams to trigger rollouts automatically.'],cmd:'oc new-app https://github.com/org/api',m:['External CI','S2I + IS','Auto trigger','oc new-app']},
    {n:'Summary',h:'K8s × OpenShift equivalence table',p:['Every standard Kubernetes object works in OpenShift (kubectl and oc are compatible), while OpenShift abstractions accelerate operations and security.'],tbl:{h:['Concept','Kubernetes','OpenShift'],r:[['Isolation','Namespace','Project (+ quotas/UIDs)'],['HTTP/S Exposure','Ingress / Gateway','Route (Edge/Pass/Re-enc)'],['Pod Security','Pod Security Standards','SCC (restricted-v2 / anyuid)'],['Image Build','External','BuildConfig (S2I) + ImageStream'],['Node Upgrades','Manual / kubeadm','MachineConfigOperator (RHCOS)']]},m:['K8s 100%','+OCP','Equivalence','+Ready']}
  ]
},
api:{
  t:'OpenShift API, GVK & Admission Pipeline',
  lede:'How the OpenShift API organizes resources into Group/Version/Kind, how to query schemas with oc explain, and the path to etcd.',
  ml:['API Group','Validation','Storage','Tool'],
  goals:[['Understand Group, Version and Kind (GVK)',1],['Use oc api-resources and oc explain in the exam',2],['Follow the AuthN → RBAC → Mutating → Validating/SCC pipeline',3],['Spot deprecated APIs (e.g. DeploymentConfig)',4]],
  exam:{t:['oc api-resources and oc explain save huge time on EX280 and EX288 to check apiVersion and YAML fields without leaving the terminal.'],c:['oc api-resources','oc explain route.spec.tls']},
  steps:[
    {n:'GVK',h:'Group, Version, Kind (GVK) and REST paths',p:['Every API object has an `apiVersion` (Group/Version) and a `kind`. Core Kubernetes objects (`Pod`, `Service`, `Secret`) live under `/api/v1`; workloads live under `/apis/apps/v1`; OpenShift-native objects live under `/apis/route.openshift.io/v1` and `/apis/config.openshift.io/v1`.','You can even query the raw REST endpoint directly via `oc get --raw /apis/route.openshift.io/v1` to inspect the exact JSON returned by the API Server.'],code:{t:'OpenShift API REST Paths',b:'/api/v1/namespaces/store-dev/pods            # core v1\n/apis/apps/v1/namespaces/store-dev/deployments\n/apis/route.openshift.io/v1/namespaces/store-dev/routes'},cmd:'oc api-resources',m:['apps / ocp','REST / JSON','GVK','oc api-resources']},
    {n:'oc explain',h:'oc explain: built-in terminal docs',p:['Forgot the exact TLS field name on a Route or probe field on a Pod? oc explain route.spec.tls queries the OpenAPI schema straight from the API Server.'],code:{t:'Inspecting OpenAPI Schema in the Terminal',b:'oc explain route.spec.tls --recursive\noc explain deployment.spec.template.spec.containers.livenessProbe'},cmd:'oc explain route.spec.tls',key:'Use --recursive to view the entire field tree of any resource.',m:['OpenAPI','Schema','Documented','oc explain']},
    {n:'Admission',h:'Admission Pipeline to etcd',p:['Before persisting an object in etcd, the API Server runs the request through: 1) Authentication (OAuth), 2) Authorization (RBAC), 3) Mutating Webhooks (injecting UIDs/defaults), 4) Validating Webhooks + SCC.'],m:['API Server','4 gates','etcd','+Validated']},
    {n:'Deprecations',h:'API Deprecations: DeploymentConfig → Deployment',p:['In OpenShift 4, the legacy DeploymentConfig (apps.openshift.io/v1) is deprecated in favor of standard Kubernetes apps/v1 Deployment.'],warn:'On current exams (OCP 4.14+), always prefer kind: Deployment (apps/v1) for new workloads.',m:['!Deprecated','apps/v1','—','+Modern']},
    {n:'Summary',h:'Summary of Core API Groups',p:['Knowing the core API groups makes reading any YAML manifest or admission error much faster.'],tbl:{h:['Group (apiVersion)','Common resources','Where used'],r:[['v1 (core)','Pod, Service, Secret, ConfigMap, PVC','Every cluster'],['apps/v1','Deployment, StatefulSet, DaemonSet','Workloads'],['route.openshift.io/v1','Route','HTTP/TLS exposure'],['config.openshift.io/v1','OAuth, Project, Ingress, ClusterVersion','Cluster config (EX280)'],['operators.coreos.com/v1alpha1','Subscription, CSV','OLM (EX380)']]},m:['5 groups','Validated','etcd','+Mastered']}
  ]
},
cluster:{
  t:'OpenShift Cluster Architecture',
  lede:'Control plane, RHCOS workers, ClusterOperators (co) and MachineConfigPools (mcp): how OCP stays healthy.',
  ml:['Nodes','ClusterOperators','Focus','State'],
  goals:[['Identify Control Plane and RHCOS Workers',1],['Inspect platform health with oc get co',2],['Understand MachineConfigPools (oc get mcp)',3],['Know CRI-O and node components',4]],
  exam:{t:['Always run oc get co and oc get mcp after changing cluster-wide configs (OAuth, Ingress, MachineConfig).','If any ClusterOperator shows Degraded=True, inspect logs in its namespace.'],c:['oc get co','oc get mcp','oc get nodes']},
  examS:{t:['On EX380, node automation relies directly on MachineConfig and MachineConfigPool.'],c:['oc describe mcp worker']},
  steps:[
    {n:'Nodes',h:'Control Plane and RHCOS Workers',p:['An OpenShift cluster has control plane nodes (masters) and worker nodes running Red Hat Enterprise Linux CoreOS (RHCOS), an immutable OS managed by the cluster itself.','The oc CLI always talks to kube-apiserver.'],cmd:'oc get nodes',m:['3+3','—','Nodes','+Ready']},
    {n:'ClusterOperators',h:'oc get co: platform health',p:['Every OpenShift subsystem (authentication, ingress, dns, network, storage) is managed by a ClusterOperator.','oc get co reports three vital columns: AVAILABLE, PROGRESSING and DEGRADED.'],cmd:'oc get co',key:'On EX280, AVAILABLE=True, PROGRESSING=False and DEGRADED=False means the component is 100% healthy.',m:['3+3','30+','co','+Available']},
    {n:'MachineConfigPool',h:'MachineConfigPool: OS managed via API',p:['You never SSH to edit /etc/sysctl.conf or chrony.conf on nodes. You declare a MachineConfig object in the API.','MachineConfigPool (master or worker) renders those configs and performs a rolling reboot of nodes one by one.'],code:{t:'MachineConfig · Configuring RHCOS via API',b:'apiVersion: machineconfiguration.openshift.io/v1\nkind: MachineConfig\nmetadata:\n  name: 99-worker-chrony\n  labels: { machineconfiguration.openshift.io/role: worker }\nspec:\n  config:\n    ignition: { version: 3.4.0 }'},cmd:'oc get mcp',m:['3+3','—','MCP','+Updated']},
    {n:'CRI-O',h:'CRI-O: lightweight runtime built for Kubernetes',p:['Instead of the traditional Docker engine, OpenShift uses CRI-O as its default container runtime, purpose-built for Kubernetes CRI and integrated with SELinux.'],cmd:'oc get pods -n openshift-apiserver',m:['3+3','—','CRI-O','+Running']},
    {n:'Summary',h:'Architecture summary',p:['Control Plane orchestrates Kubernetes + ClusterOperators; MachineConfigOperator manages RHCOS on nodes; CRI-O runs containers inside Pods.'],m:['3+3','30+','Cluster','+Healthy']}
  ]
},
projects:{
  t:'Projects, Namespaces & oc new-app',
  lede:'How OpenShift isolates teams and apps with Projects and speeds up deployments with oc new-app.',
  ml:['Project','Context','Resources','Access'],
  goals:[['Distinguish OpenShift Project from Kubernetes Namespace',1],['Switch contexts with oc project',2],['Inspect topology with oc status',3]],
  exam:{t:['oc new-project automatically grants admin to the creator and switches your active context.','Always verify your current Project with oc project -q before creating resources.'],c:['oc new-project store-dev','oc project -q','oc status']},
  examD:{t:['Use oc new-app to scaffold Deployment + Service quickly from an image or Git repo.'],c:['oc new-app --name=api quay.io/org/api:1.0']},
  steps:[
    {n:'oc new-project',h:'Project = Namespace with governance',p:['In OpenShift, a Project is a Kubernetes Namespace with extra annotations (displayName, description, SCC UID range) and automatic permissions for its creator.'],cmd:'oc new-project loja-dev',m:['loja-dev','active','—','admin']},
    {n:'Isolation',h:'Active context and multi-tenancy',p:['A user can have admin access in loja-dev and zero access in loja-prod. oc projects lists all projects visible to you.'],cmd:'oc projects',m:['loja-dev','switchable','isolated','RBAC']},
    {n:'Project Template',h:'Default template with LimitRange and Quota',p:['On EX280, you can customize the Project Template in openshift-config (project-request) so every new oc new-project automatically gets LimitRange and ResourceQuota.'],code:{t:'Enabling Custom Project Template (EX280)',b:'oc adm create-bootstrap-project-template -o yaml > tmpl.yaml\noc apply -f tmpl.yaml -n openshift-config\noc patch project.config.openshift.io/cluster --type=merge \\\n  -p \'{"spec":{"projectRequestTemplate":{"name":"project-request"}}}\''},cmd:'oc adm create-bootstrap-project-template -o yaml',key:'Reference the template in project.config.openshift.io/cluster (spec.projectRequestTemplate.name).',m:['loja-dev','active','LimitRange','+Auto']},
    {n:'oc status',h:'oc status: Project X-ray',p:['oc status summarizes Deployments, Services, Routes, BuildConfigs and potential issues in the current Project in seconds.'],cmd:'oc status',key:'Great first command when entering an unfamiliar Project during the exam.',m:['loja-dev','active','svc + route','+ok']},
    {n:'Summary',h:'Summary: organizing environments',p:['Use separate Projects for dev, qa and prod or per team/domain. Each Project gets its own security UID range and quotas.'],m:['3 projects','active','isolated','+ok']}
  ]
},
builds:{
  t:'S2I, BuildConfigs & ImageStreams',
  lede:'Building container images directly from source code inside the cluster with Source-to-Image (S2I) and ImageStreams.',
  ml:['Strategy','Build','Registry','Trigger'],
  goals:[['Understand Source-to-Image (S2I)',1],['Monitor BuildConfigs and build logs',2],['Use ImageStreams to trigger automatic rollouts',3]],
  examD:{t:['EX288 heavily tests BuildConfig, S2I, ImageStreamTag and build troubleshooting via oc logs bc/<name>.'],c:['oc new-app python:3.11~https://github.com/org/api','oc start-build api --follow','oc logs bc/api']},
  steps:[
    {n:'S2I',h:'Source-to-Image (S2I): no Dockerfile needed',p:['With S2I, you provide a Git repo and a builder image (e.g. UBI Python, Node.js, OpenJDK). OpenShift injects your code and outputs a runnable image.'],code:{t:'BuildConfig S2I + ImageChangeTrigger',b:'apiVersion: build.openshift.io/v1\nkind: BuildConfig\nmetadata: { name: api }\nspec:\n  source: { git: { uri: https://github.com/org/api } }\n  strategy:\n    type: Source\n    sourceStrategy: { from: { kind: ImageStreamTag, name: python:3.11-ubi9 } }\n  output: { to: { kind: ImageStreamTag, name: api:latest } }'},cmd:'oc new-app python:3.11~https://github.com/org/api',m:['S2I','—','—','Git → Img']},
    {n:'Build Pod',h:'BuildConfig runs a temporary Build Pod',p:['BuildConfig spawns a build Pod that compiles your app and pushes the resulting image to the OpenShift Internal Registry, updating the ImageStream.'],cmd:'oc logs bc/api -f',m:['S2I','Running','Internal Reg','Push']},
    {n:'Binary Build',h:'Binary build with --from-dir',p:['When code is on your local machine (or built by CI), upload the directory or artifact directly to the BuildConfig using oc start-build api --from-dir=.'],cmd:'oc start-build api --from-dir=.',m:['Binary','Running','Internal Reg','+v2']},
    {n:'ImageStream',h:'ImageStream: abstraction and trigger',p:['An ImageStream (is) tracks image tags. When api:latest is updated by a build, ImageChangeTrigger automatically rolls out the Deployment.'],cmd:'oc get is',key:'ImageStreams decouple Deployments from hardcoded registry hashes.',m:['S2I','Complete','api:latest','+Auto']},
    {n:'Build failure',h:'When a build fails',p:['If a dependency or syntax error breaks the build, the previous working image in the ImageStream stays intact without impacting production.'],cmd:'oc start-build api --follow',warn:'Use oc logs bc/<name> to inspect the exact S2I assemble script output.',m:['S2I','!Failed','previous','Preserved']},
    {n:'Summary',h:'Build lifecycle summary',p:['Git → BuildConfig (S2I or Docker) → Internal Registry → ImageStream → Deployment. All native inside OpenShift.'],m:['S2I / Docker','Complete','Ready','+Auto']}
  ]
},
pods:{
  t:'Pods, Deployments & Probes',
  lede:'The smallest deployable unit in OpenShift, multi-container patterns and zero-downtime probes.',
  ml:['Pods','Probes','Restarts','State'],
  goals:[['Understand Pods and sidecar containers',1],['Configure readinessProbe and livenessProbe',3],['See Deployment recreate failed pods',4]],
  exam:{t:['On EX280 and EX288, always run oc describe pod <name> when a Pod is not Ready 1/1.'],c:['oc get pods -o wide','oc describe pod api']},
  examD:{t:['ReadinessProbe controls Service Endpoints membership; LivenessProbe restarts hung containers.'],c:['oc set probe deploy/api --readiness --get-url=http://:8080/health']},
  steps:[
    {n:'The Pod',h:'Pod: network and volume wrapper',p:['A Pod groups one or more containers that share the same IP (localhost) and mounted volumes.'],cmd:'oc run api --image=quay.io/org/api:1.0',m:['1','—','0','+Running']},
    {n:'Sidecar',h:'Sidecar pattern in the same Pod',p:['Helper containers (such as log shippers or proxies) run alongside the main app sharing an emptyDir volume.'],m:['1 (2 cont)','—','0','+Running']},
    {n:'Probes',h:'Readiness vs Liveness Probe',p:['When readinessProbe fails, the Pod is removed from Service Endpoints (no traffic). When livenessProbe fails, kubelet restarts the container.'],code:{t:'YAML · readinessProbe + livenessProbe',b:'readinessProbe:\n  httpGet: { path: /healthz, port: 8080 }\n  initialDelaySeconds: 5\n  periodSeconds: 10\nlivenessProbe:\n  httpGet: { path: /live, port: 8080 }\n  initialDelaySeconds: 15\n  failureThreshold: 3'},cmd:'oc describe pod api',warn:'Without readinessProbe, the Router sends traffic before the app finishes booting.',m:['3','!Failed','1','!NotReady']},
    {n:'Self-healing',h:'Deployment maintains desired state',p:['If a Pod is deleted or a node fails, the ReplicaSet immediately creates a replacement on a healthy worker.'],cmd:'oc get pods -o wide',m:['3','OK','0','+3/3 Ready']},
    {n:'Summary',h:'Summary: resilient Pods',p:['Never run bare Pods in production. Use Deployments with readinessProbe and livenessProbe configured.'],m:['3','OK','0','+Resilient']}
  ]
},
workloads:{
  t:'DaemonSet, StatefulSet, Jobs & CronJobs',
  lede:'Choosing the right controller for node agents, stateful databases and batch tasks.',
  ml:['Controller','Identity','Scope','Typical use'],
  goals:[['Use DaemonSet for 1 Pod per node',1],['Understand StatefulSet for fixed identity',2],['Run one-off and scheduled tasks with Job and CronJob',3]],
  exam:{t:['DaemonSets are common in openshift-monitoring, openshift-ovn-kubernetes and logging.'],c:['oc get ds -A','oc get sts']},
  examD:{t:['oc create job and oc create cronjob --schedule quickly scaffold batch manifests on EX288.'],c:['oc create job relatorio --image=ubi9 -- echo ok']},
  steps:[
    {n:'DaemonSet',h:'DaemonSet: one Pod per node',p:['Ensures every node (or matching nodeSelector) runs exactly one copy of a Pod — ideal for log collectors, metrics and CNI agents.'],cmd:'oc get ds -A',m:['DaemonSet','Per node','Cluster','Logs / CNI']},
    {n:'StatefulSet',h:'StatefulSet: fixed identity and storage',p:['Each replica gets a predictable ordinal name (db-0, db-1, db-2) and its own dedicated PersistentVolumeClaim that survives restarts.'],code:{t:'StatefulSet · volumeClaimTemplates',b:'apiVersion: apps/v1\nkind: StatefulSet\nmetadata: { name: db }\nspec:\n  serviceName: db-headless\n  replicas: 3\n  volumeClaimTemplates:\n  - metadata: { name: data }\n    spec:\n      accessModes: ["ReadWriteOnce"]\n      resources: { requests: { storage: 20Gi } }'},cmd:'oc get sts',key:'Essential for databases and stateful distributed systems.',m:['StatefulSet','db-0..2','Ordered','Databases']},
    {n:'Job & CronJob',h:'Jobs and CronJobs: run to completion',p:['Jobs run until exit code 0 (Completed). CronJobs trigger Jobs on a cron schedule.'],cmd:'oc create job relatorio --image=ubi9 -- echo ok',m:['Job','Ephemeral','To finish','Batch']},
    {n:'Summary',h:'Workloads summary',p:['Deployment for stateless apps; StatefulSet for state; DaemonSet for node agents; Job/CronJob for batch.'],m:['4 types','—','—','+Complete']}
  ]
},
rollout:{
  t:'Deployment Strategies & Rollouts',
  lede:'Zero-downtime updates, instant rollbacks and native Canary traffic splitting via OpenShift Route.',
  ml:['Active ver','Strategy','Traffic','Rollback'],
  goals:[['Perform RollingUpdate with Deployment',1],['Roll back fast with oc rollout undo',3],['Split Canary traffic with oc set route-backends',4]],
  examD:{t:['oc rollout status, oc rollout history and oc rollout undo are core EX288 commands.','Canary without Service Mesh: oc set route-backends splits traffic percentages directly in the Route.'],c:['oc rollout undo deploy/loja','oc set route-backends loja svc-v1=80 svc-v2=20']},
  steps:[
    {n:'Initial state',h:'v1 running with 3 replicas',p:['All requests flow through the Service to the 3 v1 Pods.'],cmd:'oc get deploy loja',m:['v1','Stable','100% v1','Ready']},
    {n:'RollingUpdate',h:'Gradual update to v2',p:['When updating the image, Deployment brings up v2 Pods gradually and only terminates v1 Pods once new ones pass readinessProbe.'],cmd:'oc set image deploy/loja app=quay.io/org/loja:2.0',m:['v1 + v2','Rolling','Gradual','Safe']},
    {n:'Rollback',h:'Broken release? oc rollout undo',p:['If v2 fails probes or errors in production, oc rollout undo reverts immediately to the previous revision.'],cmd:'oc rollout undo deploy/loja',warn:'Always monitor progress with oc rollout status deploy/loja.',m:['v1','Rollback','100% v1','+Recovered']},
    {n:'Canary Route',h:'Native Canary with Route',p:['In OpenShift, the HAProxy Router lets you point a Route at two Services with percentage weights (e.g. 80% v1, 20% v2).'],code:{t:'Route Canary · alternateBackends (80/20)',b:'spec:\n  to: { kind: Service, name: svc-v1, weight: 80 }\n  alternateBackends:\n  - { kind: Service, name: svc-v2, weight: 20 }'},cmd:'oc set route-backends loja svc-v1=80 svc-v2=20',key:'No Service Mesh needed for simple HTTP/HTTPS traffic splitting.',m:['v1 + v2','Canary','80% / 20%','Route']},
    {n:'Summary',h:'Rollouts summary',p:['Combine readinessProbes + RollingUpdate for safe releases, and use Route weights to validate new versions with a slice of users.'],m:['v2','Done','100% v2','+Success']}
  ]
},
appexamples:{
  t:'Real-World OpenShift Application Examples',
  lede:'How OpenShift pieces come together in a 3-tier app (Web + API + Postgres) and microservices with initContainer and sidecar.',
  ml:['Layer','Security','Scale','State'],
  goals:[['Connect Frontend, API and Database in a 3-tier architecture',1],['Combine S2I, ConfigMap, Secret and NetworkPolicy',2],['Apply HPA, Probes and initContainer + sidecar pattern',4]],
  examD:{t:['On EX288, you often combine S2I/Deployment + ConfigMap/Secret + Probes + Route + HPA in the same application.'],c:['oc status','oc new-app python:3.11~https://github.com/org/api','oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70']},
  steps:[
    {n:'3-Tier',h:'Example 1: Web + API + PostgreSQL App',p:['Users hit the HTTPS Route (Edge), which forwards to the Frontend Service (React/NGINX), calling the API (Python/Node) via internal DNS, writing to PostgreSQL (StatefulSet with PVC).'],cmd:'oc status',m:['Web+API+DB','TLS Route','3 replicas','+Online']},
    {n:'Build & Config',h:'S2I + ConfigMap + Secret with no hardcoding',p:['The API is built via S2I BuildConfig, receives non-sensitive URLs from ConfigMap and database credentials from a mounted Secret or env var.'],cmd:'oc new-app python:3.11~https://github.com/org/api',m:['API','Secret + CM','Auto','+Configured']},
    {n:'Zero-Trust',h:'NetworkPolicy isolating the database',p:['A NetworkPolicy on the database (db-0) denies all external traffic and allows only Pods labeled app=api on port 5432. Frontend cannot talk directly to the DB.'],cmd:'oc apply -f allow-api-to-db.yaml',m:['DB Isolated','NetPol + SCC','—','+Protected']},
    {n:'Scale',h:'HPA + Probes handling traffic spikes',p:['At 84% CPU during a spike, HPA adds API replicas automatically. readinessProbe ensures traffic only reaches Pods once the API is ready.'],cmd:'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70',m:['API','readiness','2 → 6 pods','+Scaled']},
    {n:'Multi-container',h:'Example 2: initContainer + Sidecar in one Pod',p:['Before the API starts, an initContainer waits for PostgreSQL on port 5432. Alongside the API, a sidecar container ships logs from a shared volume.'],m:['API Pod','restricted-v2','init + sidecar','+Resilient']}
  ]
},
distapps:{
  t:'Distributed Apps, Data & Telemetry',
  lede:'Beyond certification: real-world architectures with distributed OpenShift (Hub + Edge), Kafka data streaming, industrial telemetry (IIoT/MQTT) and event-driven workloads.',
  ml:['Domain','Topology','Protocol','Scale'],
  goals:[['Design distributed OpenShift (ACM Hub + Single Node / MicroShift at the edge)',1],['Understand real-time data streaming with AMQ Streams (Kafka)',2],['Structure industrial telemetry (OPC-UA / MQTT → Time-Series → Grafana)',3],['Apply event-driven and Serverless architectures (Knative)',4]],
  steps:[
    {n:'Hub & Edge',h:'Distributed OpenShift: Central Hub + Edge Computing',p:['In retail, telecom, banking and manufacturing, workloads do not live in a single datacenter. A central Hub Cluster with Red Hat Advanced Cluster Management (ACM) and GitOps (ArgoCD) governs dozens or hundreds of remote clusters.','At the edge (factories, stores, offshore rigs), compact clusters run: Single Node OpenShift (SNO, full 1-server cluster) or Red Hat Device Edge / MicroShift (ultra-light ARM/x86). Even if the WAN link drops, the local site keeps operating autonomously.'],cmd:'oc get managedclusters',key:'GitOps + ACM ensure 500 factories receive the exact same app update declaratively and auditably.',m:['Hub + Edge','SNO / MicroShift','Autonomous','+Distributed']},
    {n:'Data & Kafka',h:'Data Streaming & Analytics at Scale',p:['To process millions of events per second (payments, clickstreams, logs or IoT), the standard pattern is Red Hat AMQ Streams (Apache Kafka managed by an Operator on StatefulSets with fast PVCs).','Producers publish to partitioned topics; consumer Pods process in parallel (auto-scaling with KEDA based on queue lag); and analytics pipelines or AI models (OpenShift AI / Spark) consume the stream for real-time alerts and predictions.'],code:{t:'Kafka CR (AMQ Streams) · StatefulSet + PVC',b:'apiVersion: kafka.strimzi.io/v1beta2\nkind: Kafka\nmetadata: { name: events-cluster, namespace: data }\nspec:\n  kafka:\n    replicas: 3\n    storage: { type: persistent-claim, size: 100Gi, class: gp3-csi }'},cmd:'oc get kafka,sts',m:['AMQ Streams','Kafka + KEDA','StatefulSet','High Throughput']},
    {n:'IIoT Telemetry',h:'Industrial Telemetry (Factory Floor → Cloud)',p:['On a factory floor, sensors and PLCs speak protocols like OPC-UA and Modbus. An edge collector Pod (MicroShift/SNO) translates those signals and publishes over MQTT (lightweight pub/sub) to a cluster broker.','Temperature, vibration and power metrics are stored in time-series databases (InfluxDB / TimescaleDB / Prometheus), feeding real-time Grafana dashboards and predictive maintenance alerts before hardware fails.'],code:{t:'IIoT MQTT Payload · Topic factory/sp/line1/plc04',b:'{\n  "ts": "2026-12-05T13:00:00Z",\n  "device": "plc-04",\n  "protocol": "opc-ua",\n  "temp_c": 74.2,\n  "vibration_rms": 1.84,\n  "status": "WARN_BEARING"\n}'},key:'Critical telemetry processes alarms locally at the edge (low latency) and replicates historical aggregates to the central hub.',m:['OPC-UA / MQTT','Edge Broker','Time-Series','Grafana']},
    {n:'Events & Serverless',h:'Event-Driven & Serverless Architecture (Knative)',p:['Not every workload needs to run 24/7 burning CPU and RAM. With OpenShift Serverless (Knative), functions and microservices wake up automatically on HTTP Webhooks, Kafka events or new Object Storage files (S3/ODF).','When idle, Knative scales Pods down to `0 replicas` (Scale-to-Zero), saving cluster capacity for critical workloads.'],code:{t:'Knative Service · Scale-to-Zero (0 → N)',b:'apiVersion: serving.knative.dev/v1\nkind: Service\nmetadata: { name: alert-handler, namespace: iiot }\nspec:\n  template:\n    metadata:\n      annotations:\n        autoscaling.knative.dev/min-scale: "0"\n        autoscaling.knative.dev/max-scale: "20"'},m:['Knative','Scale 0 → N','Webhooks/Kafka','+Cost-efficient']},
    {n:'Summary',h:'Real-World OpenShift Architecture Guide',p:['The same OpenShift platform that runs a 3-tier web API also powers mission-critical distributed systems, data pipelines and end-to-end industrial telemetry.'],tbl:{h:['Use Case','Core Components','Protocols / Data','Key Benefit'],r:[['3-Tier Web App','TLS Route, Deployment, PostgreSQL','HTTP/REST + SQL','Simplicity and fast HPA'],['Distributed OpenShift','ACM Hub + SNO / MicroShift + ArgoCD','GitOps + mTLS','Offline-capable edge ops'],['Data Streaming','AMQ Streams (Kafka) + KEDA + OpenShift AI','Partitioned events','Decoupling & high throughput'],['Industrial Telemetry','Edge Collectors + MQTT Broker + Grafana','OPC-UA, MQTT, Time-Series','Real-time predictive maintenance'],['Serverless / Events','OpenShift Serverless (Knative)','CloudEvents / Webhooks','0-to-N on-demand scaling']]},m:['5 Patterns','Production','End-to-End','+Mastered']}
  ]
},
service:{
  t:'Services & Routes (HTTP and TLS)',
  lede:'How internal traffic uses Services and how the HAProxy Router exposes apps with HTTP, Edge, Passthrough and Re-encrypt Routes.',
  ml:['Exposure','TLS','Termination','Target'],
  goals:[['Understand internal Services and Endpoints',1],['Expose Services externally with oc expose',2],['Distinguish Edge, Passthrough and Re-encrypt Routes',3]],
  exam:{t:['EX280 tests creating and troubleshooting Routes across all TLS modes (edge, passthrough, reencrypt).'],c:['oc expose svc/api','oc create route edge --service=api','oc create route passthrough --service=api','oc create route reencrypt --service=api --dest-ca-cert=ca.crt']},
  examD:{t:['Remember: Route points to a Service, and the Service selects Pods via labels.'],c:['oc get routes','oc get endpoints']},
  steps:[
    {n:'Service',h:'Service: stable virtual IP and load balancing',p:['Because Pod IPs are ephemeral and change on every restart, a Service provides a stable virtual `ClusterIP` (e.g. `172.30.10.5`) and dynamically tracks healthy Pod IPs in `Endpoints` / `EndpointSlice`.','Important: the Service forwards to `targetPort` where the container listens (`8080`, for instance) — which must bind to `0.0.0.0`, never `127.0.0.1`.'],cmd:'oc get svc,endpoints',m:['ClusterIP','—','Internal','Pods']},
    {n:'HTTP Route',h:'oc expose: creating a Route',p:['To serve external traffic on *.apps.<cluster>, OpenShift uses a Route handled by the Ingress Controller (HAProxy Router).'],cmd:'oc expose svc/api',m:['HTTP Route','No','—','External']},
    {n:'Edge TLS',h:'Edge: TLS terminates at the Router',p:['Clients connect via HTTPS to the Router using the Route certificate. From the Router to the Pod, traffic travels as plain HTTP inside the cluster.'],code:{t:'Route Edge · TLS terminates at HAProxy',b:'apiVersion: route.openshift.io/v1\nkind: Route\nmetadata: { name: api }\nspec:\n  to: { kind: Service, name: api }\n  port: { targetPort: 8080 }\n  tls:\n    termination: edge\n    insecureEdgeTerminationPolicy: Redirect'},cmd:'oc create route edge --service=api',key:'Most common mode when the app inside the Pod only listens on HTTP port 8080.',m:['Edge Route','HTTPS','At Router','HTTP → Pod']},
    {n:'Passthrough',h:'Passthrough: TLS straight to the Pod',p:['The Router does not decrypt traffic: it reads only SNI and forwards the encrypted TLS stream directly to the Pod.'],cmd:'oc create route passthrough --service=api',m:['Passthrough','HTTPS','At Pod','TLS → Pod']},
    {n:'Re-encrypt',h:'Re-encrypt: end-to-end encryption',p:['The Router terminates external TLS and opens a new TLS connection to the Pod, validating the Pod cert via destinationCACertificate.'],code:{t:'Route Re-encrypt · TLS Router + TLS Pod',b:'apiVersion: route.openshift.io/v1\nkind: Route\nmetadata: { name: api-secure }\nspec:\n  to: { kind: Service, name: api }\n  port: { targetPort: 8443 }\n  tls:\n    termination: reencrypt\n    insecureEdgeTerminationPolicy: Redirect\n    destinationCACertificate: |-\n      -----BEGIN CERTIFICATE-----\n      ...'},cmd:'oc get routes',m:['Re-encrypt','HTTPS','Router + Pod','+Dual TLS']}
  ]
},
network:{
  t:'OVN-Kubernetes & Internal DNS',
  lede:'How Pods communicate across nodes with OVN-Kubernetes and how OpenShift DNS resolves service names.',
  ml:['CNI','Pod CIDR','Service CIDR','DNS'],
  goals:[['Understand the Pod network managed by OVN-Kubernetes',1],['See <svc>.<project>.svc.cluster.local DNS resolution',3]],
  exam:{t:['Inspect cluster network configuration with oc get network.config cluster -o yaml.'],c:['oc get network.config cluster -o yaml','oc get pods -n openshift-ovn-kubernetes']},
  steps:[
    {n:'Pod Network',h:'Each node gets a Pod subnet',p:['By default, each node receives a /23 slice of 10.128.0.0/14. Every Pod can reach any other Pod directly without NAT.'],cmd:'oc get network.config cluster -o yaml',m:['OVN-K8s','10.128/14','172.30/16','—']},
    {n:'OVN-Kubernetes',h:'Overlay and distributed routing',p:['OVN-Kubernetes builds Geneve tunnels between nodes and programs OpenFlow rules for routing, Services and NetworkPolicies.'],m:['OVN-K8s','Geneve','OpenFlow','+Routed']},
    {n:'OpenShift DNS',h:'Service discovery via DNS',p:['CoreDNS in openshift-dns resolves <svc>.<project>.svc.cluster.local to the Service ClusterIP.'],cmd:'oc exec web -- nslookup db.dados.svc',key:'Within the same Project, you can use just the short Service name (e.g. http://db:5432).',m:['OVN-K8s','—','172.30.0.10','+Resolved']},
    {n:'Summary',h:'Network path summary',p:['User → Route (HAProxy) → Service (ClusterIP/OVN) → Pod IP on the target worker.'],m:['OVN-K8s','End-to-End','CoreDNS','+OK']}
  ]
},
netpol:{
  t:'NetworkPolicies: Network Isolation',
  lede:'By default, all Pods can talk to each other. Learn how to deny all traffic and allow only what is needed.',
  ml:['Default','Policy','Allowed source','Traffic'],
  goals:[['Understand that Projects do not block network traffic by default',1],['Apply a deny-all policy',2],['Allow only the authorized namespace/pod',3]],
  exam:{t:['EX280 and EX380 test writing NetworkPolicies with podSelector and namespaceSelector.','Watch out: if the Router (openshift-ingress) needs to reach your Pod, allow the openshift-ingress namespace!'],c:['oc get netpol','oc apply -f netpol.yaml']},
  steps:[
    {n:'Unfiltered',h:'Open by default',p:['Without a NetworkPolicy, even a Pod in another Project (like ns: rogue) can connect directly to your database.'],warn:'Separate Projects isolate RBAC permissions, NOT network traffic without NetworkPolicy.',m:['Open','None','Any','!Risk']},
    {n:'Deny-all',h:'Blocking everything by default',p:['A NetworkPolicy with podSelector: {} and policyTypes: ["Ingress"] with no ingress rules blocks all incoming traffic in the Project.'],cmd:'oc apply -f deny-all.yaml',m:['Closed','deny-all','None','Blocked']},
    {n:'Selective allow',h:'Allowing only the authorized frontend',p:['We add an ingress rule with namespaceSelector/podSelector allowing only web Pods from the frontend namespace on the database port.'],code:{t:'NetworkPolicy · Allow only ns=frontend → db:5432',b:'apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata: { name: allow-web-to-db }\nspec:\n  podSelector: { matchLabels: { app: db } }\n  ingress:\n  - from:\n    - namespaceSelector: { matchLabels: { kubernetes.io/metadata.name: frontend } }\n      podSelector: { matchLabels: { app: web } }\n    ports: [{ protocol: TCP, port: 5432 }]'},cmd:'oc apply -f allow-web-to-db.yaml',key:'NetworkPolicies are additive: if any policy allows a flow, it is permitted.',m:['Selective','allow-web','ns: frontend','+Secure']},
    {n:'Summary',h:'Zero-Trust summary',p:['Start with deny-all in the Project and explicitly allow only required ports, Pods and namespaces (including openshift-ingress for Routes).'],m:['Zero-Trust','Active','Only web','+Protected']}
  ]
},
rbac:{
  t:'OAuth, Users, Groups & RBAC',
  lede:'How OpenShift authenticates users via OAuth/HTPasswd and controls permissions with Roles and ClusterRoles.',
  ml:['Identity','Scope','Role','Access'],
  goals:[['Understand OAuth and Identity Providers',1],['Grant local and cluster roles with oc adm policy',2],['Organize permissions using Groups',3]],
  exam:{t:['Configuring HTPasswd: generate file with htpasswd, create Secret in openshift-config and reference it in OAuth/cluster.','Grant roles with oc adm policy add-role-to-user or add-cluster-role-to-user.'],c:['oc whoami','oc create secret generic htpass --from-file=htpasswd -n openshift-config','oc adm policy add-role-to-user edit ana -n loja']},
  steps:[
    {n:'OAuth',h:'Authentication: who are you?',p:['OpenShift includes a built-in OAuth server. You configure Identity Providers (HTPasswd, LDAP, OIDC) in OAuth/cluster referencing a Secret in openshift-config.'],code:{t:'OAuth CR · HTPasswd Identity Provider',b:'apiVersion: config.openshift.io/v1\nkind: OAuth\nmetadata: { name: cluster }\nspec:\n  identityProviders:\n  - name: htpasswd_idp\n    type: HTPasswd\n    htpasswd:\n      fileData: { name: htpass-secret } # in openshift-config'},cmd:'oc whoami',m:['ana','OAuth','—','Authenticated']},
    {n:'RoleBinding',h:'RBAC: what can you do in this Project?',p:['Built-in roles like view, edit and admin are bound in a specific Project via RoleBinding using oc adm policy add-role-to-user.'],cmd:'oc adm policy add-role-to-user edit ana -n loja',key:'add-role-to-user applies to one Project; add-cluster-role-to-user applies cluster-wide.',m:['ana','Project loja','edit','+Allowed']},
    {n:'ClusterRole',h:'ClusterRoleBinding and kubeadmin removal',p:['Cluster-wide roles like cluster-admin are granted with add-cluster-role-to-user. After setting up an HTPasswd admin, delete the kubeadmin secret from kube-system.'],cmd:'oc adm policy add-cluster-role-to-user cluster-admin admin1',m:['admin1','Cluster','cluster-admin','+Global']},
    {n:'Groups',h:'Groups simplify administration',p:['Instead of granting permissions user by user, create a Group (oc adm groups new devs ana) and bind the role to the group.'],cmd:'oc adm groups new devs ana',m:['Group devs','Project loja','edit','+Scalable']},
    {n:'Summary',h:'The 3 API gates',p:['Every request passes through: 1) Authentication (OAuth), 2) Authorization (RBAC) and 3) Admission (SCC, Quotas, Webhooks).'],m:['ana','3 gates','RBAC + SCC','+Approved']}
  ]
},
scc:{
  t:'Security Context Constraints (SCC)',
  lede:'OpenShift security in action: why containers cannot run as root by default and how to use ServiceAccounts + SCCs.',
  ml:['Active SCC','Pod UID','Root?','Status'],
  goals:[['Understand the default restricted-v2 SCC',1],['Diagnose UID 0 blocks in events',2],['Bind anyuid to a dedicated ServiceAccount',3]],
  exam:{t:['On EX280 and EX288, NEVER edit the default restricted-v2 SCC.','Create a ServiceAccount in the Project, grant anyuid with oc adm policy add-scc-to-user anyuid -z <sa> and assign it to the Deployment.'],c:['oc get scc','oc create sa legacy-sa','oc adm policy add-scc-to-user anyuid -z legacy-sa','oc set sa deploy/legacy legacy-sa']},
  steps:[
    {n:'restricted-v2',h:'restricted-v2 SCC: secure by default',p:['Every Pod without special config runs under `restricted-v2`: OpenShift injects a high random UID (e.g. `1000620000`, from the Project annotation) with `GID 0`, blocks privilege escalation and drops dangerous Linux Kernel capabilities.','That is why OpenShift-ready images run `chgrp -R 0 /app && chmod -R g=u /app` at build time: the arbitrary UID with GID 0 can read and write app directories without needing `root`!'],cmd:'oc get scc',m:['restricted-v2','1000620000','No','+Running']},
    {n:'Blocked',h:'When an image requires root (UID 0)',p:['If a legacy image tries to run as root or write to paths without group 0 permissions, it is blocked at admission or fails to start.'],cmd:'oc get events',warn:'Well-built images (like Red Hat UBI) work with arbitrary UIDs without relaxing SCCs.',m:['restricted-v2','!UID 0','!Blocked','!Failed']},
    {n:'SA + anyuid',h:'Clean fix: dedicated ServiceAccount',p:['Create a ServiceAccount (legacy-sa), bind the anyuid SCC only to it and set serviceAccountName: legacy-sa on the Deployment.'],code:{t:'Deployment with dedicated ServiceAccount',b:'oc create sa legacy-sa\noc adm policy add-scc-to-user anyuid -z legacy-sa\noc set sa deploy/legacy legacy-sa\n# In Pod YAML:\n# spec:\n#   serviceAccountName: legacy-sa'},cmd:'oc adm policy add-scc-to-user anyuid -z legacy-sa',key:'The rest of the Project stays protected by restricted-v2.',m:['anyuid','0 (via SA)','Allowed','+Running']},
    {n:'Summary',h:'SCC summary',p:['restricted-v2 for 99% of apps; anyuid/nonroot only via a dedicated ServiceAccount when strictly required.'],m:['Per SA','Controlled','Minimal','+Secure']}
  ]
},
config:{
  t:'ConfigMaps, Secrets & Kustomize',
  lede:'Separating code from configuration with ConfigMaps, Secrets and Kustomize overlays.',
  ml:['Config','Secret','Deploy','Env'],
  goals:[['Inject env vars and files with ConfigMaps',1],['Protect passwords and TLS certs with Secrets',2],['Manage dev/prod overlays with oc apply -k',3]],
  examD:{t:['Use oc set env to quickly inject ConfigMaps/Secrets into Deployments on EX288.'],c:['oc create cm app-cfg --from-literal=ENV=prod','oc set env deploy/api --from=configmap/app-cfg','oc apply -k overlays/prod']},
  steps:[
    {n:'ConfigMap',h:'ConfigMap: non-sensitive configuration',p:['Stores key-value pairs or full config files (e.g. nginx.conf) outside the container image so the same image runs in dev and prod.'],cmd:'oc create cm app-cfg --from-literal=ENV=prod',m:['ConfigMap','—','env / vol','dev / prod']},
    {n:'Secret',h:'Secret: passwords, tokens and TLS certs',p:['Works like ConfigMap, but stored in base64 with tighter RBAC and native support for TLS certificates and pull secrets.'],cmd:'oc create secret generic db-pass --from-literal=PASS=s3cr3t',m:['ConfigMap','Secret','Mounted','+Protected']},
    {n:'Kustomize',h:'Built-in Kustomize in oc',p:['Without duplicating YAMLs, keep a base/ folder and apply environment patches using oc apply -k overlays/prod.'],code:{t:'overlays/prod/kustomization.yaml',b:'apiVersion: kustomize.config.k8s.io/v1beta1\nkind: Kustomization\nresources:\n- ../../base\npatches:\n- target: { kind: Deployment, name: api }\n  patch: |-\n    - op: replace\n      path: /spec/replicas\n      value: 4'},cmd:'oc apply -k overlays/prod',m:['base + patch','Secret','oc apply -k','+prod']},
    {n:'Summary',h:'Configuration summary',p:['Immutable images + ConfigMaps for parameters + Secrets for credentials + Kustomize/Helm for packaging.'],m:['ConfigMap','Secret','Declarative','+Clean']}
  ]
},
storage:{
  t:'StorageClasses, PV & PVC',
  lede:'Persistent storage in OpenShift: dynamic provisioning, AccessModes (RWO vs RWX) and StorageClasses.',
  ml:['PVC','PV','Mode','StorageClass'],
  goals:[['Request storage with PersistentVolumeClaim (PVC)',1],['Understand dynamic provisioning via StorageClass',2],['Distinguish RWO and RWX (OpenShift Data Foundation)',3]],
  exam:{t:['Check which StorageClass is default with oc get sc before creating PVCs.','If a PVC stays Pending, run oc describe pvc <name> to inspect provisioner events.'],c:['oc get sc','oc get pv,pvc','oc describe pvc dados-pvc']},
  steps:[
    {n:'StorageClass',h:'PVC requests, StorageClass provisions',p:['Developers create a PVC requesting size (10Gi) and access mode. With a default StorageClass, the CSI provisioner creates the disk automatically.'],code:{t:'PersistentVolumeClaim · RWO 10Gi',b:'apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata: { name: dados-pvc }\nspec:\n  accessModes: ["ReadWriteOnce"]\n  storageClassName: gp3-csi\n  resources:\n    requests: { storage: 10Gi }'},cmd:'oc get sc',m:['Pending','—','RWO','gp3-csi']},
    {n:'Bound',h:'PV created and Bound to PVC',p:['The StorageClass creates the PersistentVolume (PV) and binds it to the PVC (Bound). The Pod mounts the PVC at a path.'],cmd:'oc get pv,pvc',key:'Even if the Pod is recreated on another node, the data remains intact.',m:['+Bound','10Gi','RWO','+Active']},
    {n:'RWX (ODF)',h:'ReadWriteMany (RWX) for multiple Pods',p:['Databases use ReadWriteOnce (RWO, one node at a time). Web apps sharing uploads across replicas need ReadWriteMany (RWX), common with OpenShift Data Foundation (ODF) or NFS.'],m:['Bound','Shared','RWX','ODF / CSI']},
    {n:'Summary',h:'Storage summary',p:['Pod → PVC (claim) → PV (actual volume) ← StorageClass (dynamic factory).'],m:['Bound','Persistent','RWO / RWX','+Safe']}
  ]
},
sched:{
  t:'Scheduling, Quotas & HPA',
  lede:'Controlling resources with ResourceQuota and LimitRange, placing Pods with Taints and scaling with HPA.',
  ml:['Quota','LimitRange','Scheduling','Scale'],
  goals:[['Limit Project consumption with ResourceQuota and LimitRange',1],['Reserve dedicated nodes with Taints and Tolerations',2],['Configure HorizontalPodAutoscaler (HPA)',3]],
  exam:{t:['On EX280, if a Deployment fails to create Pods in a Project with ResourceQuota, check for missing requests/limits or a LimitRange.'],c:['oc describe quota','oc adm taint nodes worker-3 dedicated=gpu:NoSchedule','oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70']},
  steps:[
    {n:'Quota & Limit',h:'ResourceQuota and LimitRange',p:['ResourceQuota caps total CPU, memory and object counts in a Project. LimitRange sets default requests/limits per container.'],code:{t:'ResourceQuota + LimitRange (EX280)',b:'apiVersion: v1\nkind: ResourceQuota\nmetadata: { name: loja-quota }\nspec:\n  hard: { pods: "10", requests.cpu: "2", limits.memory: "4Gi" }\n---\napiVersion: v1\nkind: LimitRange\nmetadata: { name: default-limits }\nspec:\n  limits:\n  - type: Container\n    defaultRequest: { cpu: "100m", memory: "128Mi" }\n    default: { cpu: "500m", memory: "512Mi" }'},cmd:'oc describe quota',m:['4 CPU / 8Gi','Defaults on','Normal','Fixed']},
    {n:'Taints',h:'Taints and Tolerations: reserving nodes',p:['Applying a NoSchedule taint on worker-3 prevents regular Pods from landing there — only Pods with a matching Toleration are scheduled.'],cmd:'oc adm taint nodes worker-3 dedicated=gpu:NoSchedule',m:['Active','Active','worker-1,2','Reserved']},
    {n:'HPA',h:'HPA: automatic horizontal scaling',p:['HorizontalPodAutoscaler watches CPU/memory via metrics-server and adjusts replica counts between min and max automatically.'],cmd:'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70',m:['Active','Active','Balanced','+2 → 3+']},
    {n:'Summary',h:'Scheduling summary',p:['Quotas protect the cluster; Taints/NodeSelectors control placement; HPA adapts capacity to load.'],m:['Protected','Defined','Optimized','+Auto']}
  ]
},
operators:{
  t:'Operators & OLM',
  lede:'How the Operator Lifecycle Manager (OLM) installs, configures and upgrades complex software on OpenShift.',
  ml:['Catalog','Subscription','CRD','State'],
  goals:[['Know OperatorHub and OLM',1],['Understand Subscription, OperatorGroup and CSV',1],['Watch an Operator reconcile a Custom Resource',2]],
  exam:{t:['On EX280/EX380, installing an Operator via YAML requires Namespace, OperatorGroup and Subscription.','Check installation status with oc get csv and oc get installplan.'],c:['oc get packagemanifests','oc get sub,csv -A','oc get crd']},
  steps:[
    {n:'OperatorHub',h:'OperatorHub, OperatorGroup and Subscription',p:['OLM manages Operator lifecycles. To install via YAML in a namespace, create an OperatorGroup (scope) and a Subscription pointing to the package and channel.'],code:{t:'OLM Subscription (operators.coreos.com/v1alpha1)',b:'apiVersion: operators.coreos.com/v1alpha1\nkind: Subscription\nmetadata: { name: amq-streams, namespace: openshift-operators }\nspec:\n  channel: stable\n  name: amq-streams\n  source: redhat-operators\n  sourceNamespace: openshift-marketplace'},cmd:'oc get packagemanifests',m:['OperatorHub','Subscription','—','Requested']},
    {n:'InstallPlan & CSV',h:'InstallPlan approves and CSV starts the Operator',p:['OLM generates an InstallPlan that installs the ClusterServiceVersion (CSV) containing the Operator Deployment and RBAC permissions.'],cmd:'oc get installplan,csv',m:['OLM','InstallPlan','CSV','+Succeeded']},
    {n:'CRD + Reconcile',h:'Custom Resources in action',p:['The Operator registers new object types (CRDs), such as AppDB. When you create a CR, the Operator reconciles StatefulSets, Services and backups automatically.'],cmd:'oc get crd',key:'An Operator encodes human operational knowledge inside a Kubernetes controller.',m:['OLM','Active','AppDB','+Reconciled']},
    {n:'ClusterOperators',h:'Platform ClusterOperators',p:['Beyond app Operators via OLM, OpenShift itself is composed of ~30 ClusterOperators (authentication, ingress, dns) inspected with oc get co.'],cmd:'oc get co',m:['Platform','co','30+','+Available']},
    {n:'Summary',h:'Operators summary',p:['All of OpenShift is built on Operators: from the control plane (ClusterOperators) to databases and add-ons via OLM.'],m:['OLM','Active','CRDs','+Automated']}
  ]
},
gitops:{
  t:'OpenShift GitOps & Pipelines',
  lede:'Cloud-native continuous delivery with OpenShift Pipelines (Tekton) and declarative sync with OpenShift GitOps (ArgoCD).',
  ml:['Source','CI / CD','Cluster','Sync'],
  goals:[['Understand the Pull model of OpenShift GitOps (ArgoCD)',1],['See automatic drift correction (selfHeal)',2],['Connect CI (Tekton) to GitOps',3]],
  examS:{t:['EX380 covers Applications and ApplicationSets in openshift-gitops, plus automated syncPolicy (prune + selfHeal).'],c:['oc get applications -n openshift-gitops','oc get pipelineruns']},
  steps:[
    {n:'ArgoCD',h:'Git as the single source of truth',p:['OpenShift GitOps (powered by ArgoCD) watches your Git repository and ensures the live cluster matches the declared manifests.'],code:{t:'ArgoCD Application · syncPolicy automated (EX380)',b:'apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata: { name: loja-prod, namespace: openshift-gitops }\nspec:\n  project: default\n  source:\n    repoURL: https://github.com/org/gitops-loja\n    targetRevision: main\n    path: overlays/prod\n  destination: { server: https://kubernetes.default.svc, namespace: loja-prod }\n  syncPolicy:\n    automated: { prune: true, selfHeal: true }'},cmd:'oc get applications -n openshift-gitops',m:['Git','ArgoCD','prod','+Synced']},
    {n:'Drift',h:'Automatic drift correction',p:['If someone edits a Deployment manually with oc edit, ArgoCD detects OutOfSync and, with selfHeal enabled, reverts the manual change.'],warn:'Never make permanent fixes directly in the cluster under GitOps; commit them to Git.',m:['Git','ArgoCD','!Edited','+Reverted']},
    {n:'Tekton',h:'OpenShift Pipelines (Tekton)',p:['Kubernetes-native CI: each pipeline step (clone, test, buildah, push) runs as an ephemeral Pod with no central CI server.'],cmd:'oc get pipelineruns',m:['Git','Tekton','Registry','+Push']},
    {n:'Summary',h:'Complete CI + GitOps flow',p:['Tekton builds and pushes the image; updates Git; ArgoCD syncs the cluster automatically with full auditability.'],m:['Git','Tekton + Argo','prod','+Synced']}
  ]
},
observability:{
  t:'Observability: Prometheus, ServiceMonitor & Logging',
  lede:'Platform monitoring, User Workload Monitoring for apps, and centralized log collection with Vector and LokiStack.',
  ml:['Scraping','Target','Namespace','Output'],
  goals:[['Know built-in Prometheus in openshift-monitoring',1],['Enable User Workload Monitoring via ConfigMap',2],['Configure ServiceMonitor matching Service labels',3],['Understand ClusterLogForwarder (Vector → LokiStack)',4]],
  examS:{t:['EX380 tests enabling enableUserWorkload: true in openshift-monitoring/cluster-monitoring-config and writing ServiceMonitors matching Service labels (not Pod labels).'],c:['oc get cm cluster-monitoring-config -n openshift-monitoring','oc apply -f servicemonitor.yaml']},
  steps:[
    {n:'Prometheus',h:'Built-in stack in openshift-monitoring',p:['OpenShift ships Prometheus, Alertmanager and Thanos Querier in openshift-monitoring to monitor nodes, Control Plane and ClusterOperators.'],cmd:'oc get pods -n openshift-monitoring',m:['Prometheus','Cluster','openshift-monitoring','+Active']},
    {n:'User Workload',h:'Enabling metrics for user applications',p:['By default, platform Prometheus does not scrape user projects. Enable it by setting enableUserWorkload: true in ConfigMap cluster-monitoring-config in openshift-monitoring.'],code:{t:'ConfigMap cluster-monitoring-config (EX380)',b:'apiVersion: v1\nkind: ConfigMap\nmetadata: { name: cluster-monitoring-config, namespace: openshift-monitoring }\ndata:\n  config.yaml: |\n    enableUserWorkload: true'},cmd:'oc get cm cluster-monitoring-config -n openshift-monitoring',m:['ConfigMap','Enabled','openshift-user-workload','+Active']},
    {n:'ServiceMonitor',h:'ServiceMonitor: watch labels and port names!',p:['A ServiceMonitor uses spec.selector.matchLabels to select the Service (not the Pod!) and spec.endpoints.port matching the Service port name.'],code:{t:'ServiceMonitor · Matching named port on Service',b:'apiVersion: monitoring.coreos.com/v1\nkind: ServiceMonitor\nmetadata: { name: api-monitor, namespace: loja-dev }\nspec:\n  selector: { matchLabels: { app: api } }\n  endpoints:\n  - port: web\n    path: /metrics\n    interval: 15s'},cmd:'oc apply -f servicemonitor.yaml',warn:'If the Service has no named port (e.g. name: web), ServiceMonitor will scrape nothing!',m:['ServiceMonitor','svc/api:web','App project','+/metrics']},
    {n:'Logging',h:'ClusterLogForwarder: Vector → LokiStack',p:['In OpenShift Logging, Vector DaemonSet collectors read application, infrastructure and audit logs and forward them via ClusterLogForwarder to LokiStack or an external SIEM.'],cmd:'oc get clusterlogforwarder -n openshift-logging',m:['Vector','Logs','openshift-logging','Loki / SIEM']},
    {n:'Summary',h:'Observability summary',p:['Platform metrics + User Workload ServiceMonitors + ClusterLogForwarder deliver full production visibility.'],tbl:{h:['Component','Namespace','Role'],r:[['Platform Prometheus','openshift-monitoring','Cluster metrics and alerts'],['User Workload','openshift-user-workload-monitoring','App ServiceMonitor / PrometheusRule'],['ClusterLogForwarder','openshift-logging','Log routing (Vector → Loki/SIEM)']]},m:['Metrics','Logs','Centralized','+Visible']}
  ]
},
nodefail:{
  t:'Node Failure & Maintenance',
  lede:'What happens when a worker goes down or enters maintenance with cordon/drain and MachineConfigPool.',
  ml:['Ready nodes','Pods','Action','Simulator'],
  goals:[['See cluster reaction timings when a node fails',2],['Safely run oc adm drain',3],['Track MachineConfigPool rolling updates',4]],
  exam:{t:['Before any node maintenance on EX280, run oc adm cordon and oc adm drain --ignore-daemonsets --delete-emptydir-data.','Do not forget oc adm uncordon when the node returns!'],c:['oc get nodes','oc adm drain worker-2 --ignore-daemonsets --delete-emptydir-data','oc adm uncordon worker-2']},
  steps:[
    {n:'Normal',h:'Three healthy workers',p:['All three workers renew their Lease every 10 seconds and run the api Deployment replicas.'],cmd:'oc get nodes',m:['3/3','3/3','Normal','—']},
    {n:'Node down',h:'Worker-2 stops responding',p:['Worker-2 loses connectivity. After ~50 seconds without Lease, it becomes NotReady and gets the unreachable:NoExecute taint. After 300s, Pods are evicted and recreated.'],warn:'Use the Simulator button above to kill nodes and inspect timings second by second!',m:['!2/3','!2/3','NotReady','▶ Simulator']},
    {n:'Drain',h:'Planned maintenance with oc adm drain',p:['For planned maintenance you do not wait 5 minutes: oc adm drain marks the node SchedulingDisabled and evicts Pods immediately.'],code:{t:'Safe Node Maintenance Flow',b:'oc adm cordon worker-2\noc adm drain worker-2 --ignore-daemonsets --delete-emptydir-data\n# ... maintenance / reboot ...\noc adm uncordon worker-2'},cmd:'oc adm drain worker-2 --ignore-daemonsets --delete-emptydir-data',m:['2/3 sched','3/3','Drain','+Safe']},
    {n:'MCP Update',h:'MachineConfigPool update',p:['During OS or MachineConfig updates, MachineConfigOperator automatically performs cordon, drain, RHCOS reboot and uncordon.'],cmd:'oc get mcp',m:['2/3 + 1 upd','3/3','MCP','Updating']},
    {n:'Summary',h:'Resilience summary',p:['Replicas + PodDisruptionBudgets + controlled Drain ensure high availability during failures and cluster upgrades.'],m:['3/3','3/3','Normal','+Resilient']}
  ]
},
upgrades:{
  t:'Cluster Upgrades, etcd & OADP/Velero',
  lede:'How OpenShift upgrades Control Plane and RHCOS together, plus etcd backups and application restore with OADP.',
  ml:['Scope','Tool','Target','State'],
  goals:[['Track upgrades via ClusterVersion (CVO)',1],['Understand rolling upgrade Control Plane → Workers',2],['Back up etcd and use OADP (Velero)',3]],
  exam:{t:['Check oc get clusterversion and oc get co before and after any cluster upgrade.'],c:['oc get clusterversion','oc adm upgrade']},
  examS:{t:['EX380 covers OADP (OpenShift API for Data Protection) for Project and PV backup/restore.'],c:['oc get backup -n openshift-adp']},
  steps:[
    {n:'ClusterVersion',h:'ClusterVersion Operator (CVO)',p:['An OpenShift upgrade updates Kubernetes, Operators and RHCOS together from a single release graph (e.g. 4.18.6 → 4.18.8).'],cmd:'oc get clusterversion',m:['Cluster','CVO','4.18.8','+Available']},
    {n:'Rolling Upgrade',h:'Control Plane first, then Workers',p:['CVO updates ClusterOperators and Control Plane first. Then MachineConfigPool performs cordon, drain, ostree update and reboot one worker at a time.'],cmd:'oc adm upgrade',m:['Nodes','MCO + MCP','RHCOS','Updating']},
    {n:'etcd Backup',h:'Backing up cluster state (etcd)',p:['Before critical changes or upgrades, take an etcd snapshot using /usr/local/bin/cluster-backup.sh on a master node via oc debug node/.'],code:{t:'etcd Snapshot on RHCOS Master',b:'oc debug node/master-1\nsh-5.1# chroot /host\nsh-5.1# /usr/local/bin/cluster-backup.sh /home/core/backup\n# Saves snapshot_<ts>.db + static-kuberesources_<ts>.tar.gz'},cmd:'oc debug node/master-1',key:'The script saves snapshot.db and static pod manifests for disaster recovery.',m:['Control Plane','cluster-backup.sh','etcd','+Saved']},
    {n:'OADP / Velero',h:'OADP: backing up apps and PVs',p:['While etcd backup protects the whole cluster, OADP (powered by Velero) backs up specific Projects and their PersistentVolumes to S3 Object Storage.'],cmd:'oc get backup -n openshift-adp',m:['App + PV','OADP / Velero','S3 Bucket','+Protected']},
    {n:'Summary',h:'Lifecycle & Backup Summary',p:['CVO for atomic upgrades, etcd snapshot for cluster DR, and OADP for application portability and backup.'],tbl:{h:['Scenario','Tool','Scope'],r:[['OCP version upgrade','ClusterVersion (oc adm upgrade)','Cluster + RHCOS'],['Control Plane Disaster Recovery','cluster-backup.sh (etcd)','Entire cluster'],['Project & PV backup','OADP (Velero)','Namespace / App']]},m:['Upgrades','etcd','OADP','+Safe']}
  ]
},
trouble:{
  t:'Troubleshooting & Observability',
  lede:'The definitive diagnostic playbook for EX280: events, logs, oc debug node and ClusterOperators.',
  ml:['Symptom','Tool','Target','Diagnosis'],
  goals:[['Read time-sorted cluster events',1],['Inspect current and previous logs (--previous)',2],['Enter RHCOS nodes with oc debug node/',3],['Investigate degraded ClusterOperators and must-gather',4]],
  exam:{t:['Golden EX280 playbook: 1) oc get pods/events, 2) oc describe, 3) oc logs --previous, 4) oc get co, 5) oc debug node/.'],c:['oc get events --sort-by=.lastTimestamp','oc logs pod/api --previous','oc debug node/worker-1','oc adm must-gather']},
  steps:[
    {n:'Events',h:'Step 1: events and describe',p:['Pods stuck in Pending or CrashLoopBackOff almost always reveal the exact cause in the Events section of oc describe or oc get events.'],code:{t:'EX280 Rapid Diagnostic Playbook',b:'oc get events --sort-by=.lastTimestamp\noc describe pod/api\noc logs pod/api --previous\noc get co | grep -v "True.*False.*False"'},cmd:'oc get events --sort-by=.lastTimestamp',m:['Pending/Crash','oc get events','Pod / PVC','Root cause']},
    {n:'ImagePull',h:'Step 2: ImagePullBackOff & pull-secret',p:['If a Pod fails to pull from a private registry, create a docker-registry secret and link it to the ServiceAccount with oc secrets link default pull-sec --for=pull.'],cmd:'oc secrets link default pull-sec --for=pull',m:['ImagePull','oc secrets link','SA default','+Resolved']},
    {n:'Logs',h:'Step 3: logs and --previous',p:['If a container restarted (CrashLoopBackOff), plain oc logs shows the fresh empty container. Use --previous (-p) to see the crash log.'],cmd:'oc logs pod/api --previous',key:'Also check if the Pod has multiple containers (-c <container>).',m:['Restarting','oc logs -p','Container','Stacktrace']},
    {n:'oc debug',h:'Step 3: oc debug node/ without SSH',p:['Need to check systemd, kubelet or disk on an RHCOS node? oc debug node/worker-1 launches a privileged Pod with chroot /host.'],cmd:'oc debug node/worker-1',m:['Node issue','oc debug','worker-1','chroot /host']},
    {n:'ClusterOperators',h:'Step 4: ClusterOperators and must-gather',p:['If a platform component is Degraded=True, inspect oc describe co/<name> and operator logs. For full support bundles, run oc adm must-gather.'],cmd:'oc get co',m:['Degraded','oc get co','Platform','must-gather']},
    {n:'Summary',h:'Final exam checklist',p:['With oc status, get events, describe, logs -p, get co and debug node you can solve any Red Hat certification troubleshooting task.'],m:['Healthy','oc CLI','Cluster','+Ready']}
  ]
}
},
cap:{
  linuxbasics:['The Linux Kernel manages server CPU, memory, disk and network.','Processes (PID) running in the background supervised by systemd.','root user (UID 0) vs regular user (UID 1000) and rwx permissions.','DNS translates names to IPs and ports separate services on the same host.','VM simulates a whole computer; isolated process shares the Kernel.','Core Linux building blocks powering OpenShift.'],
  netproxy:['Public vs private IP, CIDR mask, NAT and DNS resolution.','Forward Proxy protects clients; Reverse Proxy / LB protects and routes servers.','HTTP Request: Method, Headers, Body and Status Codes (2xx, 4xx, 5xx).','API Types: REST, GraphQL, gRPC, WebSocket, SOAP and Event-Driven.','Full path: Client → DNS → HAProxy Router → Service → Pod → API Server.','Consolidated map of networking, proxies and API protocols.'],
  containers:['Without containers, version mismatches between laptop and server break apps.','OCI Image packages base OS + libraries + code in read-only layers.','Container is a Linux process isolated by namespaces, cgroups and SELinux.','VM (GBs, slow boot) vs Container (MBs, millisecond boot).','Registry stores images and CRI-O pulls them onto workers.','Full cycle: Registry → OCI Image → CRI-O Container.'],
  podsandworkers:['Workers are the machines running applications in the cluster.','Pod is the wrapper around the container, with its own IP and volumes.','Multi-container Pod: main app + sidecar sharing localhost.','Pods are disposable: when they die, new ones spawn with a new IP.','Hierarchy: Worker → Pod → Container.'],
  planes:['Control Plane (management) separated from Data Plane (execution).','Control Plane: API Server, etcd, Scheduler and Controllers.','Data Plane: Workers, CRI-O, OVN-K8s and HAProxy Router serving users.','If Control Plane goes down, apps on the Data Plane keep serving traffic.','Complete view: Control Plane decides, Data Plane executes.'],
  yamlapi:['oc sends HTTP/JSON requests to the API Server.','Imperative (commands) vs Declarative (desired-state YAML).','The 4 YAML blocks: apiVersion, kind, metadata and spec.','oc apply writes to etcd and controllers create Pods on workers.','Full flow: YAML → API Server → etcd → running Pods.'],
  intro:['A single server handling users.','Without an orchestrator, failures and updates require manual intervention.','OpenShift control plane takes over orchestration of RHCOS workers.','oc new-app automates BuildConfig, ImageStream, Deployment and Route.','Full flow: users → Router → Pods on workers.'],
  layers:['Linux kernel (cgroups, namespaces, SELinux) on an RHCOS node.','CRI-O running containers from OCI images.','Kubernetes core managing Pods, Deployments and Services.','OpenShift enterprise layer: Routes, OAuth, SCC, S2I and OLM.','Complete view of all 4 stack layers.'],
  abstractions:['Namespace (K8s) vs Project (OpenShift with RBAC and UID range).','Ingress (K8s) vs Route (built-in HAProxy Router with TLS).','Pod Security Standards (K8s) vs SCC (restricted-v2 by default).','External Dockerfile vs S2I BuildConfig + ImageStream.','Full equivalence between Kubernetes and OpenShift.'],
  api:['oc api-resources lists available Group/Version/Kind types.','oc explain queries the OpenAPI schema straight from the API Server.','Admission pipeline: AuthN → RBAC → Mutating → Validating/SCC → etcd.','DeploymentConfig deprecated in favor of apps/v1 Deployment.','Core Kubernetes and OpenShift API groups.'],
  cluster:['Control plane managing 3 RHCOS workers.','oc get co shows health of authentication, ingress and other operators.','MachineConfigPool coordinates immutable RHCOS configuration.','CRI-O runs containers on each worker.','Healthy and synchronized cluster.'],
  projects:['oc new-project creates the Project with isolation and permissions.','dev-user with admin access only in loja-dev.','Project Template injects LimitRange and ResourceQuota automatically.','oc status maps Route → Service → Pods in the Project.','Separate environments in distinct Projects.'],
  builds:['Git + UBI Builder enter the S2I BuildConfig.','Build Pod compiles and pushes image to Internal Registry and ImageStream.','Binary Build (--from-dir) uploads local code directly to BuildConfig.','New ImageStream tag triggers rollout on workers.','Build failure preserves the previous working version.','Complete pipeline from Git to running Pods.'],
  pods:['Simple Pod with api container and its own IP.','Multi-container Pod with shared volume and sidecar.','Probe failure removes Pod from service.','Deployment recreates a healthy Pod automatically.','3 active replicas spread across workers.'],
  workloads:['DaemonSet keeps 1 agent Pod on every worker.','StatefulSet maintains fixed identity db-0, db-1, db-2.','Jobs run to completion and exit.','DaemonSet, StatefulSet and CronJob side by side.'],
  rollout:['Service load-balancing traffic to 3 v1 replicas.','RollingUpdate gradually replacing with v2.','Rollback returns to v1 after v2 failure.','Route splitting Canary traffic: 80% v1 and 20% v2.','Rollout completed with 100% on v2.'],
  appexamples:['3-tier architecture: TLS Route → Web → API → PostgreSQL.','API built via S2I receiving ConfigMap and Secret.','NetworkPolicy allowing only API → DB on port 5432.','HPA scaling the API automatically under heavy load.','Pod with initContainer (waits for DB) + log sidecar.'],
  distapps:['Central Hub (ACM + GitOps) managing Edge clusters (SNO / MicroShift).','AMQ Streams (Kafka) + KEDA-scaled consumers + OpenShift AI.','Industrial telemetry: OPC-UA / MQTT at the edge → Time-Series → Grafana.','Knative Serverless waking functions on demand (Scale 0 → N).','Comparison of 5 distributed OpenShift architecture patterns.'],
  service:['ClusterIP Service load-balancing internally across Pods.','HTTP Route exposing the Service to external users.','Edge Route: TLS terminates at the HAProxy Router.','Passthrough Route: TLS goes straight to the Pod.','Re-encrypt Route: TLS to Router and new TLS to Pod.'],
  network:['Each Pod gets an IP on the OVN-Kubernetes network.','OVN-K8s routes traffic between nodes.','OpenShift DNS resolves the Service name to ClusterIP.','Full path: Route → Service → Pods.'],
  netpol:['Without NetworkPolicy, rogue Pod reaches the database.','deny-all policy blocks all incoming traffic.','Rule allows only the authorized frontend namespace.','Zero-trust isolation active between Projects.'],
  rbac:['User authenticates via TLS against HTPasswd IdP (Secret in openshift-config).','RoleBinding grants edit only in Project loja.','ClusterRoleBinding grants cluster-admin across all Projects.','Group devs grants permissions for the whole team.','Request passes through OAuth (TLS) → RBAC → SCC.'],
  scc:['restricted-v2 SCC applies random UID to the Pod.','Image requiring UID 0 is blocked by default SCC.','Dedicated ServiceAccount receives anyuid SCC.','Standard apps on restricted-v2 and legacy isolated in its own SA.'],
  config:['ConfigMap injects env vars and configs into Pods.','Secret protects passwords and keys.','Kustomize applies base + production overlay.','ConfigMaps and Secrets separated from the image.'],
  storage:['PVC requests volume from default StorageClass.','StorageClass provisions PV and binds it to PVC (Bound).','RWX volume shared across multiple Pods.','Flow: Pod → PVC → PV.'],
  sched:['ResourceQuota and LimitRange control Project consumption.','Taint on worker-3 blocks regular Pod scheduling.','HPA scales replicas automatically on high CPU.','Quotas + HPA keeping stability and elasticity.'],
  operators:['OperatorHub + OperatorGroup + Subscription start installation via OLM.','InstallPlan approves and installs the Operator CSV.','Operator watches Custom Resource and creates StatefulSet DB.','ClusterOperators (co) manage the OpenShift platform itself.','OLM managing the full lifecycle.'],
  gitops:['ArgoCD keeps the cluster synced with Git.','Manual edit causes OutOfSync and is reverted by ArgoCD.','Tekton Pipeline builds and publishes the image.','CI (Tekton) + CD (ArgoCD) integrated.'],
  observability:['Built-in Prometheus monitoring cluster in openshift-monitoring.','User Workload Monitoring enabled via ConfigMap.','ServiceMonitor targeting svc/api:web (/metrics).','Vector forwarding logs via ClusterLogForwarder to LokiStack.','Centralized metrics and logs for platform and apps.'],
  nodefail:['Three healthy workers running replicas.','Worker-2 goes down and enters NotReady.','oc adm drain moves Pods immediately to another node.','MachineConfigPool updates and reboots the node safely.','Cluster recovered with all replicas active.'],
  upgrades:['ClusterVersion managing upgrade to 4.18.8.','CVO + MCO updating RHCOS nodes in a rolling fashion.','etcd backup saved via cluster-backup.sh.','OADP (Velero) backing up app + PV to S3.','Complete view of upgrades, etcd backup and OADP.'],
  trouble:['oc get events spots Pending or CrashLoop Pods.','oc secrets link fixes ImagePullBackOff from private registries.','oc logs --previous shows the previous container crash.','oc debug node/ opens privileged shell on worker-1.','oc get co highlights Degraded ClusterOperator for diagnosis.','Cluster verified and healthy.']
}
};
