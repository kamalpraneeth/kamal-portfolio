/* ============================================================================
   PORTFOLIO DATA — Verified READMEs, Screenshots, Credentials & Skills
   ============================================================================ */
(function (global) {
  'use strict';

  var PROFILE = {
    name: 'Batchu Kamal Praneeth',
    shortName: 'BKP',
    headline: 'AI/ML Engineer | Generative AI & Agentic AI | Software Developer',
    intro:
      'AI & Machine Learning graduate building intelligent software systems, advanced AI applications, scalable backend solutions and data-driven platforms.',
    location: 'Eluru, Andhra Pradesh, India',
    email: 'kamalpraneethbatchu@gmail.com',
    phone: '+91 6301179267',
    github: 'https://github.com/kamalpraneeth',
    linkedin: 'https://linkedin.com/in/kamal-praneeth-batchu-352b68258',
    portfolio: 'https://kamal-portfolio-one-beta.vercel.app/',
    education: {
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      institution: 'JNTUK — Ramachandra College of Engineering, Eluru, AP',
      period: '2022 – April 2026',
      status: 'Completed April 2026',
      cgpa: '8.1 / 10',
    },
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

  var PROJECTS = [
    {
      id: 'predictiq',
      order: '01 / FLAGSHIP PLATFORM',
      tier: 'flagship',
      name: 'PredictIQ — Enterprise Predictive Analytics & Cloud Intelligence Platform',
      shortName: 'PredictIQ',
      subtitle: 'Predictive ML · SHAP Explainability · Power BI · GenAI RAG · MLOps',
      summary:
        'End-to-end multi-tenant predictive analytics, data engineering, MLOps, and Business Intelligence platform combining churn prediction, 5-model sales forecasting, RFM K-Means segmentation, Isolation Forest anomaly detection, SHAP explainability, compiled Microsoft Power BI Desktop dashboards, MLflow governance, Evidently drift alerts, and a pgvector RAG + read-only NL-to-SQL assistant.',
      githubUrl: 'https://github.com/kamalpraneeth/predictiq-cloud-analytics-mlops',
      liveDemoUrl: 'https://predictiq-cloud-analytics.onrender.com',
      liveDemoNote: 'Live on Render Free + Neon PG16 + Groq (interactive read-only demo; sleeps after 15m idle).',
      tags: [
        'Python 3.12',
        'FastAPI',
        'React 18',
        'PostgreSQL 16 + pgvector',
        'XGBoost',
        'SHAP',
        'MLflow',
        'Evidently',
        'Groq (gpt-oss-120b)',
        'Power BI (.pbix/.pbip)',
        'Docker',
        'Kubernetes (kind CI)',
        'Terraform (AWS + LocalStack)',
        'GitHub Actions',
      ],
      metrics: [
        { value: '0.8391', label: 'Churn Test ROC-AUC', context: 'XGBoost on IBM Telco (7,043 rows); RF 0.8405' },
        { value: '0.9318', label: 'Anomaly ROC-AUC', context: 'Isolation Forest on UCI WDBC benchmark (397 rows)' },
        { value: '5 Pages', label: 'Power BI Desktop Report', context: '11 VertiPaq tables, 8 relationships, 62 DAX measures' },
        { value: '8 / 8 Jobs', label: 'CI & Verification Workflows', context: 'CI/CD + kind/Helm K8s + LocalStack + Ollama RAG' },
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
          caption: 'Persistent MLflow tracking on Neon PG16 + S3 object storage with champion promotion gates and rollback.',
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
      ],
      caseStudy: {
        highlights: [
          'Multi-tenant CSV, Excel, and JSON upload with SHA-256 hashing, Pandera validation, and idempotent Kimball star-schema ETL.',
          '4 ML pipelines (Churn, Forecasting, RFM Segmentation, Anomaly Detection) with global + per-prediction SHAP explanations.',
          'MLflow model registry (71 tables on Neon PG16) with automated promotion gates, 1-click rollback, and Evidently + PSI drift alerts.',
          'Terraform 1.11.2 AWS stack (39 resources across VPC, EC2, RDS PG16 + pgvector, S3, ECR, Lambda, CloudWatch, Budgets) verified ephemerally and destroyed cleanly; LocalStack + kind/Calico/Helm validated in GitHub Actions.',
        ],
        evalScope:
          'Public benchmarks (IBM Telco 7,043 rows, UCI Online Retail 15k rows, WDBC 397 rows) are strictly separated from [SYNTHETIC DEMO] workspace data. Live Groq NL2SQL evaluation verified across 5 business domains (0.9778 grounded score).',
        code: [
          '// PredictIQ Case Study — Verified Stack & Endpoints',
          'App URL     : https://predictiq-cloud-analytics.onrender.com',
          'OpenAPI     : https://predictiq-cloud-analytics.onrender.com/docs (90 ops)',
          'Models      : XGBoost, RandomForest, LogReg, Ridge, K-Means, IsolationForest',
          'Explainable : SHAP LinearExplainer + TreeExplainer',
          'Power BI    : PredictIQ_Enterprise_Analytics.pbix / .pbip (62 DAX measures)',
          'Cloud/IaC   : Render + Neon PG16 + Terraform 1.11.2 (AWS verified & torn down) + kind CI',
        ].join('\n'),
      },
    },
    {
      id: 'ekia',
      order: '02 / FLAGSHIP PLATFORM',
      tier: 'flagship',
      name: 'EKIA — Enterprise Knowledge Intelligence Assistant',
      shortName: 'EKIA',
      subtitle: 'Permission-Aware Hybrid RAG · 6-Node LangGraph · Empirical Groq/Gemini Benchmarks',
      summary:
        'Production-hardened enterprise Generative AI platform pairing 768-dim Google Gemini dense neural embeddings (gemini-embedding-001) and PostgreSQL 16 pgvector HNSW + GIN Full-Text Search with Reciprocal Rank Fusion, a compiled 6-node LangGraph StateGraph with Human-in-the-Loop approvals, 4-tier document ACLs, and strict [Source N] citation validation.',
      githubUrl: 'https://github.com/kamalpraneeth/enterprise-knowledge-intelligence-assistant',
      liveDemoUrl: 'https://enterprise-knowledge-intelligence-a.vercel.app',
      liveDemoNote: 'Instant no-sign-up Demo Session on Vercel Hobby + Render Free + Neon PG16 (~30–50s Render cold start).',
      apiDocsUrl: 'https://ekia-backend.onrender.com/docs',
      tags: [
        'Python 3.12',
        'FastAPI',
        'Next.js 16.5',
        'TypeScript',
        'LangGraph 1.2',
        'Groq (openai/gpt-oss-120b)',
        'Google Gemini Embeddings (768d)',
        'PostgreSQL 16 + pgvector',
        'Docker',
        'GitHub Actions',
        'Neon',
        'Render',
        'Vercel',
      ],
      metrics: [
        { value: '100% (15/15)', label: 'Unseen Benchmark Pass Rate', context: 'Independent v3_unseen suite (11 QA + 4 refusal) across 5 seeded policies' },
        { value: '100% / 100%', label: 'Hit Rate & Citation Validity', context: 'MRR 1.0000 & 11/11 clickable citations on v3_unseen (81.8% strict lexical recall)' },
        { value: '83 / 88%', label: 'Backend Pytest & Coverage', context: '83/83 Pytest tests passed (88% coverage) + 5/5 Vitest frontend tests' },
        { value: '9/9 & 3/3', label: 'Live Playwright E2E & CI', context: '9/9 live E2E browser journeys passed (0 errors) + 3/3 GitHub Actions CI jobs' },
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
          'Dense neural embedding upgrade (gemini-embedding-001, 768d) raised zero-overlap paraphrase top-1 cosine similarity from 0.1454 to 0.7033 (+384%) and paraphrase hit rate to 100%.',
          '6-node typed LangGraph StateGraph (router → retrieve / tool_node → generate → guardrail → fallback) with HITL AgentApproval gating and secret-leak redaction.',
          'Resilient Groq free-tier inference (openai/gpt-oss-120b with reasoning_effort="low" and automatic HTTP 429 failover to qwen/qwen3.8-27b).',
          '$0/month cloud architecture (Vercel Hobby + Render Free + Neon PG16 + Groq + Gemini) with measured 150.07 MB peak RSS under load.',
        ],
        evalScope:
          'Evaluated on offline mocks vs live Groq/Gemini separately. Independent v3_unseen suite (15 questions across 5 synthetic policies) achieved 100% pass rate, 100% hit rate, 100% citation validity, and 100% refusal defense (4/4); strict lexical substring recall is 81.8% due to valid semantic paraphrases.',
        code: [
          '// EKIA Verified Execution Flow',
          '1. User Query -> Vercel Next.js 16.5 SSE client',
          '2. PyJWT Auth + 4-tier Document ACLs (public / internal / confidential / restricted)',
          '3. LangGraph router_node (prompt-injection guard + intent/tool routing)',
          '4. Google Gemini Embeddings (gemini-embedding-001, 768d RETRIEVAL_QUERY)',
          '5. Hybrid Retrieval (Neon pgvector HNSW + PostgreSQL GIN FTS) + RRF',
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
        'End-to-end FastAPI support automation platform combining TF-IDF + Logistic Regression classification, VADER sentiment, DistilBERT + LoRA adapter support, category-boosted TF-IDF RAG retrieval, Groq LLaMA-3.1 generation (with safe deterministic fallback), optional YOLOv8 + EasyOCR screenshot inspection, and Responsible AI prompt-injection/PII/HITL escalation.',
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
          '     -> Category-boosted TF-IDF RAG -> Groq LLaMA-3.1 (or canned fallback)',
          '     -> Heuristic Eval + HITL Escalation Gate',
        ].join('\n'),
      },
    },
    {
      id: 'servicenow',
      order: '04 / ENTERPRISE ITSM',
      tier: 'secondary',
      name: 'Enterprise AI ServiceNow Operations Portal',
      shortName: 'ServiceNow AIOps Portal',
      subtitle: 'ServiceNow Scoped App (x_snc_ai_ops) + FastAPI AI Gateway',
      summary:
        'Enterprise ITSM gateway integrating a ServiceNow Scoped Application (x_snc_ai_ops, AIOpsIncidentEngine, IntakeAPI, AIOpsAutoEscalation, u_ai_audit_trail) with a FastAPI AI Gateway featuring TF-IDF duplicate detection, KB recommendations, Groq llama-3.3-70b-versatile root-cause insights, and 3-tier Human-in-the-Loop confidence routing.',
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
      schematic: [
        { k: 'Intake Gateway', v: 'FastAPI /api/v1/tickets/intake' },
        { k: 'Pre-Checks', v: 'KB Recommender + TF-IDF Duplicate Check' },
        { k: 'AI Analysis', v: 'Sentiment + Groq llama-3.3-70b-versatile' },
        { k: '3-Tier Router', v: '>=90% Auto | 70–89% HITL | <70% Manual' },
        { k: 'ServiceNow Scope', v: 'x_snc_ai_ops + u_ai_audit_trail' },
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
      order: '05 / MICROSERVICES',
      tier: 'secondary',
      name: 'P2P & Payroll Platform',
      shortName: 'P2P & Payroll Platform',
      subtitle: 'Spring Boot 3.x Microservices · Database Idempotency · React 19 Ledger Console',
      summary:
        'Decoupled enterprise Procure-to-Pay and Payroll platform featuring three independent Spring Boot 3.x / Java 17 microservices (procurement-service, invoice-finance-service, payroll-service), REST validation with 422/503 fault isolation, JPA unique-index payroll idempotency, Docker Compose, and a route-split React 19 + Tailwind v4 Ledger Console.',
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
      schematic: [
        { k: 'Ledger Console', v: 'React 19 + TypeScript + Tailwind v4' },
        { k: 'procurement-service', v: 'PO auto-approve <= $10k; > $10k pending' },
        { k: 'invoice-finance-service', v: 'RestTemplate PO check + 422/503 guard' },
        { k: 'payroll-service', v: 'Unique (employee_id, pay_month) guard' },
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

  var ARCHITECTURES = {
    ekia: {
      title: 'EKIA — Permission-Aware Hybrid RAG & 6-Node LangGraph Pipeline',
      subtitle: 'Runtime execution order across Next.js, PyJWT/ACL, LangGraph, Gemini 768d, pgvector RRF & Groq.',
      flow: 'User Query → Auth & 4-Tier ACL → LangGraph Router → Gemini 768d Embeddings → Hybrid Retrieval (pgvector HNSW + GIN FTS) → RRF → Groq LLM → Grounded Citations',
      nodes: [
        { id: 'query', label: 'User Query', sub: 'Next.js 16.5 · SSE', x: 40, y: 105, ref: 'Vercel Hobby Frontend', desc: 'Isolated read-only Demo Session or authenticated user submits queries over HTTPS REST & SSE streaming.', tech: ['Next.js 16.5', 'TypeScript', 'Vercel'] },
        { id: 'auth', label: 'Auth & ACL', sub: 'PyJWT · 4-Tier Clearance', x: 205, y: 105, ref: 'FastAPI Security Layer', desc: 'Validates JWT identity, enforces rate limits + UTC daily DB quotas, and determines allowed clearance (public..restricted).', tech: ['PyJWT', 'RBAC', 'Rate Limiter'] },
        { id: 'router', label: 'LangGraph Router', sub: 'Injection Guard + Intent', x: 370, y: 105, ref: '6-Node StateGraph', desc: 'Screens prompt injection and routes between hybrid RAG retrieval or RBAC-allowlisted tools with HITL approval queue.', tech: ['LangGraph', 'HITL Queue', 'Guardrails'] },
        { id: 'emb', label: 'Neural Embeddings', sub: 'Gemini 768d Vectors', x: 540, y: 40, ref: 'Google Gemini Free Tier', desc: 'Encodes queries using gemini-embedding-001 (768d) with RETRIEVAL_QUERY task separation and LRU caching.', tech: ['gemini-embedding-001', '768 dims'] },
        { id: 'rrf', label: 'Hybrid Retrieval + RRF', sub: 'pgvector HNSW + GIN', x: 540, y: 170, ref: 'Neon PostgreSQL 16', desc: 'Executes ACL-filtered pgvector HNSW cosine search + PostgreSQL GIN full-text search, fused via Reciprocal Rank Fusion.', tech: ['PostgreSQL 16', 'pgvector HNSW', 'GIN FTS'] },
        { id: 'llm', label: 'Groq LLM Synthesis', sub: 'gpt-oss-120b + Fallback', x: 725, y: 105, ref: 'Groq Free Tier', desc: 'Generates grounded answers from numbered [Source N] chunks with automatic 429 fallback to qwen/qwen3.8-27b.', tech: ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b'] },
        { id: 'cite', label: 'Citations & Guardrail', sub: 'Validation + Trace', x: 895, y: 105, ref: 'Guardrail Node', desc: 'Normalizes brackets, strips out-of-range citation indices, scrubs secret leaks, and returns clickable citations.', tech: ['100% Citation Validity', 'Node Trace'] },
      ],
      edges: [
        ['query', 'auth'], ['auth', 'router'], ['router', 'emb'], ['emb', 'rrf'], ['router', 'rrf'], ['rrf', 'llm'], ['llm', 'cite'],
      ],
    },
    predictiq: {
      title: 'PredictIQ — Predictive ML, Power BI, GenAI RAG & Cloud MLOps Stack',
      subtitle: 'End-to-end star-schema warehouse, SHAP explainability, MLflow registry, Power BI & IaC pipeline.',
      flow: 'Ingest & Pandera ETL → PG16 Star Schema → ML + SHAP Pipelines → MLflow & Drift Monitor → FastAPI + pgvector RAG → React 18 SPA & Power BI',
      nodes: [
        { id: 'etl', label: 'Ingest & Pandera ETL', sub: 'CSV / Excel / JSON', x: 45, y: 105, ref: 'data_engineering/etl.py', desc: 'SHA-256 dataset hashing, Pandera schema validation, quality scoring, and multi-tenant star-schema ingestion.', tech: ['Pandera', 'SHA-256', 'Star ETL'] },
        { id: 'wh', label: 'Star Warehouse', sub: 'PG16 + pgvector', x: 225, y: 105, ref: 'Neon / RDS PG16', desc: 'Kimball star schema (dim_date, dim_region, dim_product, dim_customer, fact_sales) with tenant isolation.', tech: ['PostgreSQL 16', 'pgvector', 'Alembic'] },
        { id: 'ml', label: 'ML & SHAP Pipelines', sub: 'XGBoost · RFM · Anomaly', x: 410, y: 40, ref: 'ml_pipelines/', desc: 'Churn (XGBoost 0.8391 Telco ROC-AUC), 5-model TimeSeriesSplit forecasting, RFM K-Means, Isolation Forest & SHAP.', tech: ['XGBoost', 'Scikit-learn', 'SHAP'] },
        { id: 'mlflow', label: 'MLflow & Drift', sub: 'Champion + Evidently', x: 410, y: 170, ref: 'mlops/governance.py', desc: 'Tracks runs in Neon PG16 + S3 storage, enforces promotion gates & rollback, and detects PSI/Evidently drift.', tech: ['MLflow', 'Evidently', 'PSI / KS'] },
        { id: 'api', label: 'FastAPI + GenAI RAG', sub: '90 Ops · Read-Only NL2SQL', x: 605, y: 105, ref: 'backend/app/main.py', desc: 'JWT/Argon2id RBAC API serving analytics, predictions, Prometheus metrics, and pgvector + Groq NL-to-SQL chat.', tech: ['FastAPI', 'Groq LLM', 'Prometheus'] },
        { id: 'bi', label: 'React SPA & Power BI', sub: 'UI + 62 DAX Measures', x: 795, y: 45, ref: 'React 18 + .pbix/.pbip', desc: 'Interactive React 18 analytics console paired with compiled 5-page Power BI Desktop semantic model.', tech: ['React 18', 'Recharts/Plotly', 'Power BI'] },
        { id: 'iac', label: 'Cloud & CI/CD IaC', sub: 'Render + Terraform / kind', x: 795, y: 170, ref: 'Docker + Terraform + K8s', desc: 'Live on Render Free + Neon; Terraform AWS stack verified & destroyed cleanly; LocalStack & kind/Helm in CI.', tech: ['Docker', 'Terraform', 'kind + Helm'] },
      ],
      edges: [
        ['etl', 'wh'], ['wh', 'ml'], ['ml', 'mlflow'], ['wh', 'api'], ['mlflow', 'api'], ['api', 'bi'], ['api', 'iac'],
      ],
    },
  };

  var SKILL_CATEGORIES = [
    { id: 'all', label: 'All Domains' },
    { id: 'programming', label: 'Programming' },
    { id: 'ai-ml', label: 'AI & ML' },
    { id: 'generative-ai', label: 'Generative AI' },
    { id: 'agentic-ai', label: 'Agentic AI' },
    { id: 'data-analytics', label: 'Data Analytics' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'databases', label: 'Databases' },
    { id: 'cloud-devops', label: 'Cloud & DevOps' },
    { id: 'enterprise', label: 'ServiceNow' },
    { id: 'testing', label: 'Testing & Evals' },
  ];

  var SKILLS = [
    { id: 'python', name: 'Python 3.12', cat: 'programming', summary: 'Primary language across FastAPI services, ML pipelines, LangGraph agents, and Pytest suites.', projects: ['PredictIQ', 'EKIA', 'AI Support Platform', 'ServiceNow AIOps'], related: ['fastapi', 'langgraph', 'xgboost'] },
    { id: 'typescript', name: 'TypeScript', cat: 'programming', summary: 'Typed frontend engineering across React SPAs and Next.js App Router.', projects: ['PredictIQ', 'EKIA', 'P2P & Payroll'], related: ['react', 'nextjs'] },
    { id: 'java', name: 'Java 17', cat: 'programming', summary: 'Microservice architecture using Spring Boot 3.x, JPA, and JUnit 5.', projects: ['P2P & Payroll'], related: ['spring-boot', 'docker'] },
    { id: 'javascript', name: 'JavaScript', cat: 'programming', summary: 'ServiceNow Scoped App scripting, Node.js APIs, and interactive browser UIs.', projects: ['ServiceNow AIOps', 'Portfolio'], related: ['servicenow-app', 'nodejs'] },
    { id: 'sql', name: 'SQL (CTE / Window / Vector)', cat: 'programming', summary: 'Star-schema analytics, pgvector similarity queries, GIN full-text ranking, and read-only NL-to-SQL.', projects: ['PredictIQ', 'EKIA'], related: ['postgresql', 'pgvector', 'powerbi'] },
    { id: 'cpp', name: 'C++', cat: 'programming', summary: 'Core algorithms, data structures, and object-oriented programming foundations.', projects: ['Academic Coursework'], related: ['python', 'java'] },

    { id: 'xgboost', name: 'XGBoost & Scikit-learn', cat: 'ai-ml', summary: 'Churn classification, walk-forward forecasting, RFM K-Means clustering, TF-IDF routing, and Isolation Forest.', projects: ['PredictIQ', 'AI Support Platform', 'ServiceNow AIOps'], related: ['shap', 'mlflow'] },
    { id: 'shap', name: 'SHAP (Explainable AI)', cat: 'ai-ml', summary: 'Global feature drivers and per-prediction local explanations via TreeExplainer and LinearExplainer.', projects: ['PredictIQ'], related: ['xgboost', 'mlflow'] },
    { id: 'nlp-cv', name: 'VADER · DistilBERT/LoRA · YOLOv8/OCR', cat: 'ai-ml', summary: 'Sentiment polarity, transformer adapter classification, and screenshot text extraction.', projects: ['AI Support Platform'], related: ['python', 'rag'] },

    { id: 'rag', name: 'Hybrid RAG (pgvector + FTS + RRF)', cat: 'generative-ai', summary: 'Dense vector similarity combined with PostgreSQL full-text search via Reciprocal Rank Fusion.', projects: ['EKIA', 'PredictIQ', 'AI Support Platform'], related: ['gemini-emb', 'groq', 'langgraph'] },
    { id: 'gemini-emb', name: 'Google Gemini Embeddings (768d)', cat: 'generative-ai', summary: 'Dense neural semantic retrieval (gemini-embedding-001) with document/query task separation.', projects: ['EKIA'], related: ['rag', 'pgvector'] },
    { id: 'groq', name: 'Groq LLM Inference & Failover', cat: 'generative-ai', summary: 'Low-latency inference (openai/gpt-oss-120b, qwen/qwen3.8-27b fallback, llama-3.3-70b) with SSE streaming.', projects: ['EKIA', 'PredictIQ', 'ServiceNow AIOps', 'AI Support Platform'], related: ['rag', 'langgraph'] },
    { id: 'guardrails', name: 'Citation Grounding & Guardrails', cat: 'generative-ai', summary: 'Strict [Source N] citation validation, prompt-injection defense, PII/secret redaction, and refusal handling.', projects: ['EKIA', 'AI Support Platform'], related: ['langgraph', 'evals'] },

    { id: 'langgraph', name: 'LangGraph StateGraph', cat: 'agentic-ai', summary: 'Compiled 6-node typed StateGraph orchestrating routing, retrieval, allowlisted tools, and guardrails.', projects: ['EKIA'], related: ['hitl', 'rag'] },
    { id: 'hitl', name: 'Human-in-the-Loop (HITL) Governance', cat: 'agentic-ai', summary: 'AgentApproval confirmation queues and confidence-threshold manager review consoles.', projects: ['EKIA', 'ServiceNow AIOps', 'AI Support Platform'], related: ['langgraph', 'servicenow-app'] },

    { id: 'powerbi', name: 'Power BI (.pbix / TMDL / DAX)', cat: 'data-analytics', summary: '5-page Desktop semantic model with 11 VertiPaq tables, 8 star relationships, and 62 DAX measures.', projects: ['PredictIQ'], related: ['sql', 'mlflow'] },
    { id: 'mlflow', name: 'MLflow & Evidently Drift Monitoring', cat: 'data-analytics', summary: 'Experiment tracking, champion promotion gates, rollback lineage, and PSI/KS/Concept drift alerts.', projects: ['PredictIQ'], related: ['xgboost', 'shap'] },

    { id: 'fastapi', name: 'FastAPI & REST / SSE APIs', cat: 'backend', summary: 'Async Python APIs with Pydantic v2, OpenAPI docs, JWT/RBAC, and streaming responses.', projects: ['PredictIQ', 'EKIA', 'AI Support Platform', 'ServiceNow AIOps'], related: ['python', 'postgresql'] },
    { id: 'spring-boot', name: 'Spring Boot 3.x Microservices', cat: 'backend', summary: 'Decoupled domain services with RestTemplate fault isolation and database-enforced idempotency.', projects: ['P2P & Payroll'], related: ['java', 'docker'] },
    { id: 'nodejs', name: 'Node.js & Express.js', cat: 'backend', summary: 'JWT-authenticated REST microservices developed during CSEDGE internship.', projects: ['CSEDGE Internship'], related: ['javascript', 'typescript'] },

    { id: 'react', name: 'React 18 / 19 & Route Splitting', cat: 'frontend', summary: 'Interactive analytics dashboards with TanStack Query, Recharts/Plotly, and React.lazy code splitting.', projects: ['PredictIQ', 'P2P & Payroll'], related: ['typescript', 'nextjs'] },
    { id: 'nextjs', name: 'Next.js 16.5 & Tailwind CSS', cat: 'frontend', summary: 'App Router enterprise AI workspace deployed on Vercel Hobby with Tailwind v4 styling.', projects: ['EKIA', 'P2P & Payroll'], related: ['react', 'typescript'] },

    { id: 'postgresql', name: 'PostgreSQL 16 (Neon & RDS)', cat: 'databases', summary: 'Star-schema warehousing, Alembic migrations, GIN full-text indexing, and persistent usage quotas.', projects: ['EKIA', 'PredictIQ'], related: ['pgvector', 'sql'] },
    { id: 'pgvector', name: 'pgvector (HNSW Cosine Index)', cat: 'databases', summary: 'In-database vector similarity search paired with SQL-level tenant and ACL filtering.', projects: ['EKIA', 'PredictIQ'], related: ['postgresql', 'rag'] },

    { id: 'docker', name: 'Docker, Kubernetes & Terraform', cat: 'cloud-devops', summary: 'Multi-stage containers, Compose, kind/Calico/Helm CI verification, and Terraform AWS/LocalStack IaC.', projects: ['PredictIQ', 'EKIA', 'P2P & Payroll'], related: ['ci-cd', 'spring-boot'] },
    { id: 'ci-cd', name: 'GitHub Actions · Render · Vercel', cat: 'cloud-devops', summary: 'Automated lint/security/DB/E2E pipelines deploying zero-cost cloud architectures.', projects: ['PredictIQ', 'EKIA', 'AI Support Platform', 'P2P & Payroll'], related: ['docker', 'evals'] },

    { id: 'servicenow-app', name: 'ServiceNow CAD & CSA · Scoped Apps', cat: 'enterprise', summary: 'Certified CAD/CSA building x_snc_ai_ops Script Includes, Scripted REST APIs, Business Rules, and audit tables.', projects: ['ServiceNow AIOps'], related: ['javascript', 'hitl'] },

    { id: 'evals', name: 'Pytest · Playwright · Empirical RAG Evals', cat: 'testing', summary: 'Unit, API, and live Playwright browser suites plus strictly separated mock vs live LLM benchmarks.', projects: ['EKIA', 'PredictIQ', 'AI Support Platform', 'ServiceNow AIOps', 'P2P & Payroll'], related: ['guardrails', 'ci-cd'] },
  ];

  global.PORTFOLIO_DATA = {
    PROFILE: PROFILE,
    PROJECTS: PROJECTS,
    ARCHITECTURES: ARCHITECTURES,
    SKILL_CATEGORIES: SKILL_CATEGORIES,
    SKILLS: SKILLS,
  };
})(window);
