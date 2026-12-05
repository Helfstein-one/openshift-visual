/* OpenShift Visual — js/term/lessons.js
   Dados do terminal simulado por lição e passo. */
(function(){
const LESSONS=['linuxbasics','netproxy','containers','podsandworkers','planes','yamlapi','layers','abstractions','api','cluster','projects','builds','pods','workloads','rollout','appexamples','distapps','service','network','netpol','rbac','scc','config','storage','sched','operators','gitops','observability','nodefail','upgrades','trouble'];
const OV={
 linuxbasics:{all:{chips:['id','ps aux','ss -tulpn','curl http://api:8080']}},
 netproxy:{all:{chips:['ip addr','nslookup api.loja-dev.svc.cluster.local','curl -v http://api:8080','oc get --raw /api/v1/namespaces']}},
 containers:{all:{chips:['crictl ps','oc get is']}},
 podsandworkers:{all:{chips:['oc get nodes','oc get pods -o wide']}},
 planes:{all:{chips:['oc get co','oc get pods','oc get nodes']}},
 yamlapi:{all:{chips:['oc whoami','oc create deploy api --image=nginx --dry-run=client -o yaml','oc apply -f deployment.yaml']}},
 api:{all:{chips:['oc api-resources','oc explain route.spec.tls','ls','cat route-edge.yaml']}},
 observability:{all:{chips:['oc get pods -n openshift-monitoring','oc apply -f servicemonitor.yaml','cat servicemonitor.yaml']}},
 upgrades:{all:{chips:['oc get clusterversion','oc adm upgrade','oc debug node/master-1']}},
 layers:{all:{chips:['oc get deploy,svc','oc get co,route,scc']}},
 abstractions:{all:{chips:['oc new-project loja','oc expose svc/web','oc get scc','oc new-app https://github.com/org/api']}},
 appexamples:{all:{chips:['oc status','oc new-app python:3.11~https://github.com/org/api','oc apply -f app-3tier.yaml','oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70']}},
 distapps:{all:{chips:['oc get managedclusters','oc get kafka,sts','oc get pods -A']}},
 cluster:{
  all:{chips:['oc get nodes','oc get co','oc get mcp','oc get pods -n openshift-apiserver']}
 },
 projects:{
  all:{chips:['oc new-project loja-dev','oc projects','oc status'],
       challenge:{pt:'Desafio: crie um novo Project chamado app-homolog usando oc.',en:'Challenge: create a new Project named app-homolog using oc.',match:/^oc\s+new-project\s+app-homolog\b/}}
 },
 builds:{
  all:{chips:['oc new-app python:3.11~https://github.com/org/api','oc logs bc/api -f','oc get is','oc start-build api --follow'],
       challenge:{pt:'Desafio: dispare manualmente um build do BuildConfig api acompanhando os logs.',en:'Challenge: manually trigger a build for BuildConfig api and follow logs.',match:/^oc\s+start-build\s+api\s+(--follow|-F)\b/}}
 },
 pods:{
  all:{chips:['oc get pods -o wide','oc describe pod api','oc set probe deploy/api --readiness --get-url=http://:8080/health']}
 },
 workloads:{
  all:{chips:['oc get ds -A','oc get sts','oc create job relatorio --image=ubi9 -- echo ok']}
 },
 rollout:{
  all:{chips:['oc get deploy loja','oc set image deploy/loja app=quay.io/org/loja:2.0','oc rollout undo deploy/loja','oc set route-backends loja svc-v1=80 svc-v2=20']}
 },
 service:{
  all:{chips:['oc get svc,endpoints','oc expose svc/api','oc create route edge --service=api','oc get routes'],
       challenge:{pt:'Desafio: crie uma Route com terminação TLS edge para o Service api.',en:'Challenge: create an edge TLS Route for Service api.',match:/^oc\s+create\s+route\s+edge\b.*--service=api\b/}}
 },
 network:{
  all:{chips:['oc get network.config cluster -o yaml','oc exec web -- nslookup db.dados.svc']}
 },
 netpol:{
  all:{chips:['oc get netpol','oc apply -f deny-all.yaml','oc apply -f allow-web-to-db.yaml']}
 },
 rbac:{
  all:{chips:['oc whoami','oc adm policy add-role-to-user edit ana -n loja','oc adm groups new devs ana']}
 },
 scc:{
  all:{chips:['oc get scc','oc create sa legacy-sa','oc adm policy add-scc-to-user anyuid -z legacy-sa','oc get events'],
       challenge:{pt:'Desafio: associe a SCC anyuid à ServiceAccount legacy-sa.',en:'Challenge: bind the anyuid SCC to ServiceAccount legacy-sa.',match:/^oc\s+adm\s+policy\s+add-scc-to-user\s+anyuid\s+-z\s+legacy-sa\b/}}
 },
 config:{
  all:{chips:['oc create cm app-cfg --from-literal=ENV=prod','oc create secret generic db-pass --from-literal=PASS=s3cr3t','oc apply -k overlays/prod']}
 },
 storage:{
  all:{chips:['oc get sc','oc get pv,pvc','oc describe pvc dados-pvc']}
 },
 sched:{
  all:{chips:['oc get quota','oc adm taint nodes worker-3 dedicated=gpu:NoSchedule','oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70']}
 },
 operators:{
  all:{chips:['oc get packagemanifests','oc get sub,csv -A','oc get crd']}
 },
 gitops:{
  all:{chips:['oc get applications -n openshift-gitops','oc get pipelineruns']}
 },
 nodefail:{
  all:{chips:['oc get nodes','oc adm drain worker-2 --ignore-daemonsets --delete-emptydir-data','oc adm uncordon worker-2','oc get mcp']}
 },
 trouble:{
  all:{chips:['oc get events --sort-by=.lastTimestamp','oc logs pod/api --previous','oc debug node/worker-1','oc get co','oc adm must-gather'],
       challenge:{pt:'Desafio: abra um shell de debug no nó worker-1 sem SSH.',en:'Challenge: open a debug shell on worker-1 without SSH.',match:/^oc\s+debug\s+node\/worker-1\b/}}
 }
};

const FILES={
 'deployment.yaml':`apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels:
    app: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
      - name: api
        image: quay.io/org/api:1.0
        ports:
        - containerPort: 8080`,
 'route-edge.yaml':`apiVersion: route.openshift.io/v1
kind: Route
metadata:
  name: api
spec:
  to:
    kind: Service
    name: api
  tls:
    termination: edge
    insecureEdgeTerminationPolicy: Redirect`,
 'deny-all.yaml':`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-all
spec:
  podSelector: {}
  policyTypes:
  - Ingress`,
 'allow-web-to-db.yaml':`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-web-to-db
spec:
  podSelector:
    matchLabels:
      app: db
  policyTypes:
  - Ingress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          kubernetes.io/metadata.name: frontend
      podSelector:
        matchLabels:
          app: web
    ports:
    - protocol: TCP
      port: 5432`,
 'oauth-htpasswd.yaml':`apiVersion: config.openshift.io/v1
kind: OAuth
metadata:
  name: cluster
spec:
  identityProviders:
  - name: my_htpasswd_provider
    mappingMethod: claim
    type: HTPasswd
    htpasswd:
      fileData:
        name: htpass-secret`,
 'app-3tier.yaml':`apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels: {app: api}
  template:
    metadata:
      labels: {app: api}
    spec:
      initContainers:
      - name: wait-db
        image: registry.access.redhat.com/ubi9/ubi-minimal
        command: ['sh', '-c', 'until nc -z db 5432; do sleep 2; done']
      containers:
      - name: api
        image: quay.io/org/api:1.0
        envFrom:
        - configMapRef: {name: api-cfg}
        - secretRef: {name: db-creds}
        readinessProbe:
          httpGet: {path: /ready, port: 8080}`,
 'downward-api.yaml':`apiVersion: apps/v1
kind: Deployment
metadata:
  name: meta-app
spec:
  replicas: 1
  template:
    spec:
      containers:
      - name: app
        image: registry.access.redhat.com/ubi9/ubi:latest
        env:
        - name: POD_NAME
          valueFrom:
            fieldRef:
              fieldPath: metadata.name`,
 'servicemonitor.yaml':`apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: api-monitor
spec:
  selector:
    matchLabels: {app: api}
  endpoints:
  - port: web
    path: /metrics
    interval: 15s`,
 'proxy-cluster.yaml':`apiVersion: config.openshift.io/v1
kind: Proxy
metadata:
  name: cluster
spec:
  httpProxy: http://proxy.empresa.local:3128
  httpsProxy: http://proxy.empresa.local:3128
  noProxy: .cluster.local,.svc,10.128.0.0/14,172.30.0.0/16`,
 'kafka-cluster.yaml':`apiVersion: kafka.strimzi.io/v1beta2
kind: Kafka
metadata:
  name: eventos-cluster
  namespace: dados
spec:
  kafka:
    replicas: 3
    storage:
      type: persistent-claim
      size: 100Gi
      class: gp3-csi`,
 'knative-service.yaml':`apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: processa-alerta
  namespace: iiot
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/min-scale: "0"
        autoscaling.knative.dev/max-scale: "20"
    spec:
      containers:
      - image: quay.io/org/iiot-worker:1.0`,
 'Containerfile':`FROM registry.access.redhat.com/ubi9/python-311:latest
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN chgrp -R 0 /app && chmod -R g=u /app
USER 1001
EXPOSE 8080
CMD ["gunicorn", "-b", "0.0.0.0:8080", "app:app"]`,
 'pvc-dados.yaml':`apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: dados-pvc
spec:
  accessModes: ["ReadWriteOnce"]
  storageClassName: gp3-csi
  resources:
    requests:
      storage: 10Gi`,
 'quota-limits.yaml':`apiVersion: v1
kind: ResourceQuota
metadata:
  name: loja-quota
spec:
  hard:
    pods: "10"
    requests.cpu: "2"
    limits.memory: "4Gi"`,
 'argocd-app.yaml':`apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: loja-prod
  namespace: openshift-gitops
spec:
  project: default
  source:
    repoURL: https://github.com/org/gitops-loja
    targetRevision: main
    path: overlays/prod
  destination:
    server: https://kubernetes.default.svc
    namespace: loja-prod
  syncPolicy:
    automated:
      prune: true
      selfHeal: true`,
 'kustomization.yaml':`apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
- ../../base
patches:
- target: { kind: Deployment, name: api }
  patch: |-
    - op: replace
      path: /spec/replicas
      value: 4`
};

const LS={
 _default:['deployment.yaml','route-edge.yaml','app-3tier.yaml'],
 netproxy:['proxy-cluster.yaml','route-edge.yaml'],
 containers:['Containerfile','deployment.yaml'],
 distapps:['kafka-cluster.yaml','knative-service.yaml'],
 appexamples:['app-3tier.yaml','downward-api.yaml','route-edge.yaml'],
 netpol:['deny-all.yaml','allow-web-to-db.yaml'],
 service:['route-edge.yaml'],
 rbac:['oauth-htpasswd.yaml'],
 config:['kustomization.yaml','downward-api.yaml'],
 storage:['pvc-dados.yaml'],
 sched:['quota-limits.yaml'],
 gitops:['argocd-app.yaml'],
 operators:['servicemonitor.yaml'],
 observability:['servicemonitor.yaml'],
 api:['route-edge.yaml','downward-api.yaml']
};

window.K8STERM_DATA={LESSONS,OV,FILES,LS,FILEV:{},CMT_EN:{}};
})();
