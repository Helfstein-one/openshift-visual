/* OpenShift Visual — data/labs/exams.js
   Simulador prático (Hands-on Labs) para EX280 (10 tarefas), EX288 (7 tarefas) e EX380 (4 tarefas). */
window.OCPLABS = {
  ex280: {
    id: 'ex280',
    name: 'EX280 · Hands-on Lab',
    minutes: 180,
    seed: {
      project: 'default',
      projects: ['loja-web', 'dados', 'legacy-app'],
      deployments: [
        { ns: 'loja-web', name: 'frontend', replicas: 2, image: 'quay.io/org/frontend:1.0', sa: 'default' },
        { ns: 'legacy-app', name: 'old-api', replicas: 1, image: 'quay.io/org/legacy-root:1.0', sa: 'default', requireAnyuid: true },
        { ns: 'dados', name: 'postgres', replicas: 1, image: 'registry.redhat.io/rhel9/postgresql-15:latest', sa: 'default' }
      ],
      services: [
        { ns: 'loja-web', name: 'frontend', type: 'ClusterIP', ip: '172.30.15.10', port: 8080, selector: { app: 'frontend' } },
        { ns: 'dados', name: 'postgres', type: 'ClusterIP', ip: '172.30.15.20', port: 5432, selector: { app: 'postgres' } }
      ],
      routes: [
        { ns: 'loja-web', name: 'frontend', host: 'frontend-loja-web.apps.ocp.local', service: 'frontend', port: '8080', tls: 'None', weights: [] }
      ]
    },
    tasks: [
      {
        id: 't1',
        pt: { title: '1. Configurar Identity Provider HTPasswd (OAuth)', desc: 'Crie `users.htpasswd` com `admin1` / `redhat123` (`htpasswd`), crie o Secret `htpass-secret` em `openshift-config` e configure `OAuth/cluster` (`oc edit oauth/cluster`).', hint: 'htpasswd -c -B -b users.htpasswd admin1 redhat123 && oc create secret generic htpass-secret --from-file=htpasswd=users.htpasswd -n openshift-config && oc edit oauth/cluster' },
        en: { title: '1. Configure HTPasswd Identity Provider (OAuth)', desc: 'Create `users.htpasswd` with `admin1` / `redhat123` (`htpasswd`), create Secret `htpass-secret` in `openshift-config`, and configure `OAuth/cluster`.', hint: 'htpasswd -c -B -b users.htpasswd admin1 redhat123 && oc create secret generic htpass-secret --from-file=htpasswd=users.htpasswd -n openshift-config && oc edit oauth/cluster' },
        verify(sb) {
          const sec = sb.cluster.secrets.find(s => s.ns === 'openshift-config' && s.name === 'htpass-secret');
          const idps = sb.cluster.oauth?.spec?.identityProviders || [];
          const hasIdp = idps.some(p => String(p.type).toLowerCase() === 'htpasswd' && p.htpasswd?.fileData?.name === 'htpass-secret');
          const hasUser = (sb.vfs['/home/student/users.htpasswd'] || '').includes('admin1:');
          if (!hasUser) return { ok: false, pt: 'Arquivo users.htpasswd com admin1 não encontrado.', en: 'users.htpasswd with admin1 not found.' };
          if (!sec) return { ok: false, pt: 'Secret htpass-secret não encontrado em openshift-config.', en: 'Secret htpass-secret not found in openshift-config.' };
          if (!hasIdp) return { ok: false, pt: 'OAuth/cluster não referencia htpass-secret.', en: 'OAuth/cluster does not reference htpass-secret.' };
          return { ok: true, pt: 'HTPasswd OAuth configurado!', en: 'HTPasswd OAuth configured!' };
        }
      },
      {
        id: 't2',
        pt: { title: '2. Remover kubeadmin & conceder cluster-admin', desc: 'Conceda `cluster-admin` ao usuário `admin1` e remova o secret `kubeadmin` do namespace `kube-system`.', hint: 'oc adm policy add-cluster-role-to-user cluster-admin admin1 && oc delete secret kubeadmin -n kube-system' },
        en: { title: '2. Remove kubeadmin & grant cluster-admin', desc: 'Grant `cluster-admin` to `admin1` and delete the `kubeadmin` secret from `kube-system`.', hint: 'oc adm policy add-cluster-role-to-user cluster-admin admin1 && oc delete secret kubeadmin -n kube-system' },
        verify(sb) {
          const rb = sb.cluster.rolebindings.find(x => x.ns === '*' && x.role === 'cluster-admin' && x.subject === 'admin1');
          if (!rb) return { ok: false, pt: 'cluster-admin ainda não foi concedido a admin1.', en: 'cluster-admin not granted to admin1 yet.' };
          if (!sb.cluster.kubeadminRemoved) return { ok: false, pt: 'Secret kubeadmin em kube-system ainda existe.', en: 'Secret kubeadmin in kube-system still exists.' };
          return { ok: true, pt: 'cluster-admin concedido e kubeadmin removido!', en: 'cluster-admin granted and kubeadmin removed!' };
        }
      },
      {
        id: 't3',
        pt: { title: '3. Criar Group e aplicar RBAC', desc: 'Crie o grupo `devops` com `admin1` e conceda `edit` ao grupo `devops` em `loja-web`.', hint: 'oc adm groups new devops admin1 && oc adm policy add-role-to-group edit devops -n loja-web' },
        en: { title: '3. Create Group and bind RBAC', desc: 'Create group `devops` with `admin1` and grant `edit` to `devops` in `loja-web`.', hint: 'oc adm groups new devops admin1 && oc adm policy add-role-to-group edit devops -n loja-web' },
        verify(sb) {
          const g = sb.cluster.groups.find(x => x.name === 'devops' && x.users.includes('admin1'));
          const rb = sb.cluster.rolebindings.find(x => x.ns === 'loja-web' && x.role === 'edit' && x.subject === 'devops');
          if (!g || !rb) return { ok: false, pt: 'Grupo devops ou RoleBinding edit em loja-web ausente.', en: 'Group devops or RoleBinding edit in loja-web missing.' };
          return { ok: true, pt: 'Grupo e RBAC configurados!', en: 'Group and RBAC configured!' };
        }
      },
      {
        id: 't4',
        pt: { title: '4. Corrigir Pod bloqueado por SCC (anyuid)', desc: 'Em `legacy-app`, crie a ServiceAccount `legacy-sa`, associe `anyuid` a ela e configure `deploy/old-api` para usá-la.', hint: 'oc project legacy-app && oc create sa legacy-sa && oc adm policy add-scc-to-user anyuid -z legacy-sa && oc set sa deploy/old-api legacy-sa' },
        en: { title: '4. Fix Pod blocked by SCC (anyuid)', desc: 'In `legacy-app`, create ServiceAccount `legacy-sa`, bind `anyuid` to it, and assign it to `deploy/old-api`.', hint: 'oc project legacy-app && oc create sa legacy-sa && oc adm policy add-scc-to-user anyuid -z legacy-sa && oc set sa deploy/old-api legacy-sa' },
        verify(sb) {
          const pods = sb.cluster.pods.filter(p => p.ns === 'legacy-app' && p.owner === 'old-api');
          if (!pods.length || !pods.every(p => p.status === 'Running' && p.sa === 'legacy-sa')) return { ok: false, pt: 'Pods de old-api ainda não estão Running com legacy-sa.', en: 'old-api pods not Running with legacy-sa yet.' };
          return { ok: true, pt: 'ServiceAccount + anyuid aplicados!', en: 'ServiceAccount + anyuid applied!' };
        }
      },
      {
        id: 't5',
        pt: { title: '5. Expor Route segura com TLS Edge', desc: 'Em `loja-web`, reconfigure a Route `frontend` para `edge` TLS com hostname `loja.apps.ocp.local`.', hint: 'oc delete route frontend -n loja-web && oc create route edge frontend --service=frontend --hostname=loja.apps.ocp.local -n loja-web' },
        en: { title: '5. Expose secure Edge TLS Route', desc: 'In `loja-web`, reconfigure Route `frontend` to `edge` TLS with hostname `loja.apps.ocp.local`.', hint: 'oc delete route frontend -n loja-web && oc create route edge frontend --service=frontend --hostname=loja.apps.ocp.local -n loja-web' },
        verify(sb) {
          const r = sb.cluster.routes.find(x => x.ns === 'loja-web' && x.name === 'frontend');
          if (!r || r.tls !== 'edge' || r.host !== 'loja.apps.ocp.local') return { ok: false, pt: 'Route frontend precisa ter tls=edge e host=loja.apps.ocp.local.', en: 'Route frontend must have tls=edge and host=loja.apps.ocp.local.' };
          return { ok: true, pt: 'Route Edge TLS configurada!', en: 'Edge TLS Route configured!' };
        }
      },
      {
        id: 't6',
        pt: { title: '6. Gerar cert com openssl & Route Re-encrypt', desc: 'Gere um certificado (`openssl req -x509 -keyout db.key -out db.crt`) e crie uma Route `reencrypt` chamada `postgres-sec` para o Service `postgres` em `dados` usando `--dest-ca-cert=db.crt`.', hint: 'openssl req -x509 -keyout db.key -out db.crt && oc create route reencrypt postgres-sec --service=postgres --dest-ca-cert=db.crt -n dados' },
        en: { title: '6. Generate cert with openssl & Re-encrypt Route', desc: 'Generate a cert (`openssl req -x509 -keyout db.key -out db.crt`) and create a `reencrypt` Route named `postgres-sec` for Service `postgres` in `dados` using `--dest-ca-cert=db.crt`.', hint: 'openssl req -x509 -keyout db.key -out db.crt && oc create route reencrypt postgres-sec --service=postgres --dest-ca-cert=db.crt -n dados' },
        verify(sb) {
          const crt = sb.vfs['/home/student/db.crt'];
          const r = sb.cluster.routes.find(x => x.ns === 'dados' && x.name === 'postgres-sec' && x.tls === 'reencrypt');
          if (!crt) return { ok: false, pt: 'Arquivo db.crt não encontrado.', en: 'db.crt file not found.' };
          if (!r || !r.destCa) return { ok: false, pt: 'Route reencrypt postgres-sec com --dest-ca-cert não encontrada em dados.', en: 'Reencrypt route postgres-sec with --dest-ca-cert not found in dados.' };
          return { ok: true, pt: 'Certificado e Route Re-encrypt configurados!', en: 'Cert and Re-encrypt Route configured!' };
        }
      },
      {
        id: 't7',
        pt: { title: '7. Configurar Project Template & LimitRange', desc: 'Gere o template padrão (`oc adm create-bootstrap-project-template -o yaml > tmpl.yaml`), aplique-o em `openshift-config` e configure `project.config.openshift.io/cluster` (`oc edit project.config.openshift.io/cluster`) com `projectRequestTemplate.name: project-request`.', hint: 'oc adm create-bootstrap-project-template -o yaml > tmpl.yaml && oc apply -f tmpl.yaml -n openshift-config && oc edit project.config.openshift.io/cluster' },
        en: { title: '7. Configure Project Template', desc: 'Generate the bootstrap template (`oc adm create-bootstrap-project-template -o yaml > tmpl.yaml`), apply it in `openshift-config`, and set `projectRequestTemplate.name: project-request` in `project.config.openshift.io/cluster`.', hint: 'oc adm create-bootstrap-project-template -o yaml > tmpl.yaml && oc apply -f tmpl.yaml -n openshift-config && oc edit project.config.openshift.io/cluster' },
        verify(sb) {
          const tmpl = sb.cluster.templates.find(x => x.ns === 'openshift-config' && x.name === 'project-request');
          const cfg = sb.cluster.projectConfig?.spec?.projectRequestTemplate?.name;
          if (!tmpl) return { ok: false, pt: 'Template project-request não encontrado em openshift-config.', en: 'Template project-request not found in openshift-config.' };
          if (cfg !== 'project-request') return { ok: false, pt: 'project.config.openshift.io/cluster ainda não aponta para project-request.', en: 'project.config.openshift.io/cluster does not point to project-request yet.' };
          return { ok: true, pt: 'Project Template configurado!', en: 'Project Template configured!' };
        }
      },
      {
        id: 't8',
        pt: { title: '8. Provisionar PVC com StorageClass RWX', desc: 'Crie e aplique um `PersistentVolumeClaim` chamado `shared-data` em `loja-web` pedindo `5Gi`, `ReadWriteMany` e `storageClassName: ocs-storagecluster-cephfs`.', hint: 'vi pvc.yaml && oc apply -f pvc.yaml -n loja-web' },
        en: { title: '8. Provision RWX PVC via StorageClass', desc: 'Create and apply a `PersistentVolumeClaim` named `shared-data` in `loja-web` requesting `5Gi`, `ReadWriteMany` and `storageClassName: ocs-storagecluster-cephfs`.', hint: 'vi pvc.yaml && oc apply -f pvc.yaml -n loja-web' },
        verify(sb) {
          const p = sb.cluster.pvcs.find(x => x.ns === 'loja-web' && x.name === 'shared-data');
          if (!p || p.mode !== 'ReadWriteMany' || p.sc !== 'ocs-storagecluster-cephfs' || p.status !== 'Bound') return { ok: false, pt: 'PVC shared-data deve estar Bound com RWX e ocs-storagecluster-cephfs.', en: 'PVC shared-data must be Bound with RWX and ocs-storagecluster-cephfs.' };
          return { ok: true, pt: 'PVC shared-data criado e Bound!', en: 'PVC shared-data created and Bound!' };
        }
      },
      {
        id: 't9',
        pt: { title: '9. Drenar worker-3 para manutenção', desc: 'Coloque `worker-3` em manutenção movendo seus Pods com `oc adm drain`.', hint: 'oc adm drain worker-3 --ignore-daemonsets --delete-emptydir-data' },
        en: { title: '9. Drain worker-3 for maintenance', desc: 'Drain `worker-3` safely with `oc adm drain`.', hint: 'oc adm drain worker-3 --ignore-daemonsets --delete-emptydir-data' },
        verify(sb) {
          const nd = sb.cluster.nodes.find(n => n.name === 'worker-3');
          const podsOnW3 = sb.cluster.pods.filter(p => p.node === 'worker-3');
          if (!nd || nd.sched || podsOnW3.length > 0) return { ok: false, pt: 'worker-3 ainda está agendável ou possui Pods.', en: 'worker-3 is still schedulable or has Pods.' };
          return { ok: true, pt: 'worker-3 drenado!', en: 'worker-3 drained!' };
        }
      },
      {
        id: 't10',
        pt: { title: '10. Inspecionar logs do nó worker-1', desc: 'Colete os logs do kubelet do nó `worker-1` usando `oc adm node-logs worker-1`.', hint: 'oc adm node-logs worker-1' },
        en: { title: '10. Inspect worker-1 node logs', desc: 'Fetch kubelet logs from `worker-1` using `oc adm node-logs worker-1`.', hint: 'oc adm node-logs worker-1' },
        verify(sb) {
          if (!sb.cluster.nodeLogsChecked.includes('worker-1')) return { ok: false, pt: 'Execute oc adm node-logs worker-1.', en: 'Run oc adm node-logs worker-1.' };
          return { ok: true, pt: 'Logs de worker-1 inspecionados!', en: 'worker-1 logs inspected!' };
        }
      }
    ]
  },

  ex288: {
    id: 'ex288',
    name: 'EX288 · Hands-on Lab',
    minutes: 180,
    seed: {
      project: 'app-dev',
      projects: ['app-dev'],
      deployments: [
        { ns: 'app-dev', name: 'api', replicas: 2, image: 'quay.io/org/api:broken', sa: 'default', broken: true }
      ],
      buildconfigs: [
        { ns: 'app-dev', name: 'api', type: 'Source', from: 'https://github.com/org/api', latest: 1, env: [] }
      ],
      secrets: [
        { ns: 'app-dev', name: 'db-creds', type: 'Opaque', data: { user: 'YWRtaW4=' } }
      ],
      services: [
        { ns: 'app-dev', name: 'svc-v1', type: 'ClusterIP', ip: '172.30.30.1', port: 8080, selector: { app: 'loja', ver: 'v1' } },
        { ns: 'app-dev', name: 'svc-v2', type: 'ClusterIP', ip: '172.30.30.2', port: 8080, selector: { app: 'loja', ver: 'v2' } }
      ],
      routes: [
        { ns: 'app-dev', name: 'loja', host: 'loja-app-dev.apps.ocp.local', service: 'svc-v1', port: '8080', tls: 'None', weights: [] }
      ]
    },
    tasks: [
      {
        id: 'd1',
        pt: { title: '1. Corrigir imagem quebrada do Deployment api', desc: 'Atualize a imagem de `deploy/api` em `app-dev` para `quay.io/org/api:1.0` e verifique se os Pods ficam `Running`.', hint: 'oc set image deploy/api api=quay.io/org/api:1.0 -n app-dev' },
        en: { title: '1. Fix broken image on Deployment api', desc: 'Update `deploy/api` image in `app-dev` to `quay.io/org/api:1.0` and verify Pods are `Running`.', hint: 'oc set image deploy/api api=quay.io/org/api:1.0 -n app-dev' },
        verify(sb) {
          const d = sb.cluster.deployments.find(x => x.ns === 'app-dev' && x.name === 'api');
          const pods = sb.cluster.pods.filter(p => p.ns === 'app-dev' && p.owner === 'api');
          if (!d || d.image !== 'quay.io/org/api:1.0' || !pods.every(p => p.status === 'Running')) return { ok: false, pt: 'Deployment api precisa usar quay.io/org/api:1.0.', en: 'Deployment api must use quay.io/org/api:1.0.' };
          return { ok: true, pt: 'Imagem corrigida!', en: 'Image fixed!' };
        }
      },
      {
        id: 'd2',
        pt: { title: '2. Injetar ConfigMap no Deployment api', desc: 'Crie o ConfigMap `api-cfg` com `APP_ENV=production` e injete em `deploy/api` com `oc set env`.', hint: 'oc create cm api-cfg --from-literal=APP_ENV=production && oc set env deploy/api --from=configmap/api-cfg' },
        en: { title: '2. Inject ConfigMap into Deployment api', desc: 'Create ConfigMap `api-cfg` with `APP_ENV=production` and inject it into `deploy/api` using `oc set env`.', hint: 'oc create cm api-cfg --from-literal=APP_ENV=production && oc set env deploy/api --from=configmap/api-cfg' },
        verify(sb) {
          const cm = sb.cluster.configmaps.find(x => x.ns === 'app-dev' && x.name === 'api-cfg' && x.data?.APP_ENV === 'production');
          const d = sb.cluster.deployments.find(x => x.ns === 'app-dev' && x.name === 'api');
          if (!cm || !d?.envFrom?.some(e => String(e).includes('api-cfg'))) return { ok: false, pt: 'ConfigMap api-cfg não criado ou não injetado.', en: 'ConfigMap api-cfg not created or not injected.' };
          return { ok: true, pt: 'ConfigMap injetado!', en: 'ConfigMap injected!' };
        }
      },
      {
        id: 'd3',
        pt: { title: '3. Configurar Readiness e Liveness Probes', desc: 'Adicione `readinessProbe` e `livenessProbe` no `deploy/api` usando `oc set probe`.', hint: 'oc set probe deploy/api --readiness --liveness --get-url=http://:8080/healthz' },
        en: { title: '3. Configure Readiness and Liveness Probes', desc: 'Add both `readinessProbe` and `livenessProbe` to `deploy/api` using `oc set probe`.', hint: 'oc set probe deploy/api --readiness --liveness --get-url=http://:8080/healthz' },
        verify(sb) {
          const d = sb.cluster.deployments.find(x => x.ns === 'app-dev' && x.name === 'api');
          if (!d?.readiness || !d?.liveness) return { ok: false, pt: 'Configure --readiness e --liveness em deploy/api.', en: 'Configure --readiness and --liveness on deploy/api.' };
          return { ok: true, pt: 'Probes configuradas!', en: 'Probes configured!' };
        }
      },
      {
        id: 'd4',
        pt: { title: '4. Montar Secret db-creds como volume', desc: 'Monte o Secret `db-creds` no diretório `/etc/db` do `deploy/api` usando `oc set volume`.', hint: 'oc set volume deploy/api --add --secret-name=db-creds --mount-path=/etc/db' },
        en: { title: '4. Mount Secret db-creds as volume', desc: 'Mount Secret `db-creds` at `/etc/db` on `deploy/api` using `oc set volume`.', hint: 'oc set volume deploy/api --add --secret-name=db-creds --mount-path=/etc/db' },
        verify(sb) {
          const d = sb.cluster.deployments.find(x => x.ns === 'app-dev' && x.name === 'api');
          if (!d?.volumes?.some(v => v.secret === 'db-creds')) return { ok: false, pt: 'Secret db-creds ainda não montado em deploy/api.', en: 'Secret db-creds not mounted on deploy/api yet.' };
          return { ok: true, pt: 'Volume de Secret montado!', en: 'Secret volume mounted!' };
        }
      },
      {
        id: 'd5',
        pt: { title: '5. BuildConfig S2I env & Binary Build', desc: 'Defina `PIP_INDEX=custom` no `bc/api` (`oc set env bc/api`) e dispare um build binário (`oc start-build api --from-dir=.`).', hint: 'oc set env bc/api PIP_INDEX=custom && oc start-build api --from-dir=.' },
        en: { title: '5. S2I BuildConfig env & Binary Build', desc: 'Set `PIP_INDEX=custom` on `bc/api` (`oc set env bc/api`) and trigger a binary build (`oc start-build api --from-dir=.`).', hint: 'oc set env bc/api PIP_INDEX=custom && oc start-build api --from-dir=.' },
        verify(sb) {
          const bc = sb.cluster.buildconfigs.find(x => x.ns === 'app-dev' && x.name === 'api');
          if (!bc?.env?.includes('PIP_INDEX=custom') || !bc?.binary) return { ok: false, pt: 'Defina PIP_INDEX=custom em bc/api e rode oc start-build api --from-dir=.', en: 'Set PIP_INDEX=custom on bc/api and run oc start-build api --from-dir=.' };
          return { ok: true, pt: 'BuildConfig atualizado e binary build concluído!', en: 'BuildConfig updated and binary build completed!' };
        }
      },
      {
        id: 'd6',
        pt: { title: '6. Configurar Canary Split na Route loja', desc: 'Divida a Route `loja` em `80%` para `svc-v1` e `20%` para `svc-v2`.', hint: 'oc set route-backends loja svc-v1=80 svc-v2=20' },
        en: { title: '6. Configure Canary Split on Route loja', desc: 'Split Route `loja` `80%` to `svc-v1` and `20%` to `svc-v2`.', hint: 'oc set route-backends loja svc-v1=80 svc-v2=20' },
        verify(sb) {
          const rt = sb.cluster.routes.find(x => x.ns === 'app-dev' && x.name === 'loja');
          if (rt?.weights?.find(w => w.name === 'svc-v1')?.weight !== 80 || rt?.weights?.find(w => w.name === 'svc-v2')?.weight !== 20) return { ok: false, pt: 'Route loja deve ter svc-v1=80 e svc-v2=20.', en: 'Route loja must have svc-v1=80 and svc-v2=20.' };
          return { ok: true, pt: 'Canary 80/20 configurado!', en: 'Canary 80/20 configured!' };
        }
      },
      {
        id: 'd7',
        pt: { title: '7. Configurar HPA para deploy/api', desc: 'Crie um HPA para `deploy/api` com `--min=2`, `--max=6` e `--cpu-percent=70`.', hint: 'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70' },
        en: { title: '7. Configure HPA for deploy/api', desc: 'Create an HPA for `deploy/api` with `--min=2`, `--max=6` and `--cpu-percent=70`.', hint: 'oc autoscale deploy/api --min=2 --max=6 --cpu-percent=70' },
        verify(sb) {
          const h = sb.cluster.hpas.find(x => x.ns === 'app-dev' && x.name === 'api' && x.min === 2 && x.max === 6 && x.cpu === 70);
          if (!h) return { ok: false, pt: 'HPA para api (min=2, max=6, cpu=70) não encontrado.', en: 'HPA for api (min=2, max=6, cpu=70) not found.' };
          return { ok: true, pt: 'HPA configurado!', en: 'HPA configured!' };
        }
      },
      {
        id: 'd8',
        pt: { title: '8. Downward API & oc secrets link', desc: 'Vincule o Secret `db-creds` à ServiceAccount `default` para pull (`oc secrets link default db-creds --for=pull`) e aplique um Deployment `meta-app` que exponha `POD_NAME` via Downward API (`valueFrom.fieldRef.fieldPath: metadata.name`).', hint: 'oc secrets link default db-creds --for=pull && cat <<EOF > meta.yaml (Deployment meta-app com env POD_NAME fieldRef metadata.name) && oc apply -f meta.yaml' },
        en: { title: '8. Downward API & oc secrets link', desc: 'Link Secret `db-creds` to ServiceAccount `default` for pull (`oc secrets link default db-creds --for=pull`) and apply a Deployment `meta-app` exposing `POD_NAME` via Downward API (`valueFrom.fieldRef.fieldPath: metadata.name`).', hint: 'oc secrets link default db-creds --for=pull && cat <<EOF > meta.yaml (Deployment meta-app with env POD_NAME fieldRef metadata.name) && oc apply -f meta.yaml' },
        verify(sb) {
          const lnk = sb.cluster.linkedSecrets.some(x => x.ns === 'app-dev' && x.sa === 'default' && x.secret === 'db-creds' && x.forPull);
          const d = sb.cluster.deployments.find(x => x.ns === 'app-dev' && x.name === 'meta-app');
          const hasDown = d?.env?.some(e => e.name === 'POD_NAME' && e.valueFrom?.fieldRef?.fieldPath === 'metadata.name');
          if (!lnk) return { ok: false, pt: 'Vincule db-creds à SA default com --for=pull.', en: 'Link db-creds to SA default with --for=pull.' };
          if (!hasDown) return { ok: false, pt: 'Deployment meta-app com env POD_NAME (fieldPath: metadata.name) não encontrado.', en: 'Deployment meta-app with env POD_NAME (fieldPath: metadata.name) not found.' };
          return { ok: true, pt: 'Pull secret vinculado e Downward API configurada!', en: 'Pull secret linked and Downward API configured!' };
        }
      },
      {
        id: 'd9',
        pt: { title: '9. Executar Pipeline Tekton (tkn)', desc: 'Dispare o pipeline `build-deploy` passando um workspace PVC usando `tkn pipeline start build-deploy -w name=shared,claimName=src-pvc`.', hint: 'tkn pipeline start build-deploy -w name=shared,claimName=src-pvc' },
        en: { title: '9. Run Tekton Pipeline (tkn)', desc: 'Start pipeline `build-deploy` with a PVC workspace using `tkn pipeline start build-deploy -w name=shared,claimName=src-pvc`.', hint: 'tkn pipeline start build-deploy -w name=shared,claimName=src-pvc' },
        verify(sb) {
          const pr = sb.cluster.pipelineruns.find(x => x.ns === 'app-dev' && x.pipeline === 'build-deploy' && x.workspace);
          if (!pr) return { ok: false, pt: 'PipelineRun de build-deploy com workspace não encontrado.', en: 'PipelineRun for build-deploy with workspace not found.' };
          return { ok: true, pt: 'PipelineRun Tekton executado com sucesso!', en: 'Tekton PipelineRun succeeded!' };
        }
      }
    ]
  },

  ex380: {
    id: 'ex380',
    name: 'EX380 · Hands-on Lab',
    minutes: 120,
    seed: {
      project: 'openshift-gitops',
      projects: ['openshift-gitops', 'my-operator', 'prod-app']
    },
    tasks: [
      {
        id: 'a1',
        pt: { title: '1. Criar Application ArgoCD com selfHeal', desc: 'Crie `argo-app.yaml` com `kind: Application`, `metadata.name: prod-web` em `openshift-gitops` e `spec.syncPolicy.automated.selfHeal: true` e aplique.', hint: 'cat <<EOF > argo-app.yaml (kind: Application, spec.syncPolicy.automated.selfHeal: true) && oc apply -f argo-app.yaml' },
        en: { title: '1. Create ArgoCD Application with selfHeal', desc: 'Create `argo-app.yaml` with `kind: Application`, `metadata.name: prod-web` in `openshift-gitops` and `spec.syncPolicy.automated.selfHeal: true` and apply it.', hint: 'cat <<EOF > argo-app.yaml (kind: Application, spec.syncPolicy.automated.selfHeal: true) && oc apply -f argo-app.yaml' },
        verify(sb) {
          const app = sb.cluster.applications.find(x => x.ns === 'openshift-gitops' && x.name === 'prod-web');
          if (!app || app.spec?.syncPolicy?.automated?.selfHeal !== true) return { ok: false, pt: 'Application prod-web em openshift-gitops com selfHeal: true não encontrada.', en: 'Application prod-web in openshift-gitops with selfHeal: true not found.' };
          return { ok: true, pt: 'ArgoCD Application configurada!', en: 'ArgoCD Application configured!' };
        }
      },
      {
        id: 'a2',
        pt: { title: '2. Instalar Operator via OLM (OperatorGroup + Subscription)', desc: 'No project `my-operator`, aplique um `OperatorGroup` (`my-og`) e uma `Subscription` (`my-sub`) para instalar o Operator.', hint: 'vi sub.yaml (OperatorGroup + Subscription em my-operator) && oc apply -f sub.yaml -n my-operator' },
        en: { title: '2. Install Operator via OLM (OperatorGroup + Subscription)', desc: 'In `my-operator`, apply an `OperatorGroup` (`my-og`) and a `Subscription` (`my-sub`) to install the Operator.', hint: 'vi sub.yaml (OperatorGroup + Subscription in my-operator) && oc apply -f sub.yaml -n my-operator' },
        verify(sb) {
          const og = sb.cluster.operatorgroups.find(x => x.ns === 'my-operator');
          const sub = sb.cluster.subscriptions.find(x => x.ns === 'my-operator');
          if (!og || !sub) return { ok: false, pt: 'OperatorGroup e Subscription em my-operator são obrigatórios.', en: 'OperatorGroup and Subscription in my-operator are required.' };
          return { ok: true, pt: 'OperatorGroup e Subscription criados!', en: 'OperatorGroup and Subscription created!' };
        }
      },
      {
        id: 'a3',
        pt: { title: '3. Criar MachineConfig para o pool worker', desc: 'Crie e aplique um `MachineConfig` chamado `99-worker-chrony` com label `machineconfiguration.openshift.io/role: worker`.', hint: 'cat <<EOF > mc.yaml (kind: MachineConfig, metadata.name: 99-worker-chrony) && oc apply -f mc.yaml' },
        en: { title: '3. Create MachineConfig for worker pool', desc: 'Create and apply a `MachineConfig` named `99-worker-chrony` with label `machineconfiguration.openshift.io/role: worker`.', hint: 'cat <<EOF > mc.yaml (kind: MachineConfig, metadata.name: 99-worker-chrony) && oc apply -f mc.yaml' },
        verify(sb) {
          const mc = sb.cluster.machineconfigs.find(x => x.name === '99-worker-chrony' && x.labels?.['machineconfiguration.openshift.io/role'] === 'worker');
          if (!mc) return { ok: false, pt: 'MachineConfig 99-worker-chrony com label role: worker não encontrado.', en: 'MachineConfig 99-worker-chrony with role: worker label not found.' };
          return { ok: true, pt: 'MachineConfig aplicado!', en: 'MachineConfig applied!' };
        }
      },
      {
        id: 'a4',
        pt: { title: '4. NetworkPolicy liberando openshift-ingress', desc: 'No project `prod-app`, aplique uma `NetworkPolicy` chamada `allow-router` permitindo tráfego do namespace `openshift-ingress`.', hint: 'vi netpol.yaml (kind: NetworkPolicy, metadata.name: allow-router) && oc apply -f netpol.yaml -n prod-app' },
        en: { title: '4. NetworkPolicy allowing openshift-ingress', desc: 'In `prod-app`, apply a `NetworkPolicy` named `allow-router` allowing traffic from `openshift-ingress`.', hint: 'vi netpol.yaml (kind: NetworkPolicy, metadata.name: allow-router) && oc apply -f netpol.yaml -n prod-app' },
        verify(sb) {
          const np = sb.cluster.networkpolicies.find(x => x.ns === 'prod-app' && x.name === 'allow-router');
          if (!np) return { ok: false, pt: 'NetworkPolicy allow-router em prod-app não encontrada.', en: 'NetworkPolicy allow-router in prod-app not found.' };
          return { ok: true, pt: 'NetworkPolicy allow-router aplicada!', en: 'NetworkPolicy allow-router applied!' };
        }
      }
    ]
  }
};
