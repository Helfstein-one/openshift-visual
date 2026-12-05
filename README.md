# OpenShift Visual

Curso interativo, visual e bilíngue (**PT-BR / EN**) sobre **Red Hat OpenShift Container Platform** focado em estudo prático para as certificações **EX280**, **EX288** e **EX380**.

Inspirado na arquitetura estática e no motor isométrico do [kubernetes-visual](https://github.com/andrentfs/kubernetes-visual) (sem build step, HTML/CSS/JS puro).

---

## Como funciona a jornada na plataforma

### 1. Aprenda visualmente passo a passo (`Aprender`)
Cada conceito (de Linux/CRI-O/Kubernetes até Routes TLS, SCC, OAuth, S2I, OLM, GitOps e Observabilidade) é explicado em um diagrama isométrico animado com pacotes de tráfego (HTTP, TLS criptografado 🔒, health checks e carga), terminal `oc` simulado, botão **Ver YAML** e dicas **Na Prova (EX280 / EX288 / EX380)**.

![Lição visual de Services e Routes TLS no OpenShift Visual](docs/img/01-licao-diagrama.png)

### 2. Acompanhe o currículo oficial da certificação (`EX280`, `EX288`, `EX380`)
Cada aba de certificação organiza os domínios, pesos da prova, checklist interativo de competências estudadas, dicas práticas de exame e links diretos para as lições correspondentes.

![Trilha de certificação EX280 no OpenShift Visual](docs/img/02-trilha-ex280.png)

### 3. Pratique no Sandbox Linux + `oc` com correção automática (`Labs`)
Na aba **Labs**, você resolve **23 tarefas práticas** (`10 EX280 + 9 EX288 + 4 EX380`) em um ambiente Linux + OpenShift stateful no navegador (`htpasswd`, `openssl`, `curl`, `helm`, `tkn`, `vi`, `oc edit` em editor modal, `oc debug node/` + `chroot /host`), acompanhando tudo pela **Live Topology SVG** e testando seus conhecimentos no **Modo Prova**.

![Hands-on Labs com Live Topology SVG e terminal stateful](docs/img/03-labs-topology.png)

### 4. Valide seus conhecimentos nos Simulados (`Simulados`) & Cheat Sheet
Treine com **90 questões** (30 para **EX280**, 30 para **EX288** e 30 para **EX380**), **Modo Estudo** (feedback e explicação imediatos), revisão filtrada por **Apenas erradas** e acesso rápido ao **Cheat Sheet** pesquisável no topo.

![Simulado EX280 no OpenShift Visual](docs/img/04-simulado.png)

---

## Conteúdo completo

- **25 Lições Visuais Isométricas (119 passos)**:
  - **01. Fundamentos OpenShift**: Por que OpenShift?, Camadas (`Linux → CRI-O → Kubernetes → OpenShift`), Abstrações (`K8s vs OpenShift`), API OpenShift (`GVK`, `oc explain`, Admissão) e Arquitetura do Cluster (`RHCOS`, `CRI-O`, `oc get co`, `oc get mcp`).
  - **02. Workloads & Builds**: `Projects` & Project Templates, `S2I` / `BuildConfigs` / `Binary Builds` / `ImageStreams`, Pods & Probes, `DaemonSet`/`StatefulSet`/`Jobs`, Estratégias de Rollout & Canary Route, e Exemplos Reais (`3-tier` + `initContainer`/`sidecar`).
  - **03. Rede & Exposição**: Services & Routes (`Edge`, `Passthrough`, `Re-encrypt`), `OVN-Kubernetes` & DNS, e `NetworkPolicies`.
  - **04. Segurança, Identidade & SCC**: `OAuth`/`HTPasswd` & RBAC, `Security Context Constraints (SCC)` (`restricted-v2`, `anyuid`), e `ConfigMaps`/`Secrets`/`Kustomize`.
  - **05. Storage, Escala & Plataforma**: `StorageClasses`/`PV`/`PVC` (`RWO`/`RWX`/`ODF`), Scheduling/Quotas/`HPA`, Operators & `OLM`, OpenShift GitOps (`ArgoCD`) & Pipelines (`Tekton`), e Observabilidade (`Prometheus`, `ServiceMonitor`, `ClusterLogForwarder`).
  - **06. Operação & Troubleshooting**: Falha de Node + **Simulador Interativo**, Upgrades (`ClusterVersion`, `etcd` backup, `OADP/Velero`), e Troubleshooting (`oc get events`, `oc secrets link`, `oc logs -p`, `oc debug node/`, `oc adm must-gather`).
- **23 Tarefas Práticas de Lab** (`EX280`, `EX288`, `EX380`) + **90 Questões de Simulado**.

## Como rodar localmente

```bash
npm run serve
# Acesse http://localhost:4173
```

Ou abra `index.html` diretamente no navegador.

## Testes

```bash
npm run test:i18n
```
