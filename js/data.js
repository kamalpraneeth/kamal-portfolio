/* ============================================================================
   PORTFOLIO DATA — Verified Projects, 8 Expertise Domains & 7 Architectures
   ============================================================================ */
(function (global) {
  'use strict';

  var PROFILE = {
    name: 'Batchu Kamal Praneeth',
    shortName: 'BKP',
    title: 'AI/ML & Software Engineer',
    headline: 'Generative AI · Backend Engineering · Data Analytics · Cloud & MLOps · Enterprise Automation',
    intro:
      '2026 B.Tech CSE (AI & ML) graduate building predictive machine learning systems, hybrid RAG AI assistants, scalable backend APIs, data analytics pipelines, and automated enterprise software.',
    highlights: [
      'AWS & Terraform IaC',
      'Agentic AI & LangGraph',
      'Power BI & DAX Analytics',
      'Data Engineering & ETL',
      'Enterprise Automation',
    ],
    location: 'Eluru, Andhra Pradesh, India (Open to Relocate)',
    email: 'kamalpraneethbatchu@gmail.com',
    phone: '+91 6301179267',
    github: 'https://github.com/kamalpraneeth',
    linkedin: 'https://linkedin.com/in/kamal-praneeth-batchu-352b68258',
    portfolio: 'https://kamal-portfolio-one-beta.vercel.app/',
    resumeUrl: 'assets/Batchu_Kamal_Praneeth_Resume.pdf',
    resumeFile: 'Batchu_Kamal_Praneeth_Resume.pdf',
    education: {
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      institution: 'Ramachandra College of Engineering, JNTUK',
      period: '2022 – April 2026',
      status: 'Completed April 2026',
      cgpa: '8.1 / 10',
      intermediate: 'Intermediate (MPC) — Narayana Junior College (2020–2022) · 88.3%',
      ssc: 'SSC (Class X) — Narayana School (2019–2020) · 597/600 (99.5%)',
    },
    resumeCertifications: [
      'ServiceNow Certified System Administrator (CSA)',
      'ServiceNow Certified Application Developer (CAD)',
      'Machine Learning (NPTEL)',
      'Machine Learning & Artificial Intelligence (Great Learning)',
      'Python Programming (Coursera)',
    ],
    experiences: [
      {
        role: 'AI/ML Virtual Intern',
        org: 'EXCELR (APSCHE)',
        location: 'Virtual, India',
        period: 'Jun 2024 – Aug 2024',
        points: [
          'Engineered vectorized NumPy and Pandas data preprocessing pipelines and conducted cross-validation hyperparameter tuning across ML models in an Agile/Scrum environment.',
          'Authored Linux environment configuration scripts, implemented pytest unit testing routines, and documented reproducible ML evaluation baselines.',
        ],
        tags: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Unit Testing', 'Linux', 'Agile'],
      },
      {
        role: 'Web Development Intern',
        org: 'CSEDGE',
        location: 'Virtual, India',
        period: 'May 2024 – Jun 2024',
        points: [
          'Implemented RESTful API endpoints and Express.js microservices with JWT authentication logic, backend validation, and database connectivity.',
          'Collaborated through Git feature branching, pull request reviews, and sprint defect resolution.',
        ],
        tags: ['Node.js', 'Express.js', 'JWT', 'REST APIs', 'Git'],
      },
    ],
    certifications: [
      {
        id: 'sn-cad',
        kind: 'professional',
        title: 'ServiceNow Certified Application Developer (CAD)',
        issuer: 'ServiceNow',
        badge: 'CERTIFIED APPLICATION DEVELOPER',
        short: 'ServiceNow CAD',
        detail: 'Issued July 24, 2025 · Cert No. 27335755',
        image: 'assets/certificates/servicenow-cad.jpg',
      },
      {
        id: 'sn-csa',
        kind: 'professional',
        title: 'ServiceNow Certified System Administrator (CSA)',
        issuer: 'ServiceNow',
        badge: 'CERTIFIED SYSTEM ADMINISTRATOR',
        short: 'ServiceNow CSA',
        detail: 'Issued June 28, 2025 · Cert No. 27253374',
        image: 'assets/certificates/servicenow-csa.jpg',
      },
      {
        id: 'nptel-ml',
        kind: 'professional',
        title: 'Introduction to Machine Learning',
        issuer: 'NPTEL · IIT Kharagpur',
        badge: 'INTRO TO MACHINE LEARNING',
        short: 'NPTEL ML',
        detail: 'Jul–Sep 2025 (8-week course) · Roll No. NPTEL25CS149S634900102',
        image: 'assets/certificates/nptel-intro-to-ml.jpg',
      },
      {
        id: 'excelr-cert',
        kind: 'internship',
        title: 'AI/ML Virtual Internship Completion',
        issuer: 'EXCELR (APSCHE)',
        badge: 'AI/ML VIRTUAL INTERNSHIP',
        short: 'EXCELR Internship',
        detail: '6 Weeks · Cert No. EXCELR-91257 (Aug 2024)',
        image: 'assets/certificates/excelr-aiml-internship.jpg',
      },
      {
        id: 'csedge-cert',
        kind: 'internship',
        title: 'Web Development Internship Completion',
        issuer: 'CSEDGE (AICTE / MSME)',
        badge: 'WEB DEVELOPMENT INTERNSHIP',
        short: 'CSEDGE Internship',
        detail: '1 Month · CID: CSEDGE-WD-2405353 (May–Jun 2024)',
        image: 'assets/certificates/csedge-webdev-internship.jpg',
      },
    ],
  };

  /* ── 8 INTERACTIVE TECHNICAL EXPERTISE DOMAINS ─────────────── */
  var EXPERTISE_DOMAINS = [
    {
      id: 'ai-ml',
      code: '01',
      title: 'Artificial Intelligence & Machine Learning',
      shortTitle: 'AI & Machine Learning',
      summary:
        'Supervised, unsupervised, and time-series modeling with holdout validation, SHAP explainability, and statistical rigor.',
      spotlight: 'XGBoost · Scikit-learn · SHAP · Isolation Forest · K-Means · DistilBERT + LoRA',
      proof:
        'Built PredictIQ churn prediction (XGBoost 0.8391 test ROC-AUC on IBM Telco 7,043 rows), 5-model walk-forward sales forecasting, RFM clustering, WDBC anomaly detection (0.9318 ROC-AUC), and TF-IDF + VADER + YOLOv8 triage in AI Support.',
      projects: ['PredictIQ', 'AI Support Platform', 'ServiceNow AIOps'],
      skills: ['Python', 'XGBoost', 'Scikit-learn', 'SHAP', 'Isolation Forest', 'K-Means', 'VADER', 'DistilBERT'],
    },
    {
      id: 'generative-agentic',
      code: '02',
      title: 'Generative AI & Agentic AI',
      shortTitle: 'GenAI & Agentic AI',
      summary:
        'Hybrid RAG pipelines, LangGraph multi-node workflows, human-in-the-loop governance, and strict citation/guardrail verification.',
      spotlight: 'LangGraph · Hybrid RAG · Google Gemini 768d · Groq LLM · HITL Governance · NL-to-SQL',
      proof:
        'Engineered EKIA 6-node LangGraph StateGraph with 768d Gemini embeddings, pgvector HNSW + GIN RRF retrieval (100% pass on v3_unseen 15/15 benchmark), 429 LLM failover, and PredictIQ read-only NL-to-SQL RAG assistant (0.9778 live eval score).',
      projects: ['EKIA', 'PredictIQ', 'AI Support Platform', 'ServiceNow AIOps'],
      skills: ['LangGraph', 'Hybrid RAG', 'Gemini Embeddings', 'Groq LLM', 'HITL Approval', 'Guardrails', 'NL-to-SQL'],
    },
    {
      id: 'data-analytics-bi',
      code: '03',
      title: 'Data Science, Analytics & Business Intelligence',
      shortTitle: 'Data Science & BI',
      summary:
        'Statistical hypothesis testing, feature engineering, executive semantic modeling, DAX KPI libraries, cohorts, and interactive BI dashboards.',
      spotlight: 'Power BI (.pbix / .pbip) · 62 DAX Measures · SQL Window Functions · Mann-Whitney U · Pearson r',
      proof:
        'Authored compiled Microsoft Power BI Desktop models in PredictIQ (11 VertiPaq tables, 8 star relationships, 62 DAX measures across 5 pages + drill-through) paired with SQL analytics, cohort tracking, and statistical significance testing.',
      projects: ['PredictIQ'],
      skills: ['Power BI', 'DAX', 'TMDL / .pbip', 'SQL', 'Hypothesis Testing', 'Executive KPIs', 'Recharts / Plotly'],
    },
    {
      id: 'aws-cloud',
      code: '04',
      title: 'AWS & Cloud Computing',
      shortTitle: 'AWS & Cloud Computing',
      summary:
        'Infrastructure as Code provisioning across core AWS networking, compute, serverless, database, storage, and observability services.',
      spotlight: 'AWS · Terraform 1.11.2 (39 Resources) · VPC · EC2 · RDS PG16 · S3 · ECR · Lambda · LocalStack 3.8',
      proof:
        'Provisioned and ephemerally verified 39 Terraform resources across 10 AWS services in PredictIQ (11/11 checks, 32/32 load tests, 16/16 E2E, cleanly torn down to 0 orphans), backed by LocalStack 3.8 CI and zero-cost Render/Vercel/Neon production hosting.',
      projects: ['PredictIQ', 'EKIA', 'P2P & Payroll'],
      skills: ['AWS', 'Terraform', 'LocalStack', 'VPC / EC2 / RDS', 'S3 / ECR / Lambda', 'CloudWatch', 'Render & Vercel'],
    },
    {
      id: 'data-engineering',
      code: '05',
      title: 'Data Engineering',
      shortTitle: 'Data Engineering',
      summary:
        'Idempotent ingestion pipelines, contract schema validation, dimensional warehouse modeling, and hybrid vector-relational schemas.',
      spotlight: 'PostgreSQL 16 · pgvector · Kimball Star Schema · Pandera Validation · Alembic · SHA-256 Dedupe',
      proof:
        'Built PredictIQ multi-tenant CSV/Excel/JSON ingestion with SHA-256 deduplication, Pandera validation, and 11-table Kimball star-schema ETL, alongside EKIA pgvector HNSW + GIN full-text indexing on Neon PostgreSQL 16.',
      projects: ['PredictIQ', 'EKIA'],
      skills: ['PostgreSQL 16', 'pgvector', 'Kimball Star Schema', 'Pandera', 'Alembic', 'SQL', 'SHA-256 ETL'],
    },
    {
      id: 'mlops-devops',
      code: '06',
      title: 'MLOps & DevOps',
      shortTitle: 'MLOps & DevOps',
      summary:
        'Model lineage governance, drift alerting, containerization, Kubernetes orchestration, observability stacks, and automated CI/CD gates.',
      spotlight: 'MLflow · Evidently AI · Docker · Kubernetes (kind / Helm) · GitHub Actions · Prometheus & Grafana',
      proof:
        'Implemented MLflow tracking (71 tables on Neon PG16 + S3 storage), champion promotion & 1-click rollback, PSI/KS/Evidently drift checks, kind/Calico/Helm K8s HPA CI, Prometheus/Alertmanager/Grafana verification, and 8/8 passing GitHub Actions jobs.',
      projects: ['PredictIQ', 'EKIA', 'P2P & Payroll'],
      skills: ['MLflow', 'Evidently AI', 'Docker', 'Kubernetes', 'Helm & Calico', 'Prometheus', 'Grafana', 'GitHub Actions'],
    },
    {
      id: 'software-engineering',
      code: '07',
      title: 'Full-Stack Software Engineering',
      shortTitle: 'Full-Stack Engineering',
      summary:
        'High-concurrency Python/Java microservices, typed React & Next.js web applications, fault isolation, RBAC security, and comprehensive testing.',
      spotlight: 'Python 3.12 · FastAPI · React 18/19 · Next.js 16.5 · TypeScript · Java 17 · Spring Boot 3.x · Pytest',
      proof:
        'Shipped 90 FastAPI ops + PyJWT/Argon2id RBAC in PredictIQ, Next.js 16.5 + SSE in EKIA (83/83 Pytest 88% cov, 9/9 live E2E), and 3 Spring Boot 3.x microservices with database payroll idempotency + React 19 route-split console (48 JUnit tests) in P2P & Payroll.',
      projects: ['PredictIQ', 'EKIA', 'P2P & Payroll', 'AI Support Platform'],
      skills: ['Python', 'FastAPI', 'TypeScript', 'React 18/19', 'Next.js 16.5', 'Java 17', 'Spring Boot 3.x', 'Pytest & Playwright'],
    },
    {
      id: 'enterprise-automation',
      code: '08',
      title: 'Enterprise Automation',
      shortTitle: 'Enterprise Automation',
      summary:
        'ServiceNow scoped ITSM engineering, confidence-based autonomous ticket routing, audit-compliant workflows, and screenshot-assisted support triage.',
      spotlight: 'ServiceNow CAD & CSA · Scoped App (x_snc_ai_ops) · Scripted REST APIs · 3-Tier HITL Routing · EasyOCR',
      proof:
        'ServiceNow Certified Application Developer & Administrator: built Scoped App x_snc_ai_ops (IntakeAPI, AIOpsIncidentEngine, AIOpsAutoEscalation, u_ai_audit_trail) synced with FastAPI 3-tier confidence routing (>=90% auto, 70-89% manager review, <70% manual).',
      projects: ['ServiceNow AIOps', 'AI Support Platform', 'P2P & Payroll'],
      skills: ['ServiceNow CAD', 'ServiceNow CSA', 'Scoped App Dev', 'Scripted REST', 'Business Rules', '3-Tier Routing', 'YOLOv8 + EasyOCR'],
    },
  ];

  /* ── 5 PROJECTS (EXACT SCOPE, HONEST INFRASTRUCTURE BOUNDARIES) ── */
  var PROJECTS = [
    {
      id: 'predictiq',
      order: '01 / FLAGSHIP PLATFORM',
      tier: 'flagship',
      name: 'PredictIQ — Enterprise Predictive Analytics & Cloud Intelligence Platform',
      shortName: 'PredictIQ',
      subtitle: 'Predictive ML + SHAP · Power BI (.pbix) · Star-Schema ETL · AWS Terraform · MLflow & K8s MLOps · FastAPI / React',
      summary:
        'Enterprise analytics and predictive intelligence platform solving disconnected forecasting, BI reporting, and model governance across multi-tenant datasets.',
      problem:
        'Organizations often split ingestion, predictive ML scoring, BI dashboards, model registry tracking, and natural-language Q&A across fragile, unmonitored scripts.',
      solution:
        'Unified multi-tenant Pandera ETL into a PostgreSQL 16 star schema feeding 4 SHAP-explainable ML pipelines, a compiled 5-page Power BI semantic model (62 DAX measures), MLflow + Evidently drift controls, Groq NL-to-SQL RAG, and Terraform AWS / kind K8s infrastructure.',
      features: [
        '4 ML pipelines (Telco Churn XGBoost 0.8391 AUC, 5-model Sales Forecasting, RFM Segmentation, WDBC Anomaly 0.9318 AUC) with SHAP explanations.',
        'Compiled Microsoft Power BI Desktop model (.pbix/.pbip) with 11 VertiPaq tables, 8 star relationships, and 62 DAX measures.',
        'Persistent MLflow registry (71 tables on Neon PG16), champion promotion/rollback, and Evidently + PSI drift alerts.',
        'Terraform 1.11.2 AWS stack (39 resources, 10 services verified & destroyed cleanly) plus LocalStack 3.8 & kind/Helm CI (8/8 green jobs).',
      ],
      githubUrl: 'https://github.com/kamalpraneeth/predictiq-cloud-analytics-mlops',
      liveDemoUrl: 'https://predictiq-cloud-analytics.onrender.com',
      liveDemoNote:
        'Live Deployment: Render Free + Neon PG16 + Groq (interactive read-only demo; Render sleeps after 15m idle). AWS stack verified via Terraform 1.11.2 & destroyed cleanly; LocalStack + K8s verified in CI.',
      tags: [
        'AWS (Terraform Verified)',
        'Power BI (.pbix/.pbip)',
        'Python 3.12',
        'FastAPI (90 ops)',
        'React 18',
        'PostgreSQL 16 + pgvector',
        'XGBoost + SHAP',
        'Pandera ETL',
        'MLflow + Evidently',
        'Groq + NL-to-SQL',
        'Docker + Kubernetes (kind)',
        'Prometheus + Grafana',
        'LocalStack 3.8 CI',
        'GitHub Actions',
      ],
      metrics: [
        { value: '0.8391 / 0.9318', label: 'Churn & Anomaly ROC-AUC', context: 'XGBoost Telco Churn (7,043 rows) & WDBC Isolation Forest' },
        { value: '62 DAX / 5 Pages', label: 'Compiled Power BI Model', context: '11 VertiPaq tables, 8 relationships (.pbix / .pbip)' },
        { value: '39 AWS / 0 Left', label: 'Terraform 1.11.2 Ephemeral Run', context: '10 AWS services applied, tested 11/11 & destroyed cleanly' },
        { value: '8 / 8 Jobs Green', label: 'CI, K8s & Observability', context: 'kind/Calico/Helm HPA, LocalStack 3.8 & Prometheus/Grafana' },
      ],
      pillars: [
        {
          id: 'ml',
          label: 'AI & ML',
          badge: 'Predictive Modeling + XAI',
          summary:
            'Four production ML pipelines trained on verified benchmarks and tenant datasets with holdout evaluation and local/global SHAP explainability.',
          points: [
            'Churn Prediction (XGBoost 0.8391 test ROC-AUC, RandomForest 0.8405 on IBM Telco 7,043 rows) with confusion matrix & PR curves.',
            '5-Model Walk-Forward Sales Forecasting (SeasonalNaive, MovingAverage, Ridge, RandomForest, XGBoost) with TimeSeriesSplit & 95% residual intervals.',
            'RFM K-Means Customer Segmentation & Isolation Forest Anomaly Detection (0.9318 ROC-AUC on UCI WDBC).',
            'SHAP TreeExplainer / LinearExplainer global feature drivers + per-prediction breakdown & Groq NL-to-SQL RAG assistant (0.9778 live eval).',
          ],
        },
        {
          id: 'bi',
          label: 'Data Analytics & BI',
          badge: 'Power BI Desktop + SQL',
          summary:
            'Compiled Microsoft Power BI Desktop semantic model paired with SQL statistical analytics and executive KPI views.',
          points: [
            '11 VertiPaq tables connected through 8 star-schema relationships inside PredictIQ_Enterprise_Analytics.pbix / .pbip.',
            '62 DAX measures organized across 5 main report pages plus custom tooltips and customer/product drill-through pages.',
            'Statistical analytics modules covering Mann-Whitney U significance tests, Pearson correlation, cohort retention, and regional margin views.',
          ],
        },
        {
          id: 'data',
          label: 'Data Engineering',
          badge: 'Kimball Star Schema + ETL',
          summary:
            'Multi-tenant ingestion and dimensional warehousing on PostgreSQL 16 with strict data contracts.',
          points: [
            'CSV, Excel, and JSON upload pipeline with SHA-256 payload hashing and completeness/validity quality scoring.',
            'Pandera schema enforcement prior to idempotent star-schema loading (dim_date, dim_region, dim_product, dim_customer, fact_sales).',
            'Row-level tenant isolation across shared Neon/RDS PostgreSQL 16 tables alongside pgvector 384d document chunk indexing.',
          ],
        },
        {
          id: 'aws',
          label: 'AWS & Cloud Computing',
          badge: 'Terraform 1.11.2 + LocalStack',
          summary:
            'Full AWS infrastructure automated in Terraform with explicit separation between ephemeral real-AWS verification, LocalStack CI, and free-tier live hosting.',
          points: [
            'Real AWS Ephemeral Verification: Applied 39 Terraform resources across 10 AWS services (VPC, S3, ECR, Lambda, EC2 t3.micro, RDS PG 16.11 + pgvector 0.8.0, IAM, SSM, CloudWatch, Budgets).',
            'Passed 11/11 health & API checks, 32/32 load checks, and 16/16 E2E tests against live AWS, then executed terraform destroy (39 destroyed, 0 orphans) to eliminate ongoing cost.',
            'Continuous Integration: Automated LocalStack 3.8 AWS emulation runs on GitHub Actions alongside live $0/mo Render Free + Neon PG16 demo hosting.',
          ],
        },
        {
          id: 'mlops',
          label: 'MLOps & DevOps',
          badge: 'MLflow + K8s + Observability',
          summary:
            'End-to-end model governance, drift alerting, container builds, Kubernetes autoscaling CI, and Prometheus/Grafana telemetry.',
          points: [
            'Persistent MLflow Model Registry (71 tables on Neon PG16 + S3 artifact storage) with champion promotion gates & 1-click rollback.',
            'Evidently AI + PSI/KS feature & concept drift detection triggered against incoming batch data.',
            'GitHub Actions enterprise workflows passing on kind (Calico + metrics-server) Helm HPA & rollback, plus Prometheus/Alertmanager/Grafana live scrape tests.',
          ],
        },
        {
          id: 'swe',
          label: 'Software Engineering',
          badge: 'FastAPI + React 18 + RBAC',
          summary:
            'Type-safe full-stack engineering with OpenAPI governance, cryptographic authentication, and multi-layer test suites.',
          points: [
            'FastAPI backend exposing 90 documented OpenAPI operations with Pydantic v2 validation and streaming SSE/AI endpoints.',
            'PyJWT + Argon2id multi-tenant RBAC authentication, rate limiting, and audit logging.',
            'React 18 + TypeScript analytics interface with Recharts/Plotly visualizations and automated Pytest + Playwright verification.',
          ],
        },
      ],
      screenshots: [
        {
          src: 'assets/projects/predictiq/01-executive-overview.webp',
          title: 'Executive Overview & Star-Schema Telemetry',
          caption: 'Live deployment executive overview displaying revenue, profit, orders, retention KPIs, and synthetic demo provenance.',
          tag: 'Web App UI',
        },
        {
          src: 'assets/projects/predictiq/02-churn-prediction.webp',
          title: 'Churn Prediction & Real-Time SHAP Drivers',
          caption: 'ROC/PR curves, holdout confusion matrix, global SHAP importance, and individual customer churn risk scoring.',
          tag: 'ML + SHAP',
        },
        {
          src: 'assets/projects/predictiq/03-sales-forecasting.webp',
          title: '5-Model Sales Forecasting & 95% Residual CI',
          caption: 'Walk-forward TimeSeriesSplit comparison across SeasonalNaive, MovingAverage, Ridge, RandomForest, and XGBoost.',
          tag: 'Forecasting',
        },
        {
          src: 'assets/projects/predictiq/04-model-registry.webp',
          title: 'MLflow Model Registry & Champion Lineage',
          caption: 'Persistent MLflow tracking on Neon PG16 + S3 storage with champion promotion gates and rollback.',
          tag: 'MLOps',
        },
        {
          src: 'assets/projects/predictiq/05-ai-assistant.webp',
          title: 'pgvector RAG & Read-Only NL-to-SQL Assistant',
          caption: 'Grounded analytics assistant combining 384d semantic search, read-only SQL, and Groq openai/gpt-oss-120b.',
          tag: 'GenAI + RAG',
        },
        {
          src: 'assets/projects/predictiq/06-powerbi-executive.webp',
          title: 'Power BI Desktop — Executive Overview',
          caption: 'Compiled Power BI .pbix/.pbip Executive Overview connected to the 11-table TMDL star schema (62 DAX measures).',
          tag: 'Power BI',
        },
        {
          src: 'assets/projects/predictiq/07-powerbi-predictive.webp',
          title: 'Power BI Desktop — Predictive Intelligence',
          caption: 'Power BI Predictive Intelligence page surfacing 30-day revenue forecast, high-risk churn, anomalies, and MLflow registry.',
          tag: 'Power BI',
        },
        {
          src: 'assets/projects/predictiq/08-ci-k8s-terraform.webp',
          title: 'GitHub Actions — AWS LocalStack, kind K8s & Prometheus Verification',
          caption: 'Passing CI workflow verifying LocalStack + Terraform, kind/Calico/Helm HPA rollback, Prometheus/Grafana metrics, and Ollama RAG.',
          tag: 'AWS + K8s CI',
        },
        {
          src: 'assets/projects/predictiq/09-ci-pipeline-green.webp',
          title: 'CI/CD Quality, Container Build & Security Pipeline',
          caption: 'Automated lint, test, Docker build, and security gates green across repository pushes.',
          tag: 'CI/CD Green',
        },
      ],
      caseStudy: {
        highlights: [
          'AI & ML: 4 pipelines (XGBoost Churn 0.8391 Telco ROC-AUC, 5-Model Forecasting, RFM K-Means, Isolation Forest 0.9318 WDBC) + global/local SHAP.',
          'BI & Data Engineering: 5-page Power BI Desktop semantic model (11 tables, 62 DAX measures) fed by SHA-256 + Pandera Kimball star-schema ETL.',
          'AWS & Cloud IaC: Terraform 1.11.2 stack (39 resources across 10 AWS services) verified live with 11/11 checks and destroyed cleanly; LocalStack 3.8 + kind/Calico/Helm verified in CI.',
          'MLOps & Full-Stack: MLflow (71 tables on Neon PG16), Evidently/PSI drift, FastAPI (90 OpenAPI ops), PyJWT/Argon2id RBAC, and React 18 SPA live on Render + Neon.',
        ],
        evalScope:
          'Public benchmarks (IBM Telco 7,043 rows, UCI Online Retail 15k rows, WDBC 397 rows) remain strictly isolated from [SYNTHETIC DEMO] workspaces. Live Groq NL2SQL evaluation passed across 5 business domains (0.9778 grounded score). Real AWS Terraform resources were verified ephemerally and destroyed (0 orphans); live public demo runs on Render Free + Neon.',
        code: [
          '// PredictIQ Case Study — Verified Multi-Discipline Stack',
          'Live Demo   : https://predictiq-cloud-analytics.onrender.com (Render Free + Neon)',
          'OpenAPI     : https://predictiq-cloud-analytics.onrender.com/docs (90 ops)',
          'ML + XAI    : XGBoost, RF, LogReg, Ridge, K-Means, IsolationForest + SHAP',
          'BI / ETL    : Power BI (.pbix/.pbip, 62 DAX measures) + Pandera Kimball ETL',
          'AWS + IaC   : Terraform 1.11.2 (39 resources, 10 AWS services verified & torn down)',
          'MLOps + K8s : MLflow + Evidently + kind/Calico/Helm + Prometheus + Grafana (8/8 CI)',
        ].join('\n'),
      },
    },
    {
      id: 'ekia',
      order: '02 / FLAGSHIP PLATFORM',
      tier: 'flagship',
      name: 'EKIA — Enterprise Knowledge Intelligence Assistant',
      shortName: 'EKIA',
      subtitle: 'Hybrid RAG (pgvector HNSW + GIN RRF) · 6-Node LangGraph + HITL · Gemini 768d · Groq LLM · 4-Tier ACLs',
      summary:
        'Permission-aware enterprise knowledge assistant solving ungrounded LLM hallucinations and unauthorized document exposure in multi-clearance organizations.',
      problem:
        'Standard RAG prototypes leak restricted internal documents across user roles and fabricate unverified policy statements without clickable source lineage.',
      solution:
        'Enforced SQL-level 4-tier document ACLs before hybrid pgvector HNSW + PostgreSQL GIN RRF retrieval using 768d Gemini embeddings, orchestrated through a 6-node LangGraph StateGraph with HITL approvals and strict [Source N] citation validation.',
      features: [
        '4-tier document ACL filtering (public / internal / confidential / restricted) enforced prior to RRF chunk fusion.',
        'Gemini 768d dense neural embeddings + PostgreSQL GIN full-text search lifting paraphrase top-1 cosine similarity by +384%.',
        'Groq openai/gpt-oss-120b synthesis with automatic HTTP 429 failover to qwen/qwen3.8-27b.',
        '100% pass rate (15/15) on independent v3_unseen benchmark, 100% citation validity, 83/83 Pytest (88% coverage), and 9/9 live E2E.',
      ],
      githubUrl: 'https://github.com/kamalpraneeth/enterprise-knowledge-intelligence-assistant',
      liveDemoUrl: 'https://enterprise-knowledge-intelligence-a.vercel.app',
      liveDemoNote: 'Instant no-sign-up Demo Session on Vercel Hobby + Render Free + Neon PG16 (~30–50s Render cold start).',
      apiDocsUrl: 'https://ekia-backend.onrender.com/docs',
      tags: [
        'Python 3.12',
        'FastAPI',
        'Next.js 16.5',
        'TypeScript',
        'LangGraph 1.2 + HITL',
        'Hybrid RAG + RRF',
        'Gemini Embeddings (768d)',
        'Groq (gpt-oss-120b + qwen3.8 fallback)',
        'PostgreSQL 16 + pgvector',
        '4-Tier Document ACLs',
        'Docker',
        'GitHub Actions',
        'Vercel + Render + Neon',
      ],
      metrics: [
        { value: '100% (15/15)', label: 'Unseen Benchmark Pass Rate', context: 'v3_unseen (11 QA + 4 refusal) across 5 seeded policies' },
        { value: '100% / 100%', label: 'Hit Rate & Citation Validity', context: 'MRR 1.0000 & 11/11 clickable citations (81.8% lexical recall)' },
        { value: '83 / 88%', label: 'Backend Pytest & Coverage', context: '83/83 Pytest tests (88% coverage) + 5/5 Vitest tests' },
        { value: '9/9 & 3/3', label: 'Live Playwright E2E & CI', context: '9/9 live E2E journeys passed + 3/3 GitHub Actions CI jobs' },
      ],
      screenshots: [
        {
          src: 'assets/projects/ekia/01-overview.webp',
          title: 'Knowledge Intelligence Overview',
          caption: 'Live production workspace connected to Groq openai/gpt-oss-120b, Gemini 768d embeddings, and Neon PG16 + pgvector.',
          tag: 'Dashboard',
        },
        {
          src: 'assets/projects/ekia/02-chat-citations.webp',
          title: 'Grounded Chat, Clickable Citations & LangGraph Trace',
          caption: 'Source-grounded Groq reply with expanded [Source 1] excerpt and per-node LangGraph execution latency trace.',
          tag: 'RAG + Trace',
        },
        {
          src: 'assets/projects/ekia/03-hybrid-retrieval.webp',
          title: 'Permission-Aware Hybrid RRF Retrieval Lab',
          caption: 'Interactive retrieval workbench fusing pgvector HNSW dense vectors and PostgreSQL GIN full-text search via RRF.',
          tag: 'Hybrid RAG',
        },
        {
          src: 'assets/projects/ekia/04-langgraph-trace.webp',
          title: 'Compiled 6-Node LangGraph StateGraph Workflows',
          caption: 'Multi-node agent orchestration running compare_policies with round-robin diversification and guardrail validation.',
          tag: 'Agentic AI',
        },
        {
          src: 'assets/projects/ekia/05-knowledge-chunks.webp',
          title: 'Knowledge Base & Real Database Chunk Inspector',
          caption: 'Persistent PostgreSQL chunk inspection displaying token counts and gemini:gemini-embedding-001:768 vector metadata.',
          tag: 'Ingestion',
        },
        {
          src: 'assets/projects/ekia/06-settings-quotas.webp',
          title: 'RBAC Clearance, Runtime & Free-Tier Quota Guardrails',
          caption: 'Isolated demo session clearance (PUBLIC) and persistent UTC daily token/request caps in Neon PostgreSQL.',
          tag: 'Security',
        },
      ],
      caseStudy: {
        highlights: [
          'Dense neural embedding upgrade (gemini-embedding-001, 768d) lifted zero-overlap paraphrase top-1 cosine similarity from 0.1454 to 0.7033 (+384%) and hit rate to 100%.',
          '6-node typed LangGraph StateGraph (router → retrieve / tool_node → generate → guardrail → fallback) with HITL AgentApproval gating and secret-leak redaction.',
          'SQL-enforced 4-tier document ACLs (public / internal / confidential / restricted) prevent unauthorized chunk leakage prior to RRF fusion.',
          'Resilient Groq free-tier inference (openai/gpt-oss-120b with reasoning_effort="low" + HTTP 429 automatic failover to qwen/qwen3.8-27b) on $0/month Vercel + Render + Neon stack (150.07 MB peak RSS).',
        ],
        evalScope:
          'Evaluated offline mocks separately from live Groq + Gemini runs. Independent v3_unseen benchmark achieved 15/15 (100% pass, 100% hit rate, 100% citation validity, 4/4 refusal defense, 81.8% strict lexical substring recall due to valid semantic paraphrasing).',
        code: [
          '// EKIA Verified Execution Flow ($0/mo Vercel + Render + Neon)',
          '1. User Query -> Vercel Next.js 16.5 SSE Client',
          '2. PyJWT Auth + 4-Tier Document ACLs (public / internal / confidential / restricted)',
          '3. LangGraph router_node (prompt-injection screen + intent / tool routing + HITL)',
          '4. Google Gemini Embeddings (gemini-embedding-001, 768d RETRIEVAL_QUERY)',
          '5. Hybrid Retrieval (Neon PG16 pgvector HNSW + PostgreSQL GIN FTS) -> RRF Fusion',
          '6. Groq LLM (openai/gpt-oss-120b; qwen/qwen3.8-27b on 429) -> [Source N] Guardrail',
          'Live Demo : https://enterprise-knowledge-intelligence-a.vercel.app',
          'API Docs  : https://ekia-backend.onrender.com/docs',
        ].join('\n'),
      },
    },
    {
      id: 'ai-support',
      order: '03 / APPLIED AI SYSTEM',
      tier: 'secondary',
      name: 'AI Customer Support Platform',
      shortName: 'AI Support Platform',
      subtitle: 'Hybrid ML + RAG + Multimodal Computer Vision & Responsible AI',
      summary:
        'FastAPI customer support triage platform automating ticket categorization, sentiment risk detection, grounded KB draft replies, and HITL escalation.',
      problem:
        'Manual support queues delay urgent negative tickets and risk unsafe LLM responses or PII exposure when customers paste sensitive errors or screenshots.',
      solution:
        'Combined TF-IDF + Logistic Regression classification, VADER sentiment, optional YOLOv8 + EasyOCR screenshot parsing, category-boosted RAG + Groq LLaMA-3.1 (with deterministic fallback), and pre/post Responsible AI guardrails.',
      features: [
        'Input defense screens prompt-injection attempts and flags PII prior to generation.',
        'Optional YOLOv8 + EasyOCR extracts UI context from customer error screenshots.',
        'Post-generation heuristic evaluator and automatic low-confidence / high-urgency HITL escalation.',
        '192 passed Pytest tests verified in recorded pytest_output.txt.',
      ],
      githubUrl: 'https://github.com/kamalpraneeth/ai-support-platform',
      liveDemoUrl: 'https://ai-support-platform-2xnp.onrender.com',
      liveDemoNote: 'Live interactive ticket triage UI on Render Free.',
      tags: ['Python', 'FastAPI', 'Scikit-learn', 'DistilBERT + LoRA', 'TF-IDF RAG', 'Groq LLaMA-3.1', 'YOLOv8 + EasyOCR', 'Docker', 'Pytest'],
      metrics: [
        { value: '192 Passed', label: 'Recorded Pytest Suite', context: '192 passed, 2 skipped in pytest_output.txt' },
        { value: 'Multimodal', label: 'Text + Screenshot OCR', context: 'YOLOv8 + EasyOCR + Responsible AI guards' },
      ],
      screenshots: [
        {
          src: 'assets/projects/ai-support/01-intake.webp',
          title: 'Support Ticket Intake UI',
          caption: 'FastAPI-served dark glassmorphic customer ticket intake interface.',
          tag: 'Intake UI',
        },
        {
          src: 'assets/projects/ai-support/02-analysis.webp',
          title: 'Ticket Classification & AI Drafted Reply',
          caption: 'Automated Category, Urgency, Sentiment badges paired with RAG-grounded reply generation.',
          tag: 'Triage Output',
        },
      ],
      caseStudy: {
        highlights: [
          'Input defense blocks prompt-injection attempts and oversized payloads while flagging PII before LLM inference.',
          'Post-generation heuristic evaluator scores completeness, groundedness, and relevance alongside safety validation.',
          'Human-in-the-Loop escalation triggers automatically on low ML confidence or high-urgency negative tickets.',
        ],
        evalScope: 'Recorded test run shows 192 passed and 2 KB-directory-conditional skipped tests in tests/.',
        code: [
          '# AI Customer Support Platform Pipeline',
          'Input -> Responsible AI Validation (Injection / PII)',
          '     -> Optional YOLOv8 + EasyOCR image context',
          '     -> TF-IDF + LogisticRegression + VADER Sentiment',
          '     -> Category-boosted TF-IDF RAG -> Groq LLaMA-3.1 (or deterministic fallback)',
          '     -> Heuristic Eval + HITL Escalation Gate',
        ].join('\n'),
      },
    },
    {
      id: 'servicenow',
      order: '04 / ENTERPRISE AUTOMATION',
      tier: 'secondary',
      name: 'Enterprise AI ServiceNow Operations Portal',
      shortName: 'ServiceNow AIOps Portal',
      subtitle: 'ServiceNow Scoped App (x_snc_ai_ops) + FastAPI AI Gateway',
      summary:
        'Governed ITSM automation portal pairing a ServiceNow Scoped Application (x_snc_ai_ops) with a FastAPI AI gateway for confidence-routed incident handling.',
      problem:
        'Blindly auto-closing or routing ITSM tickets with AI creates compliance risk when uncertain classifications bypass human approval or audit logs.',
      solution:
        'Kept ServiceNow (x_snc_ai_ops) as system of record while routing FastAPI + TF-IDF + Groq llama-3.3-70b analysis through 3 confidence bands with mandatory audit trails.',
      features: [
        '3-tier confidence routing (>=90% auto-create, 70-89% manager review queue, <70% manual triage).',
        'ServiceNow Scoped App (IntakeAPI, AIOpsIncidentEngine, AIOpsAutoEscalation, u_ai_audit_trail).',
        'Duplicate incident detection and knowledge base recommendations prior to creation.',
        '9/9 FastAPI gateway Pytest unit and integration tests passing.',
      ],
      githubUrl: 'https://github.com/kamalpraneeth/enterprise-ai-servicenow-platform',
      liveDemoUrl: 'https://enterprise-ai-servicenow-platform.vercel.app',
      liveDemoNote: 'Live AIOps Ticket Intake & Manager Review Console on Vercel.',
      tags: ['ServiceNow (CAD/CSA)', 'Scoped App (x_snc_ai_ops)', 'FastAPI', 'Groq llama-3.3-70b', 'TF-IDF', 'JavaScript', 'Pytest'],
      metrics: [
        { value: '3-Tier', label: 'Confidence Routing', context: '>=90% Auto-Create · 70–89% Review · <70% Manual' },
        { value: '9 / 9', label: 'Pytest Gateway Tests', context: 'Verified unit & FastAPI endpoint tests' },
      ],
      screenshots: [
        {
          src: 'assets/projects/servicenow/01-aiops-portal.webp',
          title: 'ServiceNow AIOps Ticket Intake & Routing Console',
          caption: 'Live Vercel gateway integrating confidence routing, quick test scenarios, and ServiceNow PDI sync.',
          tag: 'Live UI',
        },
      ],
      caseStudy: {
        highlights: [
          'Scoped ServiceNow application (x_snc_ai_ops) keeps ServiceNow as the authoritative system of record.',
          'AI Decision Review Console lets managers override priority/category with mandatory audit trail reasons.',
          'Automated P1 Critical escalation Business Rule driven by AI risk score and sentiment.',
        ],
        evalScope: '9/9 Pytest unit and API gateway tests passing in tests/unit/test_ai_gateway.py.',
        code: [
          '// 3-Tier Confidence Routing -> ServiceNow x_snc_ai_ops',
          'confidence >= 90%  -> Auto-Create Incident via Scripted REST IntakeAPI.js',
          'confidence 70-89% -> AI Decision Review Console (Manager HITL Approval)',
          'confidence < 70%  -> Manual Analyst Classification',
          'All outcomes logged to custom compliance table: u_ai_audit_trail',
        ].join('\n'),
      },
    },
    {
      id: 'p2p-payroll',
      order: '05 / MICROSERVICES & FINTECH',
      tier: 'secondary',
      name: 'P2P & Payroll Platform — Java Spring Boot Financial Microservices',
      shortName: 'P2P & Payroll Microservices',
      subtitle: 'Spring Boot 3.x Microservices · Database Idempotency · React 19 Ledger Console',
      summary:
        'Decoupled Java 17 / Spring Boot 3.x Procure-to-Pay and Payroll financial microservices platform paired with a route-split React 19 Ledger Console.',
      problem:
        'Monolithic procurement and payroll pipelines risk cascading upstream failures and costly duplicate salary disbursements under network retries.',
      solution:
        'Separated Procurement (:8081), Invoice Finance (:8082), and Payroll (:8083) into bounded Spring Boot services with 422/503 fault isolation and unique (employee_id, pay_month) database constraints.',
      features: [
        'PO approval rules (<= $10k auto-approve; > $10k pending) with validated cross-service invoice checks.',
        'Fault isolation mapping invalid PO references to HTTP 422 and unreachable upstream services to HTTP 503.',
        'Database unique key idempotency preventing duplicate monthly payroll execution.',
        '48 JUnit 5 backend tests (16 per service) and React.lazy code splitting (791 kB -> 394 kB).',
      ],
      githubUrl: 'https://github.com/kamalpraneeth/p2p-payroll-platform',
      liveDemoUrl: 'https://p2p-payroll-platform.vercel.app',
      liveDemoNote: 'Live Ledger Console frontend on Vercel backed by 3 Spring Boot microservices.',
      tags: ['Java 17', 'Spring Boot 3.x', 'React 19', 'TypeScript', 'Tailwind v4', 'TanStack Query', 'Docker Compose', 'JUnit 5'],
      metrics: [
        { value: '48 Tests', label: 'Microservice Test Suite', context: '16 unit/integration tests per Spring Boot service' },
        { value: '3 Services', label: 'Bounded Contexts', context: 'Procurement (:8081), Invoice (:8082), Payroll (:8083)' },
      ],
      screenshots: [
        {
          src: 'assets/projects/p2p-payroll/01-ledger-console.webp',
          title: 'Ledger Console — Financial Overview',
          caption: 'Live React 19 + Tailwind v4 control room aggregating procurement, invoicing, and payroll workflows.',
          tag: 'Live UI',
        },
      ],
      caseStudy: {
        highlights: [
          'Fault-isolated inter-service communication maps missing POs to 422 and upstream outages to 503.',
          'Database unique constraint on (employee_id, pay_month) prevents duplicate monthly payroll runs.',
          'React.lazy + Suspense route splitting isolates Recharts, reducing initial JS chunk from 791 kB to 394 kB.',
        ],
        evalScope: '48 comprehensive backend unit and integration tests across the 3 Spring Boot services.',
        code: [
          '// P2P-Payroll Fault Isolation & Idempotency',
          'procurement-service (:8081)     -> Auto-approve PO <= $10k',
          'invoice-finance-service (:8082) -> RestTemplate PO validation (422 / 503)',
          'payroll-service (:8083)         -> Unique (employee_id, pay_month) constraint',
          'ledger-console                  -> React 19 + TanStack Query + React.lazy',
        ].join('\n'),
      },
    },
  ];

  /* ── 7 INTERACTIVE SYSTEM ARCHITECTURE VIEWS ───────────────── */
  var ARCHITECTURES = {
    'rag-agentic': {
      tabLabel: 'RAG & Agentic AI (EKIA)',
      title: 'EKIA — Hybrid RAG (pgvector + GIN RRF) & 6-Node LangGraph Pipeline',
      subtitle: 'Permission-aware enterprise retrieval, Gemini 768d neural embeddings, HITL approvals, and Groq synthesis with 429 fallback.',
      flow: 'Next.js SSE → PyJWT & 4-Tier ACL → LangGraph Router → Gemini 768d Embeddings → Hybrid pgvector HNSW + GIN RRF → Groq LLM → Citation Guardrail',
      nodes: [
        { id: 'query', icon: 'web', label: 'Next.js 16.5 SSE', sub: 'Vercel Hobby Client', x: 35, y: 105, ref: 'Frontend Entry', desc: 'Isolated Demo Session or signed-in workspace user submits streaming queries and policy comparisons over HTTPS/SSE.', tech: ['Next.js 16.5', 'TypeScript', 'Vercel'] },
        { id: 'auth', icon: 'shield', label: 'PyJWT & 4-Tier ACL', sub: 'RBAC Clearance', x: 205, y: 105, ref: 'Security Gateway', desc: 'Enforces JWT claims, UTC daily token/request budgets in PostgreSQL, and 4-tier document clearance (public..restricted).', tech: ['PyJWT', '4-Tier ACLs', 'Quota Guard'] },
        { id: 'router', icon: 'graph', label: 'LangGraph Router', sub: '6-Node + HITL', x: 375, y: 105, ref: 'LangGraph 1.2', desc: 'Screens prompt injection and routes requests across hybrid RAG or allowlisted tools with Human-in-the-Loop approval queues.', tech: ['LangGraph', 'HITL Approval', 'Injection Shield'] },
        { id: 'emb', icon: 'spark', label: 'Gemini 768d Emb', sub: 'gemini-embedding-001', x: 545, y: 38, ref: 'Dense Vectors', desc: 'Generates 768-dim neural query embeddings (RETRIEVAL_QUERY task separation + LRU cache), boosting zero-overlap paraphrase similarity by +384%.', tech: ['Gemini 768d', 'LRU Cache', 'Semantic Search'] },
        { id: 'rrf', icon: 'db', label: 'pgvector + GIN RRF', sub: 'Neon PG16 Hybrid', x: 545, y: 172, ref: 'Hybrid Retrieval', desc: 'Executes SQL ACL-filtered pgvector HNSW cosine distance + GIN full-text search, fused via Reciprocal Rank Fusion.', tech: ['PostgreSQL 16', 'pgvector HNSW', 'GIN + RRF'] },
        { id: 'llm', icon: 'cpu', label: 'Groq LLM Engine', sub: 'gpt-oss-120b / qwen', x: 725, y: 105, ref: 'Resilient Inference', desc: 'Generates structured answers from [Source N] evidence using openai/gpt-oss-120b with automatic HTTP 429 fallback to qwen/qwen3.8-27b.', tech: ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'Groq'] },
        { id: 'cite', icon: 'check', label: '[Source N] Guardrail', sub: '100% Validated Trace', x: 895, y: 105, ref: 'Output Verification', desc: 'Strips invalid citations, scrubs potential secrets, enforces refusal policy on out-of-scope questions, and attaches node latency trace.', tech: ['100% Citation Validity', 'v3_unseen 15/15'] },
      ],
      edges: [
        ['query', 'auth'], ['auth', 'router'], ['router', 'emb'], ['emb', 'rrf'], ['router', 'rrf'], ['rrf', 'llm'], ['llm', 'cite'],
      ],
    },
    'aws-cloud': {
      tabLabel: 'AWS Infrastructure (PredictIQ)',
      title: 'PredictIQ — AWS Terraform Stack (39 Resources) vs CI LocalStack & Render Hosting',
      subtitle: 'Explicit architectural separation: Ephemeral real AWS verification via Terraform 1.11.2 (torn down cleanly), LocalStack CI, and $0/mo Render+Neon live hosting.',
      flow: 'Terraform 1.11.2 IaC → VPC & Security Groups → EC2 (FastAPI + Docker/ECR) + RDS PG16 (pgvector) + S3/Lambda → CloudWatch & Budgets → Destroyed Cleanly (0 Orphans)',
      nodes: [
        { id: 'tf', icon: 'cloud', label: 'Terraform 1.11.2', sub: '39 AWS Resources', x: 35, y: 105, ref: 'Infrastructure as Code', desc: 'Declarative Terraform state provisioning 10 AWS services for reproducible cloud verification and clean teardown.', tech: ['Terraform 1.11.2', '39 Resources', '10 Services'] },
        { id: 'vpc', icon: 'shield', label: 'VPC & IAM Scope', sub: 'Subnets + Least Priv', x: 205, y: 105, ref: 'Network Perimeter', desc: 'Isolated public/private subnets, security groups, IAM instance profiles, and SSM Parameter Store secrets.', tech: ['AWS VPC', 'IAM', 'SSM Parameters'] },
        { id: 'ecr', icon: 'box', label: 'ECR + EC2 Compute', sub: 'Docker · t3.micro', x: 380, y: 40, ref: 'Application Tier', desc: 'Container image pushed to Amazon ECR and served on EC2 t3.micro passing 11/11 health checks & 32/32 load requests.', tech: ['Amazon ECR', 'EC2 t3.micro', 'Docker'] },
        { id: 's3', icon: 'db', label: 'S3 + Lambda Trigger', sub: 'Artifacts & Events', x: 380, y: 170, ref: 'Storage & Serverless', desc: 'S3 buckets store MLflow/dataset objects alongside event-driven AWS Lambda validation hooks.', tech: ['Amazon S3', 'AWS Lambda', 'MLflow Store'] },
        { id: 'rds', icon: 'db', label: 'RDS PG 16.11', sub: 'pgvector 0.8.0', x: 565, y: 105, ref: 'Managed Database', desc: 'Amazon RDS PostgreSQL 16.11 with pgvector 0.8.0 hosting star-schema warehouse and embeddings during AWS test run.', tech: ['Amazon RDS', 'PG 16.11', 'pgvector 0.8.0'] },
        { id: 'cw', icon: 'pulse', label: 'CloudWatch + Budget', sub: '11/11 + 16/16 E2E', x: 745, y: 40, ref: 'Observability & Cost', desc: 'CloudWatch log/metric monitoring and AWS Budget guardrails verified before executing terraform destroy (0 orphaned resources).', tech: ['CloudWatch', 'AWS Budgets', '0 Orphans'] },
        { id: 'ci', icon: 'check', label: 'LocalStack & Render', sub: 'CI Emulation + Live', x: 745, y: 170, ref: 'Continuous & Live Host', desc: 'GitHub Actions continuously runs LocalStack 3.8 Terraform tests; live public demo runs at $0/mo on Render Free + Neon PG16.', tech: ['LocalStack 3.8 CI', 'Render + Neon Live'] },
      ],
      edges: [
        ['tf', 'vpc'], ['vpc', 'ecr'], ['vpc', 's3'], ['ecr', 'rds'], ['s3', 'rds'], ['ecr', 'cw'], ['rds', 'cw'], ['tf', 'ci'],
      ],
    },
    'ml-shap': {
      tabLabel: 'AI / ML & SHAP Pipelines',
      title: 'PredictIQ — Predictive ML, Walk-Forward Forecasting & SHAP Explainability',
      subtitle: 'Four specialized modeling engines strictly separating public benchmarks (Telco, WDBC, UCI) from synthetic workspaces.',
      flow: 'Feature Store → Churn (XGBoost 0.8391) · 5-Model TimeSeriesSplit · RFM K-Means · Isolation Forest (0.9318) → SHAP Explainability → Champion Registry',
      nodes: [
        { id: 'feat', icon: 'db', label: 'Warehouse Features', sub: 'Holdout Splits', x: 40, y: 105, ref: 'Feature Engineering', desc: 'Deterministic lag, rolling-window, RFM monetary/frequency, and behavioral encodings with zero target leakage.', tech: ['Pandas / NumPy', 'Feature Store', 'Strict Split'] },
        { id: 'churn', icon: 'cpu', label: 'Churn Classification', sub: 'XGBoost 0.8391 AUC', x: 235, y: 38, ref: 'IBM Telco (7,043 rows)', desc: 'Calibrated XGBoost and RandomForest churn scoring with precision-recall threshold tuning and customer risk drivers.', tech: ['XGBoost 0.8391', 'RF 0.8405', 'Confusion Matrix'] },
        { id: 'fcst', icon: 'pulse', label: '5-Model Forecasting', sub: 'TimeSeriesSplit + CI', x: 235, y: 172, ref: 'Walk-Forward Eval', desc: 'Compares SeasonalNaive, MovingAverage, Ridge, RandomForest, and XGBoost with 30-day revenue horizon & 95% residual bounds.', tech: ['Ridge / XGBoost', '95% Residual CI', 'MAPE / RMSE'] },
        { id: 'seg', icon: 'graph', label: 'RFM & Anomaly', sub: 'K-Means + IsoForest', x: 445, y: 105, ref: 'Unsupervised Engine', desc: 'RFM clustering (Champions/At-Risk) paired with Isolation Forest outlier scoring (0.9318 ROC-AUC on WDBC).', tech: ['K-Means RFM', 'Isolation Forest', '0.9318 WDBC AUC'] },
        { id: 'shap', icon: 'spark', label: 'SHAP Explainer', sub: 'Tree + Linear Global/Local', x: 655, y: 105, ref: 'Explainable AI', desc: 'Computes TreeExplainer & LinearExplainer attributions for both cohort-wide drivers and single-customer waterfall reasoning.', tech: ['SHAP Values', 'Global Importance', 'Local Attribution'] },
        { id: 'api', icon: 'web', label: 'Scoring & NL2SQL', sub: 'FastAPI + Groq Grounded', x: 860, y: 105, ref: 'Inference & Insights', desc: 'Serves live predictions via REST and grounds Groq NL-to-SQL explanations (0.9778 live eval score across 5 domains).', tech: ['FastAPI Inference', 'Groq NL2SQL'] },
      ],
      edges: [
        ['feat', 'churn'], ['feat', 'fcst'], ['feat', 'seg'], ['churn', 'shap'], ['fcst', 'shap'], ['seg', 'shap'], ['shap', 'api'],
      ],
    },
    'data-eng': {
      tabLabel: 'Data Engineering & Star Schema',
      title: 'Multi-Tenant Ingestion, Pandera Data Contracts & Kimball Star Warehouse',
      subtitle: 'Idempotent PostgreSQL 16 dimensional modeling + pgvector indexing supporting both analytics BI and hybrid RAG.',
      flow: 'CSV / Excel / JSON → SHA-256 Content Hash → Pandera Contract Checks → Quality Score Gate → PG16 Star Schema + pgvector HNSW/GIN',
      nodes: [
        { id: 'ingest', icon: 'box', label: 'Multi-Format Upload', sub: 'CSV · XLSX · JSON', x: 40, y: 105, ref: 'Ingestion Entry', desc: 'Accepts tenant datasets via FastAPI streaming upload with size/type validation and UTF-8 normalization.', tech: ['FastAPI Upload', 'Multi-Tenant', 'Streaming'] },
        { id: 'hash', icon: 'shield', label: 'SHA-256 Dedupe', sub: 'Idempotent Hash', x: 230, y: 105, ref: 'Lineage Key', desc: 'Generates deterministic SHA-256 content fingerprints to prevent duplicate warehouse loads on retry.', tech: ['SHA-256', 'Idempotency'] },
        { id: 'pandera', icon: 'check', label: 'Pandera Contracts', sub: 'Type & Bounds Check', x: 420, y: 105, ref: 'Data Quality Gate', desc: 'Validates required columns, nullable bounds, date ranges, and computes dataset completeness/validity telemetry.', tech: ['Pandera', 'Schema Contract', 'Quality Score'] },
        { id: 'star', icon: 'db', label: 'Kimball Star ETL', sub: '4 Dims + fact_sales', x: 635, y: 40, ref: 'PostgreSQL 16', desc: 'Loads dim_date, dim_region, dim_product, dim_customer, and fact_sales with composite keys managed via Alembic.', tech: ['Star Schema', 'Alembic', 'PostgreSQL 16'] },
        { id: 'vec', icon: 'spark', label: 'pgvector + GIN', sub: 'HNSW + Full-Text', x: 635, y: 170, ref: 'Vector + Lexical Store', desc: 'Indexes document chunks with HNSW dense vectors (384d PredictIQ / 768d EKIA) alongside PostgreSQL GIN tsvector indices.', tech: ['pgvector HNSW', 'GIN tsvector', 'SQL ACL'] },
        { id: 'consumers', icon: 'web', label: 'ML, BI & RAG Store', sub: 'Single Source Truth', x: 855, y: 105, ref: 'Downstream Consumers', desc: 'Powers Power BI Direct/Import refresh, ML feature extraction, and grounded RAG / read-only NL-to-SQL queries.', tech: ['Power BI', 'ML Pipelines', 'NL2SQL'] },
      ],
      edges: [
        ['ingest', 'hash'], ['hash', 'pandera'], ['pandera', 'star'], ['pandera', 'vec'], ['star', 'consumers'], ['vec', 'consumers'],
      ],
    },
    'powerbi': {
      tabLabel: 'Power BI Semantic Architecture',
      title: 'PredictIQ — Compiled Power BI Desktop (.pbix / .pbip) Semantic Model',
      subtitle: '11-table VertiPaq star model, 8 relationships, and 62 DAX measures driving 5 executive and predictive report pages.',
      flow: 'PostgreSQL 16 Star Schema → 11 VertiPaq Tables → 8 Active Star Relationships → 62 Organized DAX Measures → 5 Interactive Report Pages + Drill-Through',
      nodes: [
        { id: 'src', icon: 'db', label: 'PG16 Star Tables', sub: 'Facts & Dimensions', x: 40, y: 105, ref: 'Source Layer', desc: 'Connects curated dimensional facts, ML scoring outputs, anomaly logs, and MLflow registry summaries.', tech: ['PostgreSQL 16', 'Star Schema'] },
        { id: 'verti', icon: 'box', label: 'VertiPaq Model', sub: '11 Tables · 8 Links', x: 235, y: 105, ref: 'TMDL Definition', desc: 'Structured .pbip TMDL definition enforcing clean 1-to-many single-direction star filtering across 11 model tables.', tech: ['11 Tables', '8 Relationships', '.pbip / TMDL'] },
        { id: 'dax', icon: 'spark', label: '62 DAX Measures', sub: 'YoY · Margin · Risk', x: 435, y: 105, ref: 'Calculation Layer', desc: 'Time-intelligence revenue growth, retention cohorts, churn exposure bands, forecast deltas, and model accuracy KPIs.', tech: ['62 DAX Measures', 'Time Intelligence', 'Variables'] },
        { id: 'exec', icon: 'web', label: 'Executive & Sales', sub: 'Pages 1–3 BI Views', x: 655, y: 40, ref: 'Executive BI', desc: 'Executive Overview, Sales & Profit Dynamics, Customer Cohorts, and Regional Product Matrix report pages.', tech: ['Executive Page', 'Sales & Regional'] },
        { id: 'pred', icon: 'pulse', label: 'Predictive Intelligence', sub: 'Churn · Forecast · MLflow', x: 655, y: 170, ref: 'ML in Power BI', desc: 'Surfaces 30-day ML forecasts, high-risk churn segments, WDBC/sales anomalies, and active Champion model metadata.', tech: ['Forecast View', 'Churn Segments', 'Tooltip + Drill'] },
        { id: 'pbix', icon: 'check', label: 'Compiled .pbix', sub: 'Validated Artifact', x: 865, y: 105, ref: 'Deliverable', desc: 'Version-controlled .pbip semantic definition alongside compiled PredictIQ_Enterprise_Analytics.pbix artifact.', tech: ['.pbix Artifact', '5 Pages + Drill'] },
      ],
      edges: [
        ['src', 'verti'], ['verti', 'dax'], ['dax', 'exec'], ['dax', 'pred'], ['exec', 'pbix'], ['pred', 'pbix'],
      ],
    },
    'mlops-k8s': {
      tabLabel: 'MLOps, Kind K8s & Drift',
      title: 'PredictIQ — MLflow Governance, Evidently Drift & Kubernetes (kind / Helm) CI',
      subtitle: 'Model lifecycle reliability with promotion gates, PSI/KS drift checks, Prometheus/Grafana monitoring, and 8/8 passing GitHub Actions jobs.',
      flow: 'Experiment Runs → MLflow Registry (71 Tables + S3) → Promotion Gate & Rollback → Evidently & PSI Drift → kind/Calico/Helm K8s → Prometheus + Grafana',
      nodes: [
        { id: 'exp', icon: 'cpu', label: 'Model Training', sub: 'Cross-Val & Metrics', x: 40, y: 105, ref: 'Training Pipeline', desc: 'Logs parameters, ROC-AUC/RMSE metrics, SHAP summaries, and serialized model binaries per training run.', tech: ['XGBoost / SKLearn', 'Artifacts'] },
        { id: 'reg', icon: 'db', label: 'MLflow Registry', sub: '71 Tables + S3 Store', x: 230, y: 105, ref: 'Neon PG16 + S3', desc: 'Persistent MLflow tracking backend managing Staging → Champion promotion rules and 1-click rollback.', tech: ['MLflow', 'Neon PG16', 'Champion Gate'] },
        { id: 'drift', icon: 'pulse', label: 'Evidently + PSI/KS', sub: 'Feature & Concept', x: 430, y: 40, ref: 'Drift Monitoring', desc: 'Detects covariate and prediction drift across incoming tenant uploads and triggers automated retraining alerts.', tech: ['Evidently AI', 'PSI / KS Tests', 'Drift Alert'] },
        { id: 'prom', icon: 'web', label: 'Prometheus + Grafana', sub: 'Alertmanager Live', x: 430, y: 170, ref: 'Observability Stack', desc: 'Scrapes FastAPI latency, prediction error rates, and drift counters with Alertmanager routing verified in CI.', tech: ['Prometheus', 'Alertmanager', 'Grafana'] },
        { id: 'k8s', icon: 'cloud', label: 'Kubernetes (kind)', sub: 'Calico + Helm HPA', x: 645, y: 105, ref: 'Container Orchestration', desc: 'Provisions ephemeral kind cluster with Calico CNI, metrics-server, Helm chart release, HPA scaling, and rollback tests.', tech: ['kind + Calico', 'Helm HPA', 'Rolling Upgrade'] },
        { id: 'gha', icon: 'check', label: '8 / 8 CI Workflows', sub: 'GitHub Actions Green', x: 855, y: 105, ref: 'Automated Verification', desc: 'Enforces lint, unit tests, LocalStack Terraform, Docker build, K8s Helm, observability, and RAG checks per push.', tech: ['GitHub Actions', '8/8 Jobs Passed'] },
      ],
      edges: [
        ['exp', 'reg'], ['reg', 'drift'], ['reg', 'prom'], ['drift', 'k8s'], ['prom', 'k8s'], ['k8s', 'gha'],
      ],
    },
    'fullstack': {
      tabLabel: 'Full-Stack & Microservices',
      title: 'Polyglot Full-Stack, ServiceNow ITSM Gateway & Spring Boot Microservices',
      subtitle: 'Production API contracts, route-split React 18/19 & Next.js 16.5 frontends, Java 17 Spring Boot isolation, and Scoped ServiceNow ITSM.',
      flow: 'React 18 / Next.js 16.5 UI → FastAPI / Spring Boot 3.x Gateways → Fault Isolation (422/503) & Idempotency → ServiceNow x_snc_ai_ops + PG16',
      nodes: [
        { id: 'ui', icon: 'web', label: 'React 19 & Next.js', sub: 'TS · Lazy Route Split', x: 40, y: 105, ref: 'Frontend Clients', desc: 'TypeScript UIs with TanStack Query, React.lazy chunk splitting (791 kB → 394 kB), and dark editorial accessibility.', tech: ['React 18/19', 'Next.js 16.5', 'TypeScript'] },
        { id: 'fapi', icon: 'cpu', label: 'FastAPI Gateways', sub: '90 Ops · PyJWT · SSE', x: 245, y: 40, ref: 'Python APIs', desc: 'Async Pydantic v2 backends power PredictIQ, EKIA, AI Support, and ServiceNow AIOps with OpenAPI & SSE streaming.', tech: ['FastAPI', 'Argon2id / PyJWT', '83/83 Pytest'] },
        { id: 'sb', icon: 'box', label: 'Spring Boot 3.x', sub: 'Java 17 (3 Services)', x: 245, y: 170, ref: 'P2P & Payroll', desc: 'Bounded services (:8081 Procurement, :8082 Invoice, :8083 Payroll) with 48 JUnit tests and Docker Compose.', tech: ['Java 17', 'Spring Boot 3.x', '48 JUnit Tests'] },
        { id: 'resil', icon: 'shield', label: 'Fault & Idempotency', sub: '422 / 503 · Unique Key', x: 475, y: 105, ref: 'Reliability Layer', desc: 'Unique (employee_id, pay_month) constraint prevents duplicate payrolls; RestTemplate PO guard isolates upstream errors.', tech: ['422/503 Guards', 'DB Idempotency', 'Rate Limits'] },
        { id: 'sn', icon: 'graph', label: 'ServiceNow Scope', sub: 'x_snc_ai_ops + HITL', x: 685, y: 105, ref: 'Enterprise ITSM', desc: 'Scripted REST IntakeAPI, AIOpsAutoEscalation, 3-tier confidence router, and u_ai_audit_trail governance table.', tech: ['ServiceNow CAD', 'x_snc_ai_ops', 'Audit Trail'] },
        { id: 'qa', icon: 'check', label: 'Pytest + Playwright', sub: 'Multi-Repo QA', x: 880, y: 105, ref: 'End-to-End Verification', desc: 'Combined Pytest, JUnit 5, Vitest, and live Playwright browser E2E suites verifying APIs and live production deployments.', tech: ['192+83+48+9 Tests', 'Playwright E2E'] },
      ],
      edges: [
        ['ui', 'fapi'], ['ui', 'sb'], ['fapi', 'resil'], ['sb', 'resil'], ['resil', 'sn'], ['sn', 'qa'],
      ],
    },
  };

  /* ── RECRUITER ROLE ALIGNMENT (11 ENTRY-LEVEL ROLES) ──────────── */
  var TARGET_ROLES = [
    { role: 'AI/ML Engineer', proof: 'Churn XGBoost 0.8391, Forecasting, SHAP, WDBC Anomaly', anchor: '#project-predictiq' },
    { role: 'Generative AI Engineer', proof: 'Hybrid pgvector+GIN RRF, Gemini 768d, 6-Node LangGraph', anchor: '#project-ekia' },
    { role: 'Software Engineer', proof: 'FastAPI (90 ops), Spring Boot 3.x, React 19, Next.js 16.5', anchor: '#project-p2p-payroll' },
    { role: 'Python Developer', proof: 'FastAPI Async Services, Pydantic v2, Pandera ETL, Pytest', anchor: '#project-predictiq' },
    { role: 'Backend Developer', proof: 'PyJWT/Argon2id RBAC, 4-Tier ACLs, 422/503 Fault Isolation', anchor: '#project-ekia' },
    { role: 'Data Scientist', proof: 'Predictive Modeling, SHAP Explainability, Mann-Whitney & Pearson Tests', anchor: '#project-predictiq' },
    { role: 'Data Analyst', proof: 'Power BI (.pbix/.pbip, 62 DAX), SQL Windows, Cohort Analytics', anchor: '#project-predictiq' },
    { role: 'Data Engineer', proof: 'SHA-256 Dedupe, Pandera Contracts, 11-Table Star Schema', anchor: '#project-predictiq' },
    { role: 'Cloud & MLOps Engineer', proof: 'Terraform AWS (39 res), LocalStack, kind K8s, MLflow, Grafana', anchor: '#evidence' },
    { role: 'QA Automation Engineer', proof: '192 + 83 + 48 + 9 Tests, 9/9 Live E2E, CI Quality Gates', anchor: '#evidence' },
    { role: 'AI Support & ServiceNow Dev', proof: 'Certified CAD & CSA, x_snc_ai_ops, 3-Tier Router, TF-IDF RAG + EasyOCR', anchor: '#project-servicenow' },
  ];

  /* ── COMPACT VERIFIED ENGINEERING EVIDENCE ───────────────────── */
  var ENGINEERING_EVIDENCE = [
    {
      category: 'CI/CD & Kubernetes Verification',
      headline: '8 / 8 & 3 / 3 Green Workflows',
      detail: 'PredictIQ passes 8 GitHub Actions verification workflows (lint, security, Docker build, LocalStack 3.8 + Terraform, kind + Calico + metrics-server + Helm HPA rollback, Prometheus/Alertmanager/Grafana scrape, and Ollama RAG). EKIA passes all 3 CI jobs.',
      proofImg: 'assets/projects/predictiq/08-ci-k8s-terraform.webp',
      proofLabel: 'View K8s & Terraform CI Run',
      tags: ['GitHub Actions', 'kind + Calico + Helm', 'Prometheus + Grafana'],
    },
    {
      category: 'Automated Test Suites & Coverage',
      headline: '332+ Verified Repo Tests',
      detail: 'EKIA: 83/83 Pytest (88% coverage) + 5/5 Vitest + 9/9 live Playwright E2E. AI Support: 192 passed Pytest (2 conditional skipped). P2P & Payroll: 48 JUnit 5 microservice tests. ServiceNow AIOps: 9/9 FastAPI gateway Pytest tests.',
      proofImg: 'assets/projects/predictiq/09-ci-pipeline-green.webp',
      proofLabel: 'View Quality & CI Gate Screenshot',
      tags: ['Pytest (88% Cov)', 'Playwright E2E', 'JUnit 5 + Vitest'],
    },
    {
      category: 'ML & Grounded LLM Benchmarks',
      headline: '0.8391 AUC · 100% (15/15) Unseen',
      detail: 'PredictIQ: Telco Churn XGBoost 0.8391 test ROC-AUC, WDBC Isolation Forest 0.9318 ROC-AUC, and 0.9778 live Groq NL2SQL evaluation across 5 domains. EKIA: 100% pass (15/15) & 100% citation validity on v3_unseen (81.8% lexical recall).',
      tags: ['IBM Telco & WDBC', 'EKIA v3_unseen', 'MLflow + Evidently'],
    },
    {
      category: 'Cloud & Infrastructure Honesty',
      headline: 'AWS Ephemeral vs $0/mo Live',
      detail: 'PredictIQ provisioned & verified 39 Terraform 1.11.2 resources across 10 AWS services (11/11 checks, 32/32 load, 16/16 E2E) before full teardown (0 orphans); live demos run on Render + Neon + Vercel. EKIA uses Vercel + Render + Neon (no AWS or Terraform).',
      tags: ['Terraform 1.11.2 AWS', 'LocalStack 3.8 CI', 'Render + Vercel + Neon'],
    },
  ];

  global.PORTFOLIO_DATA = {
    PROFILE: PROFILE,
    EXPERTISE_DOMAINS: EXPERTISE_DOMAINS,
    TARGET_ROLES: TARGET_ROLES,
    ENGINEERING_EVIDENCE: ENGINEERING_EVIDENCE,
    PROJECTS: PROJECTS,
    ARCHITECTURES: ARCHITECTURES,
  };
})(window);
