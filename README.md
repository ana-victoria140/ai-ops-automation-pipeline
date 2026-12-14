# Autonomous Telemetry & AI Triage Pipeline (`ai-ops-automation-pipeline`)

[![Production AI Ops Workflow](https://github.com/ana-victoria140/ai-ops-automation-pipeline/actions/workflows/production_pipeline.yml/badge.svg)](https://github.com/ana-victoria140/ai-ops-automation-pipeline/actions/workflows/production_pipeline.yml)
[![Live Dashboard](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-38bdf8?style=flat-square)](https://ana-victoria140.github.io/ai-ops-automation-pipeline/)

**Languages / Idiomas:** [English](#-english--production-case-study) | [Português](#-português--estudo-de-caso-em-produção)

---

## 🇺🇸 English — Production Case Study

### 1. The Problem (Bottleneck)
In security operations and digital analytics environments, analysts spend hours manually reviewing authentication logs, API latency metrics, and conversion funnels to spot anomalies. Static scripts run locally fail to deliver continuous visibility or automated root-cause summaries without manual intervention.

### 2. System Architecture & Stack
An end-to-end, zero-maintenance automation workflow built and running in production:
* **Orchestration & Production Runtime:** GitHub Actions (`cron` schedule every 6 hours + `workflow_dispatch` manual trigger).
* **Processing & Triage Engine (`src/workflow_engine.py`):** Python 3.11 pipeline that ingests operational and security telemetry, evaluates statistical/threshold anomalies (failed logins, API p95 latency spikes, conversion drops), and generates structured triage summaries with recommended containment actions.
* **Live State Persistence (`data/production_runs.json`):** Automated Git commits push verified execution records directly to the repository state.
* **Interactive Web Interface (`index.html`, `styles.css`, `app.js`):** Client-side JavaScript dashboard hosted on GitHub Pages that renders live production runs, KPIs, severity filters, and an interactive triage sandbox.

**Data Flow:** `Cron Trigger (6h)` → `Python Triage Engine` → `JSON State Auto-Commit` → `Live JS Dashboard`

### 3. Production Proof & Measurable Impact
* **Autonomous Execution:** Runs continuously on GitHub Actions infrastructure without manual triggers; every execution updates `data/production_runs.json` with verifiable timestamps and run IDs.
* **Triage Acceleration:** Reduces routine multi-stream anomaly inspection from ~7 minutes of manual cross-checking per batch to **< 2 seconds** of automated execution.
* **Interactive Verification:** Includes a client-side JavaScript sandbox allowing reviewers to test custom telemetry thresholds directly in the browser.

### 4. Repository Structure
* `.github/workflows/production_pipeline.yml` — Scheduled production workflow
* `src/workflow_engine.py` — Telemetry ingestion & triage engine
* `data/production_runs.json` — Live production execution history
* `index.html` — GitHub Pages web interface
* `styles.css` — Technical dark-mode styling
* `app.js` — Interactive JS filtering & simulator
* `README.md` — Bilingual project documentation

---

## 🇧🇷 Português — Estudo de Caso em Produção

### 1. O Problema (Gargalo Operacional)
Em operações de segurança (SOC) e análise de dados digitais, analistas gastam horas revisando manualmente logs de autenticação, latência de API e funis de conversão para identificar anomalias. Scripts locais executados sob demanda não garantem visibilidade contínua nem resumos automáticos de causa raiz sem intervenção humana.

### 2. Arquitetura e Tecnologias
Fluxo de automação ponta a ponta construído e mantido em produção:
* **Orquestração e Execução em Produção:** GitHub Actions (agendamento `cron` a cada 6 horas + disparo manual via `workflow_dispatch`).
* **Motor de Processamento e Triagem (`src/workflow_engine.py`):** Pipeline em Python 3.11 que ingere telemetria operacional e de segurança, detecta anomalias (picos de falhas de login, latência p95 de API, quedas de conversão) e gera resumos estruturados com ações recomendadas.
* **Persistência de Estado em Tempo Real (`data/production_runs.json`):** Commits automatizados registram cada execução verificada diretamente no histórico do repositório.
* **Interface Web Interativa (`index.html`, `styles.css`, `app.js`):** Dashboard em JavaScript puro hospedado no GitHub Pages que exibe execuções reais, KPIs, filtros por severidade e um simulador interativo no navegador.

**Fluxo de Dados:** `Gatilho Cron (6h)` → `Motor Python de Triagem` → `Auto-Commit JSON` → `Dashboard JS ao Vivo`

### 3. Evidência em Produção e Resultados
* **Operação Autônoma:** Executa continuamente na infraestrutura do GitHub Actions sem intervenção manual, atualizando `data/production_runs.json` com IDs e timestamps reais.
* **Redução de Tempo Operacional:** Reduz a triagem rotineira de múltiplos fluxos de telemetria de ~7 minutos de verificação manual para **menos de 2 segundos** por execução.
* **Simulação Interativa:** Permite testar cenários personalizados diretamente na interface web sem necessidade de instalação local.

### 4. Estrutura do Repositório
* `.github/workflows/production_pipeline.yml` — Workflow agendado em produção
* `src/workflow_engine.py` — Motor de ingestão e triagem de telemetria
* `data/production_runs.json` — Histórico ao vivo das execuções em produção
* `index.html` — Interface web para GitHub Pages
* `styles.css` — Estilização técnica em modo escuro
* `app.js` — Filtros interativos e simulador em JavaScript
* `README.md` — Documentação bilíngue do projeto

---

### Live Demo & Author / Demonstração ao Vivo e Autora
* **Live Dashboard:** [https://ana-victoria140.github.io/ai-ops-automation-pipeline/](https://ana-victoria140.github.io/ai-ops-automation-pipeline/)
* **Author / Autora:** Ana Victoria Fossa — [GitHub (@ana-victoria140)](https://github.com/ana-victoria140) | [Portfolio](https://ana-victoria140.github.io)
