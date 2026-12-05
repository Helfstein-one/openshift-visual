![OpenShift Visual — Red Hat OpenShift Interactive Platform](docs/img/hero-banner.png)

# OpenShift Visual

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Acessar%20Plataforma-EE0000?style=for-the-badge&logo=github)](https://helfstein-one.github.io/openshift-visual/)

Plataforma interativa, visual e bilíngue (**PT-BR / EN**) sobre **Linux, Redes, APIs e Red Hat OpenShift Container Platform**, focada em aprendizado desde o zero absoluto até a preparação prática para as certificações **EX280**, **EX288** e **EX380** e arquiteturas distribuídas em produção.

**Acesso online (GitHub Pages):** https://helfstein-one.github.io/openshift-visual/

Inspirado na arquitetura estática e no motor isométrico do [kubernetes-visual](https://github.com/andrentfs/kubernetes-visual) (sem build step, HTML/CSS/JS puro).

---

## Como funciona a jornada na plataforma

### 0. Home & Visão Geral da Plataforma (`Home`)
Ao abrir a plataforma, a **Home** apresenta a trilha completa de estudos, atalhos rápidos para cada módulo, certificações, labs, simulados e Cheat Sheet, com todas as pastas do menu lateral organizadas e colapsadas para navegação limpa.

![Home do OpenShift Visual](docs/img/00-home.png)

### 1. Aprenda visualmente passo a passo (`Aprender`)
Cada conceito (desde **Infraestrutura Linux, IPs, Proxies e Todos os Tipos de API** até **Routes TLS, SCC, OAuth, S2I, OLM, GitOps, Observabilidade e Aplicações Distribuídas / IIoT**) é explicado em um diagrama isométrico animado com pacotes de tráfego (HTTP, TLS 🔒, health checks e carga), terminal Linux + `oc` simulado, botão **Ver YAML** e dicas **Na Prova (EX280 / EX288 / EX380)**.

![Lição visual no OpenShift Visual](docs/img/01-licao-diagrama.png)

### 2. Acompanhe o currículo oficial da certificação (`EX280`, `EX288`, `EX380`)
Cada aba de certificação organiza os domínios, pesos da prova, checklist interativo de competências estudadas, dicas práticas de exame e links diretos para as lições correspondentes.

![Trilha de certificação EX280 no OpenShift Visual](docs/img/02-trilha-ex280.png)

### 3. Pratique no Sandbox Linux + `oc` com correção automática (`Labs`)
Na aba **Labs**, você resolve **23 tarefas práticas** (`10 EX280 + 9 EX288 + 4 EX380`) em um ambiente Linux + OpenShift stateful no navegador (`id`, `chmod`, `chown`, `ps`, `ss`, `ip addr`, `nslookup`, `htpasswd`, `openssl`, `curl`, `helm`, `tkn`, `vi`, `oc edit` em editor modal, `oc debug node/` + `chroot /host`), acompanhando tudo pela **Live Topology SVG** e testando seus conhecimentos no **Modo Prova**.

![Hands-on Labs com Live Topology SVG e terminal stateful](docs/img/03-labs-topology.png)

### 4. Valide seus conhecimentos nos Simulados (`Simulados`) & Cheat Sheet
Treine com **90 questões** (30 para **EX280**, 30 para **EX288** e 30 para **EX380**), **Modo Estudo** (feedback e explicação imediatos), revisão filtrada por **Apenas erradas** e acesso rápido ao **Cheat Sheet** pesquisável no topo.

![Simulado EX280 no OpenShift Visual](docs/img/04-simulado.png)

---

## Conteúdo completo

- **32 Lições Visuais Isométricas (157 passos)** organizadas em **7 módulos**:
  - **00. Básico de Infraestrutura**: Linux Básico (`Kernel`, `systemd`, `SIGTERM`/`SIGKILL`, `UID`/`GID`, `chmod`, `cgroups`/`namespaces`), **Redes, IPs, Proxies & Todos os Tipos de API** (`IPv4`/`IPv6`, `CIDR`, `NAT`, `DNS`, Forward vs Reverse Proxy, anatomia HTTP, `REST`, `GraphQL`, `gRPC`, `WebSocket`, `SOAP` e Event-Driven), Containers & Imagens OCI, Pods & Workers, Control Plane vs Data Plane, e YAML, API & Estado Declarativo.
  - **01. Fundamentos OpenShift**: Por que OpenShift?, Camadas (`Linux → CRI-O → Kubernetes → OpenShift`), Abstrações (`K8s vs OpenShift`), API OpenShift (`GVK`, `oc explain`, `/api/v1`, `/apis`, Admissão) e Arquitetura do Cluster (`RHCOS`, `CRI-O`, `oc get co`, `oc get mcp`).
  - **02. Workloads & Builds**: `Projects` & Project Templates, `S2I` / `BuildConfigs` / `Binary Builds` / `ImageStreams`, Pods & Probes, `DaemonSet`/`StatefulSet`/`Jobs`, Estratégias de Rollout & Canary Route, Exemplos Reais (`3-tier` + `initContainer`/`sidecar`), e **Aplicações Distribuídas, Dados & Telemetria** (`ACM Hub + SNO/MicroShift Edge`, `AMQ Streams Kafka + KEDA`, **Telemetria Industrial IIoT** `OPC-UA/MQTT → Time-Series → Grafana` e `Knative Serverless`).
  - **03. Rede & Exposição**: Services & Routes (`Edge`, `Passthrough`, `Re-encrypt`), `OVN-Kubernetes` & DNS, e `NetworkPolicies`.
  - **04. Segurança, Identidade & SCC**: `OAuth`/`HTPasswd` & RBAC, `Security Context Constraints (SCC)` (`restricted-v2`, `anyuid`, `chgrp -R 0 && chmod -R g=u`), e `ConfigMaps`/`Secrets`/`Kustomize`.
  - **05. Storage, Escala & Plataforma**: `StorageClasses`/`PV`/`PVC` (`RWO`/`RWX`/`ODF`), Scheduling/Quotas/`HPA`, Operators & `OLM`, OpenShift GitOps (`ArgoCD`) & Pipelines (`Tekton`), e Observabilidade (`Prometheus`, `ServiceMonitor`, `ClusterLogForwarder`).
  - **06. Operação & Troubleshooting**: Falha de Node + **Simulador Interativo**, Upgrades (`ClusterVersion`, `etcd` backup, `OADP/Velero`), e Troubleshooting (`oc get events`, `oc secrets link`, `oc logs -p`, `oc debug node/`, `oc adm must-gather`).
- **23 Tarefas Práticas de Lab** (`EX280`, `EX288`, `EX380`) + **90 Questões de Simulado** + **Cheat Sheet pesquisável**.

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
