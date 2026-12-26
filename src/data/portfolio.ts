export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  points: readonly string[];
  tags: readonly string[];
}

export interface CertificationItem {
  id: string;
  kind: 'professional' | 'internship';
  title: string;
  issuer: string;
  badge: string;
  short: string;
  detail: string;
  image: string;
  pdfUrl?: string;
  verifyUrl?: string;
  examCode?: string;
  category?: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  certificationNumber?: string;
  status?: string;
}

export interface ExpertiseCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  spotlight: string;
  proof: string;
  projects: readonly string[];
  skills: readonly string[];
  color: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  tag: string;
  pdfUrl?: string;
  verifyUrl?: string;
}

export interface CaseStudyDetail {
  architectureSummary: string;
  engineeringDecisions: readonly string[];
  technicalChallenges: readonly string[];
  securityImplementation: string;
  testingStrategy: string;
  deploymentArchitecture: string;
  evalScope: string;
}

export interface ExhibitionSpec {
  accent: string;
  disciplineLabel: string;
}

export interface PortfolioProject {
  id: string;
  order: string;
  tier: 'flagship' | 'secondary';
  badge: 'Personal Project · Flagship' | 'Personal Project';
  name: string;
  shortName: string;
  subtitle: string;
  summary: string;
  problem: string;
  solution: string;
  features: readonly string[];
  githubUrl: string;
  liveDemoUrl: string;
  liveDemoNote: string;
  apiDocsUrl?: string;
  tags: readonly string[];
  metrics: readonly ProjectMetric[];
  screenshots: readonly ProjectScreenshot[];
  caseStudy: CaseStudyDetail;
  architectureKey: string;
  exhibition: ExhibitionSpec;
}

export type ArchNodeKind = 'service' | 'database' | 'ai' | 'infra';

export interface ArchitectureNode {
  id: string;
  label: string;
  sub: string;
  layer: string;
  kind: ArchNodeKind;
  desc: string;
  tech: readonly string[];
  pos3d: readonly [number, number, number];
  pos2d: readonly [number, number];
  color: string;
}

export interface ArchitectureGraph {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  flow: string;
  nodes: readonly ArchitectureNode[];
  edges: readonly (readonly [string, string])[];
}

export interface EvidenceCard {
  id: string;
  category: string;
  headline: string;
  detail: string;
  source: string;
  sampleScope: string;
  proofImg?: string;
  proofLabel?: string;
  tags: readonly string[];
}

export interface TargetRoleItem {
  role: string;
  proof: string;
  anchor: string;
}

export const CHAPTERS = [
  { id: 'home', code: '01', label: 'Home' },
  { id: 'projects', code: '02', label: 'Projects' },
  { id: 'skills', code: '03', label: 'Technical Skills' },
  { id: 'architecture', code: '04', label: 'System Architecture' },
  { id: 'internships', code: '05', label: 'Internships' },
  { id: 'education', code: '06', label: 'Education' },
  { id: 'certifications', code: '07', label: 'Certifications' },
  { id: 'contact', code: '08', label: 'Contact' },
] as const;

export const PORTFOLIO_PROFILE = {
  name: 'Batchu Kamal Praneeth',
  shortName: 'BKP',
  title: 'AI/ML & Software Engineer',
  heroStatement: 'Building intelligent systems and scalable software solutions.',
  educationLine:
    '2026 B.Tech Computer Science and Engineering (Artificial Intelligence & Machine Learning) Graduate',
  availability: 'OPEN TO FULL-TIME OPPORTUNITIES',
  relocation: 'Open to Relocate',
  headline:
    'AI/ML · Generative AI & Agentic AI · Software Engineering · Data Analytics · Cloud & MLOps · Enterprise Automation',
  intro:
    'Architecting predictive machine learning engines, hybrid RAG & LangGraph agentic workflows, cloud-native backend APIs, dimensional BI analytics, and enterprise automation systems.',
  location: 'Eluru, Andhra Pradesh, India',
  email: 'kamalpraneethbatchu@gmail.com',
  phone: '+91 6301179267',
  github: 'https://github.com/kamalpraneeth',
  linkedin: 'https://linkedin.com/in/kamal-praneeth-batchu-352b68258',
  siteUrl: 'https://kamal-portfolio-one-beta.vercel.app',
  resumeUrl: '/assets/Batchu_Kamal_Praneeth_Resume.pdf?v=20261226',
  resumeFile: 'Batchu_Kamal_Praneeth_Resume.pdf',
  highlights: [
    'Artificial Intelligence & Machine Learning',
    'Generative AI & Agentic AI',
    'Full-Stack Software Engineering',
    'Cloud Infrastructure & MLOps',
    'Data Analytics & Power BI',
    'ServiceNow & Enterprise Automation',
  ],
  education: [
    {
      id: 'btech',
      level: 'Undergraduate Degree',
      degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
      institution: 'Ramachandra College of Engineering (JNTUK)',
      period: '2022 – April 2026',
      grade: 'CGPA: 8.1 / 10',
      detail:
        'Completed April 2026 · Specializing in Machine Learning, Generative AI, Cloud Computing, Data Engineering, and Distributed Software Architecture.',
    },
    {
      id: 'intermediate',
      level: 'Higher Secondary (MPC)',
      degree: 'Intermediate — Mathematics, Physics, Chemistry (MPC)',
      institution: 'Narayana Junior College',
      period: '2020 – 2022',
      grade: '88.3%',
      detail: 'Quantitative foundation in linear algebra, calculus, probability, and computational physics.',
    },
    {
      id: 'ssc',
      level: 'Secondary School Certificate (Class X)',
      degree: 'SSC — Secondary School Education',
      institution: 'Narayana School',
      period: '2019 – 2020',
      grade: '597 / 600 (99.5%)',
      detail: 'Top academic distinction across mathematics, sciences, and computer fundamentals.',
    },
  ],
  experiences: [
    {
      id: 'excelr',
      role: 'AI/ML Intern — ExcelR (APSCHE)',
      org: 'Virtual Internship',
      location: 'APSCHE',
      period: 'June 2024 – August 2024',
      points: [
        'Applied Python to data preprocessing, machine learning model training, cross-validation and performance evaluation during internship training.',
      ],
      tags: ['Python', 'Data Preprocessing', 'Machine Learning', 'Cross-Validation', 'Model Evaluation'],
    },
    {
      id: 'csedge',
      role: 'Web Development Intern — CSEDGE',
      org: 'Virtual Internship',
      location: 'AICTE / MSME',
      period: 'May 2024 – June 2024',
      points: [
        'Developed web application components and practiced REST API development during internship training.',
      ],
      tags: ['Web Development', 'REST APIs', 'Frontend & Backend Components'],
    },
  ] satisfies readonly ExperienceItem[],
  certifications: [
    {
      id: 'ms-sql-ai',
      kind: 'professional',
      title: 'Microsoft Certified: SQL AI Developer Associate',
      issuer: 'Microsoft',
      badge: 'ASSOCIATE CERTIFICATION',
      short: 'Microsoft SQL AI Developer (DP-800)',
      examCode: 'DP-800',
      category: 'Associate Certification',
      issueDate: 'December 20, 2026',
      expirationDate: 'December 20, 2027',
      credentialId: 'C6FF646C76AB104D',
      certificationNumber: '6403B2-9ED2CC',
      status: 'Active',
      detail: 'Exam DP-800 · Issued Dec 20, 2026 · Expires Dec 20, 2027 · ID: C6FF646C76AB104D',
      image: '/assets/certificates/microsoft-sql-ai-developer-associate.webp',
    },
    {
      id: 'oracle-agentic-ai',
      kind: 'professional',
      title: 'Agentic AI Certified Foundations Associate',
      issuer: 'Oracle University',
      badge: 'FOUNDATIONS ASSOCIATE',
      short: 'Oracle Agentic AI (1Z0-1157-26)',
      examCode: '1Z0-1157-26',
      category: 'Foundations Associate Certification',
      issueDate: 'December 11, 2026',
      expirationDate: 'December 11, 2028',
      certificationNumber: '334115503AAI26OFA',
      status: 'Active',
      detail: 'Exam 1Z0-1157-26 · Issued Dec 11, 2026 · Expires Dec 11, 2028 · Cert No. 334115503AAI26OFA',
      image: '/assets/certificates/oracle-agentic-ai-foundations-associate.webp',
      pdfUrl: '/assets/certificates/oracle-agentic-ai-foundations-associate.pdf',
      verifyUrl:
        'https://catalog-education.oracle.com/ords/certview/sharebadge?id=78f6374ad511644ac9f92535c8812c2f7e1c4153668182a29e6c98eb84b7ffee',
    },
    {
      id: 'sn-cad',
      kind: 'professional',
      title: 'ServiceNow Certified Application Developer (CAD)',
      issuer: 'ServiceNow',
      badge: 'CERTIFIED APPLICATION DEVELOPER',
      short: 'ServiceNow CAD',
      issueDate: 'July 24, 2025',
      certificationNumber: '27335755',
      detail: 'Issued July 24, 2025 · Cert No. 27335755',
      image: '/assets/certificates/servicenow-cad.jpg',
    },
    {
      id: 'sn-csa',
      kind: 'professional',
      title: 'ServiceNow Certified System Administrator (CSA)',
      issuer: 'ServiceNow',
      badge: 'CERTIFIED SYSTEM ADMINISTRATOR',
      short: 'ServiceNow CSA',
      issueDate: 'June 28, 2025',
      certificationNumber: '27253374',
      detail: 'Issued June 28, 2025 · Cert No. 27253374',
      image: '/assets/certificates/servicenow-csa.jpg',
    },
    {
      id: 'nptel-ml',
      kind: 'professional',
      title: 'Introduction to Machine Learning',
      issuer: 'NPTEL · IIT Kharagpur',
      badge: 'NPTEL CERTIFICATE',
      short: 'NPTEL ML (IIT KGP)',
      issueDate: 'Jul–Sep 2025',
      certificationNumber: 'NPTEL25CS149S634900102',
      detail: 'Jul–Sep 2025 (8-week course) · Roll No. NPTEL25CS149S634900102',
      image: '/assets/certificates/nptel-intro-to-ml.jpg',
    },
    {
      id: 'excelr-cert',
      kind: 'internship',
      title: 'AI/ML Virtual Internship Completion',
      issuer: 'EXCELR (APSCHE)',
      badge: 'INTERNSHIP CREDENTIAL',
      short: 'EXCELR AI/ML Intern',
      detail: '6 Weeks · Cert No. EXCELR-91257 (Issued Aug 6, 2024)',
      image: '/assets/certificates/excelr-aiml-internship.jpg',
    },
    {
      id: 'csedge-cert',
      kind: 'internship',
      title: 'Web Development Internship Completion',
      issuer: 'CSEDGE (AICTE / MSME)',
      badge: 'INTERNSHIP CREDENTIAL',
      short: 'CSEDGE Web Dev Intern',
      detail: '1 Month · CID: CSEDGE-WD-2405353 (May–Jun 2024)',
      image: '/assets/certificates/csedge-webdev-internship.jpg',
    },
  ] satisfies readonly CertificationItem[],
} as const;

export const EXPERTISE_CATEGORIES: readonly ExpertiseCategory[] = [
  {
    id: 'ai-ml',
    code: '01',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & ML',
    summary:
      'Supervised classification, walk-forward time-series forecasting, clustering, anomaly detection, and SHAP explainability.',
    spotlight: 'XGBoost · Scikit-learn · SHAP · Isolation Forest · K-Means · DistilBERT + LoRA',
    proof:
      'PredictIQ churn prediction (0.8391 XGBoost test ROC-AUC on IBM Telco 7,043 rows), 5-model sales forecasting, WDBC anomaly benchmark (0.9318 ROC-AUC), and TF-IDF + VADER + YOLOv8 triage in AI Support.',
    projects: ['PredictIQ', 'AI Customer Support Platform', 'ServiceNow AIOps'],
    skills: ['Python', 'XGBoost', 'Scikit-learn', 'SHAP', 'Isolation Forest', 'K-Means', 'VADER', 'DistilBERT + LoRA'],
    color: '#a7c7e7',
  },
  {
    id: 'genai-agentic',
    code: '02',
    title: 'Generative AI & Agentic AI',
    shortTitle: 'GenAI & Agents',
    summary:
      'Permission-aware hybrid RAG pipelines, LangGraph multi-node workflows, HITL approvals, and strict citation/injection guardrails.',
    spotlight: 'LangGraph · Hybrid RAG · Gemini Embeddings (768d) · Groq LLM · HITL · NL-to-SQL',
    proof:
      'EKIA 6-node LangGraph StateGraph with Gemini 768d embeddings, pgvector HNSW + GIN RRF fusion (15/15 unseen pass, 100% citation validity), 429 failover, and PredictIQ read-only NL-to-SQL assistant (0.9778 eval score).',
    projects: ['EKIA', 'PredictIQ', 'AI Customer Support Platform', 'ServiceNow AIOps'],
    skills: ['LangGraph', 'LangChain', 'Hybrid RAG + RRF', 'Gemini Embeddings', 'Groq LLM', 'HITL Governance', 'NL-to-SQL'],
    color: '#60a5fa',
  },
  {
    id: 'software-eng',
    code: '03',
    title: 'Software Engineering',
    shortTitle: 'Software Eng',
    summary:
      'Async Python FastAPI services, Java 17 Spring Boot microservices, React 18/19 & Next.js 16.5 frontends, RBAC security, and fault isolation.',
    spotlight: 'Python 3.12 · FastAPI · Next.js 16.5 · React 19 · TypeScript · Java 17 · Spring Boot 3.x',
    proof:
      'Engineered 90 OpenAPI operations with Argon2id/PyJWT RBAC in PredictIQ, 4-tier SQL ACLs in EKIA, 422/503 failure isolation + unique constraint idempotency in P2P & Payroll, and React.lazy bundle splitting (791 kB -> 394 kB).',
    projects: ['PredictIQ', 'EKIA', 'P2P & Payroll Platform', 'ServiceNow AIOps', 'AI Customer Support Platform'],
    skills: ['FastAPI', 'TypeScript', 'Next.js 16.5', 'React 18/19', 'Java 17', 'Spring Boot 3.x', 'PyJWT / Argon2id'],
    color: '#34d399',
  },
  {
    id: 'data-analytics',
    code: '04',
    title: 'Data Science & Analytics',
    shortTitle: 'Data & BI',
    summary:
      'Executive BI modeling, DAX KPI libraries, SQL analytical queries, hypothesis testing, and interactive Recharts/Plotly telemetry.',
    spotlight: 'Power BI (.pbix / .pbip) · 62 DAX Measures · SQL · Hypothesis Testing · Plotly / Recharts',
    proof:
      'Compiled a Power BI Desktop semantic model in PredictIQ (11 VertiPaq tables, 8 star relationships, 62 DAX measures across 5 report pages + drill-through) alongside cohort and statistical analysis.',
    projects: ['PredictIQ'],
    skills: ['Power BI', 'DAX', 'TMDL / .pbip', 'SQL Analytics', 'Pandas / NumPy', 'Statistical Testing', 'Plotly / Recharts'],
    color: '#93c5fd',
  },
  {
    id: 'cloud-devops',
    code: '05',
    title: 'Cloud & DevOps',
    shortTitle: 'Cloud & DevOps',
    summary:
      'Terraform IaC cloud provisioning, Docker containerization, Kubernetes kind/Helm validation, CI/CD gates, and managed cloud operations.',
    spotlight: 'AWS (Terraform 39 Resources) · Docker · Kubernetes (kind/Helm) · GitHub Actions · LocalStack 3.8',
    proof:
      'Provisioned & ephemerally verified 39 Terraform 1.11.2 AWS resources across 10 services in PredictIQ (11/11 checks, cleanly destroyed with 0 orphans) + LocalStack 3.8 CI + cloud Render/Vercel/Neon production hosting.',
    projects: ['PredictIQ', 'EKIA', 'P2P & Payroll Platform'],
    skills: ['Terraform 1.11.2', 'AWS (VPC/EC2/RDS/S3/ECR/Lambda)', 'LocalStack 3.8', 'Docker', 'Kubernetes & Helm', 'GitHub Actions'],
    color: '#cbd5e1',
  },
  {
    id: 'mlops-data-eng',
    code: '06',
    title: 'MLOps & Data Engineering',
    shortTitle: 'MLOps & ETL',
    summary:
      'Idempotent ETL ingestion, Pandera schema validation, Kimball star-schema modeling, MLflow model registries, drift tracking, and Prometheus/Grafana.',
    spotlight: 'MLflow · Evidently AI · PostgreSQL 16 + pgvector · Kimball Star Schema · Pandera · Prometheus',
    proof:
      'Built SHA-256 deduplicated multi-tenant ingestion with Pandera quality checks and 11-table Kimball star ETL in PredictIQ, MLflow lineage on Neon PG16, Evidently/PSI drift detection, and HNSW+GIN indexing in EKIA.',
    projects: ['PredictIQ', 'EKIA'],
    skills: ['MLflow', 'Evidently AI', 'PostgreSQL 16 + pgvector', 'Kimball Star Schema', 'Pandera', 'Alembic', 'Prometheus & Grafana'],
    color: '#60a5fa',
  },
  {
    id: 'servicenow-automation',
    code: '07',
    title: 'ServiceNow & Enterprise Automation',
    shortTitle: 'ServiceNow ITSM',
    summary:
      'Certified ServiceNow Administration & Application Development uniting scoped platform APIs with governed AI confidence routing and audit trails.',
    spotlight: 'ServiceNow (CAD & CSA) · Scoped App (x_snc_ai_ops) · Scripted REST · Business Rules · HITL',
    proof:
      'Built x_snc_ai_ops (IntakeAPI.js, AIOpsIncidentEngine.js, AIOpsAutoEscalation.js, u_ai_audit_trail) keeping ServiceNow as system of record under 3-tier AI confidence routing (>=90% auto, 70–89% review, <70% manual).',
    projects: ['ServiceNow AIOps'],
    skills: ['ServiceNow CAD', 'ServiceNow CSA', 'Scoped Apps', 'Scripted REST APIs', 'Business Rules', '3-Tier Routing', 'Audit Trails'],
    color: '#2dd4bf',
  },
  {
    id: 'testing-fundamentals',
    code: '08',
    title: 'Testing & Engineering Fundamentals',
    shortTitle: 'QA & Testing',
    summary:
      'Multi-layer automated test verification across Pytest, JUnit 5, Vitest, Playwright E2E, static security scanning, and performance engineering.',
    spotlight: 'Pytest · JUnit 5 · Vitest · Playwright E2E · Ruff / ESLint / TypeScript · Bandit / Trivy',
    proof:
      '389 verified unit, integration, and API tests across 5 repositories (192 AI Support + 83 EKIA [88% cov] + 52/5 PredictIQ + 48 P2P Java + 9 ServiceNow), 9/9 live EKIA E2E journeys, and clean security audits.',
    projects: ['PredictIQ', 'EKIA', 'AI Customer Support Platform', 'P2P & Payroll Platform', 'ServiceNow AIOps'],
    skills: ['Pytest', 'JUnit 5', 'Vitest', 'Playwright E2E', 'TypeScript Strict', 'Bandit / Trivy', 'CI Quality Gates'],
    color: '#cbd5e1',
  },
] as const;

export const PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'predictiq',
    order: '01 / FLAGSHIP PLATFORM',
    tier: 'flagship',
    badge: 'Personal Project · Flagship',
    name: 'PredictIQ — Enterprise Predictive Analytics & Cloud Intelligence Platform',
    shortName: 'PredictIQ',
    subtitle:
      'Predictive ML + SHAP · Power BI (.pbix / .pbip) · Kimball Star ETL · pgvector RAG · MLflow · AWS Terraform & Kubernetes',
    summary:
      'End-to-end multi-tenant predictive analytics, data engineering, business intelligence, MLOps, and cloud intelligence platform enabling organizations to ingest custom datasets, run calibrated ML models with SHAP explainability, explore Power BI executive reporting, and query grounded analytics via RAG & NL-to-SQL.',
    problem:
      'Analytics prototypes frequently break between raw data uploads, model training, BI visualization, and cloud operations—lacking schema contracts, model explainability, drift tracking, or reproducible deployment.',
    solution:
      'Unified SHA-256 deduplicated Pandera ETL, an 11-table Kimball star warehouse, 4 calibrated ML/SHAP pipelines, compiled Power BI (.pbix/.pbip, 62 DAX measures), MLflow lineage + Evidently drift monitoring, pgvector NL-to-SQL, Terraform AWS IaC (1.11.2), and kind/Helm Kubernetes CI inside one modular system.',
    features: [
      'Multi-tenant user-owned dataset workspaces isolated cleanly from [SYNTHETIC DEMO] and public benchmark suites (IBM Telco, UCI Retail, WDBC).',
      'Four ML pipelines with SHAP TreeExplainer/LinearExplainer: Churn Classification (XGBoost 0.8391 test ROC-AUC), 5-Model TimeSeriesSplit Sales Forecasting, RFM K-Means Segmentation, and Isolation Forest Anomaly Detection (0.9318 WDBC ROC-AUC).',
      'Compiled Power BI Desktop (.pbix + .pbip TMDL) semantic model featuring 11 VertiPaq tables, 8 star relationships, 62 DAX measures, and 5 report pages.',
      'Terraform 1.11.2 AWS stack (39 resources across 10 AWS services) ephemerally provisioned and destroyed cleanly to 0 orphans, paired with LocalStack 3.8 & kind/Calico/Helm CI and managed Render + Neon live hosting.',
    ],
    githubUrl: 'https://github.com/kamalpraneeth/predictiq-cloud-analytics-mlops',
    liveDemoUrl: 'https://predictiq-cloud-analytics.onrender.com',
    liveDemoNote:
      'Cloud-hosted live demo on Render + Neon PG16 (~30–50s initial container wake on cold start). Verified /api/v1/health & /api/v1/auth/demo active.',
    apiDocsUrl: 'https://predictiq-cloud-analytics.onrender.com/docs',
    tags: [
      'Python 3.12',
      'FastAPI (90 Ops)',
      'React 18 + TS',
      'XGBoost + SHAP',
      'Power BI (62 DAX)',
      'PostgreSQL 16 + pgvector',
      'Kimball Star ETL',
      'MLflow + Evidently',
      'Terraform AWS (39 Res)',
      'Docker + kind K8s',
      'GitHub Actions (8/8 CI)',
    ],
    metrics: [
      { value: '0.8391 AUC', label: 'Telco Churn ROC-AUC', context: 'XGBoost on public IBM Telco (7,043 rows); RF achieved 0.8405' },
      { value: '0.9318 AUC', label: 'WDBC Anomaly Benchmark', context: 'Isolation Forest on independent sklearn WDBC (397 rows)' },
      { value: '62 DAX', label: 'Power BI Semantic Model', context: '11 tables, 8 relationships, 5 pages (.pbix + .pbip)' },
      { value: '52 + 5', label: 'Backend & Frontend Tests', context: '52 Pytest suite functions + 5 Vitest specs + 8 CI workflow jobs' },
    ],
    screenshots: [
      {
        src: '/assets/projects/predictiq/01-executive-overview.webp',
        title: 'Executive Intelligence Dashboard',
        caption: 'Revenue telemetry, forecast overlays, churn risk KPIs, and dataset provenance banner.',
        tag: 'Executive UI',
      },
      {
        src: '/assets/projects/predictiq/02-churn-prediction.webp',
        title: 'Churn Prediction & SHAP Attribution',
        caption: 'Validation-selected classification models with ROC/PR metrics and per-customer SHAP drivers.',
        tag: 'AI / ML + SHAP',
      },
      {
        src: '/assets/projects/predictiq/06-powerbi-executive.webp',
        title: 'Power BI Desktop — Executive Overview',
        caption: 'Compiled Power BI .pbix / .pbip semantic model connected to the 11-table star schema (62 DAX measures).',
        tag: 'Power BI',
      },
      {
        src: '/assets/projects/predictiq/07-powerbi-predictive.webp',
        title: 'Power BI Desktop — Predictive Intelligence',
        caption: 'Surfaces 30-day revenue forecasts, high-risk churn segments, anomalies, and champion model metadata.',
        tag: 'Power BI Forecast',
      },
      {
        src: '/assets/projects/predictiq/04-model-registry.webp',
        title: 'MLflow Model Registry & Champion Gates',
        caption: 'Persistent MLflow tracking backend with versioned champion promotion and 1-click rollback.',
        tag: 'MLOps',
      },
      {
        src: '/assets/projects/predictiq/05-ai-assistant.webp',
        title: 'pgvector RAG & Read-Only NL-to-SQL Assistant',
        caption: 'Grounded analytics copilot combining 384d semantic search, read-only SQL, and Groq synthesis.',
        tag: 'GenAI + RAG',
      },
      {
        src: '/assets/projects/predictiq/08-ci-k8s-terraform.webp',
        title: 'GitHub Actions — LocalStack AWS, kind K8s & Observability',
        caption: 'Automated CI verification of LocalStack Terraform, kind/Calico/Helm HPA rollback, and Prometheus/Grafana.',
        tag: 'Cloud & K8s CI',
      },
      {
        src: '/assets/projects/predictiq/09-ci-pipeline-green.webp',
        title: 'CI/CD Quality, Container Build & Security Gates',
        caption: 'Linting, testing, Docker builds, and Trivy/SBOM/Bandit pipelines passing on push.',
        tag: 'CI/CD',
      },
    ],
    caseStudy: {
      architectureSummary:
        'React 18 TypeScript SPA communicates over JWT-authenticated REST APIs with FastAPI (90 OpenAPI operations), backed by Alembic-managed PostgreSQL 16 + pgvector Kimball star tables, MLflow lineage tracking, SHAP explainers, compiled Power BI TMDL models, and Infrastructure-as-Code across Terraform AWS and kind Kubernetes.',
      engineeringDecisions: [
        'Explicitly separated [SYNTHETIC DEMO] workspaces from isolated public benchmarks (IBM Telco, UCI Online Retail, WDBC) to avoid inflated demo accuracy claims.',
        'Included SHA-256 content fingerprinting and Pandera contract checks before warehouse loading to make ETL uploads idempotent and auditable.',
        'Separated temporary AWS Terraform validation (39 resources validated across 11 checks and torn down cleanly with 0 orphans) from public Render + Neon hosting.',
      ],
      technicalChallenges: [
        'Preventing forecast leakage across time-series horizons: solved via TimeSeriesSplit cross-validation and transparent reporting where SeasonalNaive outperformed complex models on UCI Retail test splits.',
        'Fitting FastAPI + MLflow + scikit-learn + XGBoost cleanly within 512 MB Render memory constraints via lean dependency scoping and lazy model loading.',
      ],
      securityImplementation:
        'PyJWT authentication, Argon2id password hashing, tenant-scoped database filters, read-only SQL validation guards on NL-to-SQL queries, Bandit SAST, Trivy IaC/image scanning, and Gitleaks secret checks in CI.',
      testingStrategy:
        '52 backend Pytest functions across ML, MLOps, RAG, ETL/SQL, Power BI artifacts, and enterprise security; 5 frontend Vitest unit tests; LocalStack 3.8 + kind/Calico/Helm verification workflows in GitHub Actions.',
      deploymentArchitecture:
        'Public live app hosted on Render + Neon PostgreSQL 16. AWS infrastructure (VPC, EC2 t3.micro, RDS PG16, ECR, S3, Lambda, CloudWatch, Budgets) defined in Terraform 1.11.2, verified ephemerally, and destroyed completely.',
      evalScope:
        'IBM Telco (7,043 rows): XGBoost 0.8391 test ROC-AUC, RandomForest 0.8405; WDBC (397 rows): Isolation Forest 0.9318 ROC-AUC; Live Groq NL-to-SQL check passed across 5 business domains (0.9778 grounded score). All public benchmarks kept strictly separate from synthetic demo data.',
    },
    architectureKey: 'predictiq-platform',
    exhibition: {
      accent: '#dceafe',
      disciplineLabel: 'Predictive ML · Cloud & BI',
    },
  },
  {
    id: 'ekia',
    order: '02 / FLAGSHIP PLATFORM',
    tier: 'flagship',
    badge: 'Personal Project · Flagship',
    name: 'EKIA — Enterprise Knowledge Intelligence Assistant',
    shortName: 'EKIA',
    subtitle: 'Hybrid RAG (pgvector HNSW + GIN RRF) · 6-Node LangGraph + HITL · Gemini 768d · Groq LLM · 4-Tier ACLs',
    summary:
      'Permission-aware enterprise Generative AI and Agentic RAG assistant engineered to eliminate cross-clearance document leakage and ungrounded LLM hallucinations across multi-role policy repositories.',
    problem:
      'Naive RAG assistants frequently return restricted confidential chunks to unauthorized users and hallucinate policy details without clickable, verifiable source citations.',
    solution:
      'Enforced SQL-level 4-tier document ACLs (public, internal, confidential, restricted) prior to hybrid pgvector HNSW + PostgreSQL GIN Reciprocal Rank Fusion using 768d Google Gemini neural embeddings, orchestrated via a 6-node LangGraph StateGraph with Human-in-the-Loop gating and [Source N] verification.',
    features: [
      'Pre-fusion SQL document-level ACL enforcement ensuring unauthorized chunks never enter the LLM context window.',
      'Dense neural embeddings (gemini-embedding-001, 768d RETRIEVAL_QUERY/DOCUMENT separation) combined with PostgreSQL GIN full-text search via RRF, lifting paraphrase top-1 similarity by +384% (0.1454 -> 0.7033).',
      'Typed 6-node LangGraph StateGraph with prompt-injection screening, HITL AgentApproval workflows, and Groq openai/gpt-oss-120b synthesis + automatic HTTP 429 failover to qwen/qwen3.8-27b.',
      '100% pass rate (15/15) on independent v3_unseen evaluation, 100% retrieval hit rate, 100% citation validity, 83/83 backend Pytest (88% coverage), 9/9 live E2E journeys, and 3/3 CI jobs.',
    ],
    githubUrl: 'https://github.com/kamalpraneeth/enterprise-knowledge-intelligence-assistant',
    liveDemoUrl: 'https://enterprise-knowledge-intelligence-a.vercel.app',
    liveDemoNote:
      'Instant no-sign-up Demo Session hosted on Vercel + Render + Neon PG16 (~30–50s container wake on cold start). Zero AWS / zero Terraform.',
    apiDocsUrl: 'https://ekia-backend.onrender.com/docs',
    tags: [
      'Python 3.12',
      'FastAPI',
      'Next.js 16.5',
      'TypeScript',
      'LangGraph + HITL',
      'Hybrid RAG + RRF',
      'Gemini Embeddings (768d)',
      'Groq (gpt-oss-120b)',
      'PostgreSQL 16 + pgvector',
      '4-Tier Document ACLs',
      'Docker + GitHub Actions',
      'Vercel + Render + Neon',
    ],
    metrics: [
      { value: '100% (15/15)', label: 'Unseen Benchmark Pass Rate', context: 'v3_unseen suite (11 QA + 4 adversarial/ACL refusals across 5 policies)' },
      { value: '100% / 100%', label: 'Hit Rate & Citation Validity', context: 'MRR 1.0000 and 11/11 clickable citations verified (81.8% lexical recall)' },
      { value: '83 / 88%', label: 'Pytest Suite & Coverage', context: '83/83 backend tests at 88% coverage + 5/5 frontend Vitest tests' },
      { value: '9/9 & 3/3', label: 'Live E2E & CI Pipelines', context: '9 live Playwright user journeys + 3 GitHub Actions CI jobs green' },
    ],
    screenshots: [
      {
        src: '/assets/projects/ekia/01-overview.webp',
        title: 'Knowledge Intelligence Overview',
        caption: 'Live production workspace connected to Groq openai/gpt-oss-120b, Gemini 768d embeddings, and Neon PG16.',
        tag: 'Overview',
      },
      {
        src: '/assets/projects/ekia/02-chat-citations.webp',
        title: 'Grounded Chat, Citations & LangGraph Trace',
        caption: 'Source-grounded reply with expandable [Source 1] excerpt and per-node execution latency breakdown.',
        tag: 'RAG + Trace',
      },
      {
        src: '/assets/projects/ekia/03-hybrid-retrieval.webp',
        title: 'Permission-Aware Hybrid RRF Retrieval Lab',
        caption: 'Interactive workbench combining pgvector HNSW cosine distance and PostgreSQL GIN FTS with ACL enforcement.',
        tag: 'Hybrid RAG',
      },
      {
        src: '/assets/projects/ekia/04-langgraph-trace.webp',
        title: '6-Node LangGraph StateGraph Workflows',
        caption: 'Multi-step agent orchestration running policy comparison with round-robin diversity and guardrails.',
        tag: 'Agentic AI',
      },
      {
        src: '/assets/projects/ekia/05-knowledge-chunks.webp',
        title: 'Knowledge Base & Chunk Inspector',
        caption: 'PostgreSQL chunk metadata displaying token lengths and 768d Gemini embedding verification.',
        tag: 'Ingestion',
      },
      {
        src: '/assets/projects/ekia/06-settings-quotas.webp',
        title: 'RBAC Clearance & Daily Quota Guardrails',
        caption: 'Demo clearance enforcement (PUBLIC) and persistent UTC daily token/request budgets in Neon Postgres.',
        tag: 'Security',
      },
    ],
    caseStudy: {
      architectureSummary:
        'Next.js 16.5 SSE client on Vercel communicates with a FastAPI + LangGraph 6-node StateGraph backend on Render, executing PyJWT clearance checks, SQL-filtered pgvector HNSW + PostgreSQL GIN RRF hybrid retrieval on Neon PostgreSQL 16, Google Gemini 768d embeddings, and Groq inference.',
      engineeringDecisions: [
        'Moved ACL filtering inside SQL queries BEFORE Reciprocal Rank Fusion rather than post-filtering LLM outputs, guaranteeing restricted docs never influence retrieval rankings or context.',
        'Replaced legacy TF-IDF fallback with dedicated task-typed Google Gemini embeddings (RETRIEVAL_QUERY vs RETRIEVAL_DOCUMENT) cached in memory.',
        'Configured automatic HTTP 429 provider failover from openai/gpt-oss-120b to qwen/qwen3.8-27b paired with Neon-persisted daily token budgets.',
      ],
      technicalChallenges: [
        'Preventing container memory OOM (512 MB cap) while running heavy PyTorch/transformer sentence libs: solved by delegating neural embeddings to Gemini API and slimming runtime to 150.07 MB peak RSS.',
        'Keeping strict honesty on lexical groundedness (~81.8% substring recall) because semantic paraphrases are accurate even when exact surface strings differ.',
      ],
      securityImplementation:
        'PyJWT role verification, 4-tier document ACL enforcement in SQL, heuristic prompt-injection firewall in router_node, secret-leak output redaction, invalid [Source N] citation stripping, and persistent UTC rate limits.',
      testingStrategy:
        '83 Pytest tests (88% coverage) using isolated sqlite+aiosqlite mocks separate from real pgvector Postgres 16 Alembic/retrieval CI checks and 15-question independent v3_unseen live benchmark + 9 Playwright E2E journeys.',
      deploymentArchitecture:
        'Next.js frontend on Vercel, FastAPI + LangGraph API on Render, Neon PostgreSQL 16 + pgvector, Groq Cloud LLM, and Google Gemini neural embeddings. Explicitly uses zero AWS or Terraform.',
      evalScope:
        'Evaluated on v3_unseen (15 questions: 11 answerable QA + 4 adversarial/ACL refusals across 5 company policy documents): 15/15 pass, 100% retrieval hit rate, 100% citation validity, 4/4 refusal defense. Not a general-domain LLM accuracy benchmark.',
    },
    architectureKey: 'ekia-rag',
    exhibition: {
      accent: '#8ab4e8',
      disciplineLabel: 'Generative & Agentic AI',
    },
  },
  {
    id: 'servicenow',
    order: '03 / ENTERPRISE AUTOMATION',
    tier: 'secondary',
    badge: 'Personal Project',
    name: 'Enterprise AI ServiceNow Operations Platform',
    shortName: 'ServiceNow AIOps',
    subtitle: 'ServiceNow Scoped App (x_snc_ai_ops) + FastAPI AI Gateway · 3-Tier Confidence Routing · HITL Governance',
    summary:
      'Governed ITSM automation portal pairing a ServiceNow Scoped Application (x_snc_ai_ops) with a FastAPI AI gateway for confidence-banded incident routing, duplicate detection, and mandatory audit logging.',
    problem:
      'Fully autonomous ticket triage risks misrouting sensitive production incidents or losing auditability when low-confidence AI predictions trigger unreviewed ITSM mutations.',
    solution:
      'Maintained ServiceNow (x_snc_ai_ops) as the authoritative system of record while routing FastAPI + TF-IDF + Groq llama-3.3-70b predictions across three confidence tiers with duplicate detection and HITL manager approval.',
    features: [
      'ServiceNow Scoped Application (x_snc_ai_ops) featuring IntakeAPI.js Scripted REST, AIOpsIncidentEngine.js Script Include, AIOpsAutoEscalation.js Business Rule, and custom table u_ai_audit_trail.',
      '3-tier confidence routing engine: >=90% Auto-Create incident, 70–89% Manager Pending Review queue, and <70% Manual Analyst Classification.',
      'Pre-creation duplicate incident detection and Knowledge Base article recommendation.',
      '9/9 unit and FastAPI gateway Pytest tests passing via GitHub Actions.',
    ],
    githubUrl: 'https://github.com/kamalpraneeth/enterprise-ai-servicenow-platform',
    liveDemoUrl: 'https://enterprise-ai-servicenow-platform.vercel.app',
    liveDemoNote: 'Live FastAPI Gateway & AIOps Triage Console deployed on Vercel (/health & /api/v1/tickets/intake verified HTTP 200).',
    tags: [
      'ServiceNow (CAD & CSA)',
      'Scoped App (x_snc_ai_ops)',
      'FastAPI',
      'Groq llama-3.3-70b',
      'TF-IDF + Sentiment',
      'JavaScript ES5/REST',
      'Pytest (9/9)',
      'Vercel + Docker',
    ],
    metrics: [
      { value: '3-Tier', label: 'Confidence Router', context: '>=90% Auto-Approve · 70–89% HITL Review · <70% Manual' },
      { value: '9 / 9', label: 'Gateway Pytest Suite', context: 'All unit & endpoint tests passing in tests/unit/test_ai_gateway.py' },
      { value: 'x_snc_ai_ops', label: 'ServiceNow Scoped App', context: 'Scripted REST, Script Include, Business Rule & u_ai_audit_trail' },
    ],
    screenshots: [
      {
        src: '/assets/projects/servicenow/01-aiops-portal.webp',
        title: 'ServiceNow AIOps Ticket Intake & Routing Console',
        caption: 'Live Vercel portal running real-time classification, confidence band routing, duplicate checks, and PDI sync.',
        tag: 'Live Portal',
      },
    ],
    caseStudy: {
      architectureSummary:
        'Browser UI calls the Vercel-hosted FastAPI AI Gateway (/api/v1/tickets/intake & /tickets/approve), executing sentiment, TF-IDF + Groq llama-3.3-70b analysis, duplicate scanning, KB recommendation, and 3-tier confidence routing before syncing via Scripted REST API into ServiceNow Scoped App x_snc_ai_ops.',
      engineeringDecisions: [
        'Preserved ServiceNow as the strict system of record instead of storing authoritative ITSM records inside external databases.',
        'Forced human manager overrides in the 70–89% confidence band to write mandatory audit reasons into custom table u_ai_audit_trail.',
      ],
      technicalChallenges: [
        'Ensuring resilient intake when a ServiceNow Personal Developer Instance (PDI) sleeps: built fallback resilience so triage decisions and governance traces still execute cleanly.',
      ],
      securityImplementation:
        'Input text sanitization, HTTP 400 validation guards, environment-scoped PDI credentials, and explicit human audit reason enforcement before privilege escalation.',
      testingStrategy:
        '9/9 Pytest tests in tests/unit/test_ai_gateway.py validating sentiment, classification accuracy, duplicate detection, KB recommendations, confidence routing bands, and FastAPI HTTP contracts.',
      deploymentArchitecture:
        'Serverless FastAPI + static UI deployed on Vercel (@vercel/python + @vercel/static) with ServiceNow PDI integration and Dockerfile container parity.',
      evalScope: '9/9 FastAPI gateway unit & integration tests passed; live /api/v1/tickets/intake verified HTTP 200 in production.',
    },
    architectureKey: 'servicenow-aiops',
    exhibition: {
      accent: '#6ee7b7',
      disciplineLabel: 'Enterprise Automation',
    },
  },
  {
    id: 'ai-support',
    order: '04 / APPLIED AI SYSTEM',
    tier: 'secondary',
    badge: 'Personal Project',
    name: 'AI Customer Support Platform',
    shortName: 'AI Support Platform',
    subtitle: 'TF-IDF + DistilBERT/LoRA + VADER + YOLOv8 & EasyOCR + Category-Boosted RAG + Responsible AI',
    summary:
      'End-to-end multimodal customer support automation platform combining classical ML triage, optional YOLOv8/EasyOCR screenshot extraction, category-boosted TF-IDF RAG, Groq LLaMA-3.1 reply generation, and Responsible AI guardrails.',
    problem:
      'Support queues stall when agents manually triage multi-channel complaints—including screenshot attachments—while unguarded LLM replies risk prompt injection or unverified promises.',
    solution:
      'Built a staged FastAPI pipeline executing Responsible AI input validation, TF-IDF + Logistic Regression classification, VADER sentiment, optional YOLOv8 + EasyOCR image parsing, RAG-grounded Groq llama-3.1-8b-instant drafting with fallback, and heuristic quality gating.',
    features: [
      'Responsible AI layer screening heuristic prompt-injection patterns, oversized payloads, and PII flags prior to LLM calls.',
      'Optional YOLOv8 segmentation + EasyOCR extraction surfacing error codes or product defects from uploaded screenshots.',
      'Post-generation 5-check heuristic quality scorer (completeness, relevance, groundedness, safety, sign-off) with single-retry regeneration and HITL escalation.',
      '192 passed Pytest tests verified in recorded pytest_output.txt across classification, RAG, OCR, Responsible AI, and API endpoints.',
    ],
    githubUrl: 'https://github.com/kamalpraneeth/ai-support-platform',
    liveDemoUrl: 'https://ai-support-platform-2xnp.onrender.com',
    liveDemoNote: 'Live interactive ticket intake UI & REST API running on Render (/health & POST /ticket verified HTTP 200).',
    tags: [
      'Python 3.11+',
      'FastAPI',
      'Scikit-learn (TF-IDF)',
      'DistilBERT + LoRA',
      'Groq llama-3.1-8b',
      'YOLOv8 + EasyOCR',
      'Responsible AI',
      'Docker + Pytest',
    ],
    metrics: [
      { value: '192 Passed', label: 'Recorded Pytest Suite', context: '192 passed, 2 KB-conditional skipped in pytest_output.txt' },
      { value: '5-Check Eval', label: 'Response Quality Gate', context: 'Heuristic completeness, relevance, groundedness, safety & sign-off' },
      { value: 'Multimodal', label: 'Text + Vision Triage', context: 'TF-IDF/VADER text + optional YOLOv8 & EasyOCR screenshot parsing' },
    ],
    screenshots: [
      {
        src: '/assets/projects/ai-support/01-intake.webp',
        title: 'Customer Support Ticket Intake UI',
        caption: 'Dark glassmorphic FastAPI-served intake workflow for text and screenshot ticket submission.',
        tag: 'Intake UI',
      },
      {
        src: '/assets/projects/ai-support/02-analysis.webp',
        title: 'Ticket Triage, Sentiment & Drafted Reply',
        caption: 'Automated category, urgency, sentiment classification paired with RAG-grounded LLM draft generation.',
        tag: 'AI Triage',
      },
    ],
    caseStudy: {
      architectureSummary:
        'FastAPI monolithic backend orchestrates Responsible AI input validation, optional YOLOv8 + EasyOCR image analysis, TF-IDF + Logistic Regression classification, VADER urgency/sentiment scoring, category-boosted TF-IDF RAG retrieval, Groq llama-3.1-8b-instant drafting, and deterministic heuristic evaluation.',
      engineeringDecisions: [
        'Capped LLM regeneration at 1 retry and implemented deterministic template fallbacks so ticket intake never crashes when external LLM quotas throttle.',
        'Kept post-generation quality evaluation deterministic and heuristic (zero extra LLM-as-judge API latency or cost).',
      ],
      technicalChallenges: [
        'Handling customer screenshots without mandatory GPU inference: made YOLOv8 + EasyOCR modular so lightweight text triage runs seamlessly everywhere.',
      ],
      securityImplementation:
        'Heuristic regex prompt-injection detection, log truncation to 100 chars for sensitive ticket inputs, PII pattern warning flags, and zero secret logging.',
      testingStrategy:
        'Recorded suite executed 192 passing Pytest cases (2 skipped when local KB directory absent) covering classifier, DistilBERT fine-tuning hooks, evaluation, RAG, Responsible AI, and API endpoints; CI runs flake8 & pytest.',
      deploymentArchitecture:
        'Containerized via Dockerfile (PyTorch/OpenCV compatible) and hosted live on Render with SQLite persistence.',
      evalScope: '192 passed, 2 skipped in pytest_output.txt. Heuristic evaluation explicitly documented as safety guardrails rather than semantic hallucination proof.',
    },
    architectureKey: 'predictiq-ml',
    exhibition: {
      accent: '#d8dee9',
      disciplineLabel: 'Applied Multimodal AI',
    },
  },
  {
    id: 'p2p-payroll',
    order: '05 / MICROSERVICES & FINTECH',
    tier: 'secondary',
    badge: 'Personal Project',
    name: 'P2P & Payroll Microservices Platform',
    shortName: 'P2P & Payroll',
    subtitle: '3 Java 17 / Spring Boot 3.x Microservices · Fault Isolation · DB Idempotency · React 19 Ledger Console',
    summary:
      'Decoupled Procure-to-Pay and Payroll microservices architecture pairing three bounded Java 17 / Spring Boot 3.x services with a route-split React 19 + TypeScript Ledger Console.',
    problem:
      'Monolithic enterprise finance backends risk cascading service outages during inter-step validation and costly double salary runs if duplicate payroll requests arrive.',
    solution:
      'Separated Procurement (:8081), Invoice Finance (:8082), and Payroll (:8083) into independent transactional Spring Boot services using 422/503 failure isolation via mirror DTOs and a database unique constraint on (employee_id, pay_month).',
    features: [
      'Bounded Java 17 / Spring Boot 3.x services with explicit domain rules (PO <= $10k auto-approve vs > $10k pending manager sign-off; tax & deduction ledger calculations).',
      'Inter-service fault isolation mapping missing upstream POs to HTTP 422 and unreachable upstream services to HTTP 503 via decoupled mirror DTOs.',
      'Database-level unique index on (employee_id, pay_month) preventing duplicate monthly payroll disbursements.',
      '48 JUnit 5 backend tests (16 per service) and React.lazy + Suspense optimization cutting initial JS chunk from 791 kB to 394 kB.',
    ],
    githubUrl: 'https://github.com/kamalpraneeth/p2p-payroll-platform',
    liveDemoUrl: 'https://p2p-payroll-platform.vercel.app',
    liveDemoNote:
      'Live Ledger Console UI on Vercel. Procurement (/api/purchase-orders), Invoice (/api/invoices), and Employees (/api/employees) return HTTP 200 when awake (idle Render containers sleep briefly; GET /api/payroll is omitted because PayrollController maps POST /api/payroll/run & GET /api/payroll/{id}/payslips).',
    tags: [
      'Java 17',
      'Spring Boot 3.x',
      'Microservices (3)',
      'React 19 + TS',
      'Tailwind v4',
      'TanStack Query',
      'H2 / MySQL Swap-Ready',
      'JUnit 5 (48 Tests)',
      'Docker Compose',
    ],
    metrics: [
      { value: '48 Tests', label: 'Microservice JUnit Suite', context: '16 unit & integration tests per Spring Boot microservice' },
      { value: '3 Services', label: 'Bounded Domains', context: 'Procurement (:8081), Invoice Finance (:8082), Payroll (:8083)' },
      { value: '791->394 kB', label: 'Bundle Split Gain', context: 'Route-based React.lazy splitting isolated Recharts chunk (~50% reduction)' },
    ],
    screenshots: [
      {
        src: '/assets/projects/p2p-payroll/01-ledger-console.webp',
        title: 'Ledger Console — Financial Operations UI',
        caption: 'React 19 + Tailwind v4 control room unifying procurement, invoice verification, and payroll processing.',
        tag: 'Ledger Console',
      },
    ],
    caseStudy: {
      architectureSummary:
        'Route-split React 19 + TypeScript Ledger Console on Vercel communicates via REST with three bounded Java 17 / Spring Boot 3.x microservices (Procurement, Invoice Finance, Payroll) deployed via Docker/Render with isolated transactional storage.',
      engineeringDecisions: [
        'Adopted decoupled Mirror DTO classes in Invoice Finance when querying Procurement over RestTemplate to eliminate compile-time entity coupling.',
        'Isolated heavy Recharts/D3 visualizations behind React.lazy dynamic chunks so critical entry bundle dropped from 791 kB to 394 kB.',
      ],
      technicalChallenges: [
        'Preventing duplicate monthly salary payouts across concurrent UI retries: solved via composite DB unique constraint + service existence check returning HTTP 422.',
      ],
      securityImplementation:
        'CORS configuration, global structured exception handlers avoiding internal stack leakage on 422/503 responses, and strict BigDecimal/tabular-nums precision.',
      testingStrategy:
        '48 Maven unit and Spring Boot integration tests (16 per microservice) verified via GitHub Actions matrix CI alongside React frontend TypeScript/Vite build gates.',
      deploymentArchitecture:
        'Ledger Console on Vercel; three Spring Boot Docker containers on Render (sleep after inactivity) plus Swagger UI (/swagger-ui.html) and local Docker Compose orchestration.',
      evalScope: '48 backend tests defined (16 per service) + frontend Vite production build verified in GitHub Actions.',
    },
    architectureKey: 'fullstack-microservices',
    exhibition: {
      accent: '#94a3b8',
      disciplineLabel: 'Distributed Java Services',
    },
  },
];

export const ARCHITECTURES: readonly ArchitectureGraph[] = [
  {
    id: 'predictiq-platform',
    tabLabel: 'PredictIQ (Full + AWS)',
    title: 'PredictIQ — Full-Stack ML, Power BI, Kimball ETL & AWS IaC Architecture',
    subtitle: 'Distinguishes ephemeral Terraform AWS verification (39 resources, torn down cleanly) from LocalStack CI and Render+Neon live hosting.',
    flow: 'React 18 SPA → FastAPI (90 Ops) → Pandera & Kimball ETL / XGBoost + SHAP / pgvector RAG → Power BI (62 DAX) & MLflow → Terraform AWS (39 Res)',
    nodes: [
      { id: 'ui', label: 'React 18 + TS SPA', sub: 'Multi-Tenant UI', layer: 'Service · UI', kind: 'service', desc: 'Interactive dashboards, SHAP charts, dataset workspace uploads, and grounded NL-to-SQL AI copilot.', tech: ['React 18', 'TypeScript', 'Plotly / Recharts'], pos3d: [-4.5, 0.7, 0.8], pos2d: [40, 110], color: '#a7c7e7' },
      { id: 'api', label: 'FastAPI (90 Ops)', sub: 'PyJWT + Argon2id', layer: 'Service · API', kind: 'service', desc: 'Async REST backend enforcing tenant isolation, read-only SQL checks, and model/RAG endpoints.', tech: ['FastAPI', 'PyJWT', 'Pandera'], pos3d: [-2.2, 0.7, 0.2], pos2d: [220, 110], color: '#a7c7e7' },
      { id: 'etl', label: 'Kimball Star ETL', sub: '11 PG16 Tables', layer: 'Database · Warehouse', kind: 'database', desc: 'SHA-256 deduplicated multi-format uploads feeding dim_date/customer/product/region + fact_sales + pgvector.', tech: ['PostgreSQL 16', 'pgvector', 'Alembic'], pos3d: [0, 1.5, -0.8], pos2d: [420, 42], color: '#34d399' },
      { id: 'ml', label: 'ML + SHAP + RAG', sub: '4 Pipelines + Groq', layer: 'AI Model · Inference', kind: 'ai', desc: 'Churn (0.8391 Telco), 5-model Forecast, RFM, Isolation Forest (0.9318 WDBC), SHAP & NL-to-SQL.', tech: ['XGBoost', 'SHAP', 'MLflow + Evidently'], pos3d: [0, -0.5, 1.1], pos2d: [420, 178], color: '#60a5fa' },
      { id: 'pbi', label: 'Power BI (.pbix)', sub: '62 DAX · 5 Pages', layer: 'Analytics BI', kind: 'service', desc: 'Compiled 11-table VertiPaq star model surfacing executive KPIs and predictive insights.', tech: ['Power BI', 'TMDL / .pbip', '62 DAX'], pos3d: [2.4, 1.4, 0.6], pos2d: [640, 42], color: '#a7c7e7' },
      { id: 'aws', label: 'AWS IaC + K8s CI', sub: 'Terraform 39 Res', layer: 'Infrastructure · Cloud', kind: 'infra', desc: 'Verified ephemerally on AWS (VPC, EC2, RDS, S3, Lambda, ECR) & torn down; LocalStack + kind K8s CI + Render live.', tech: ['Terraform 1.11.2', 'LocalStack', 'kind + Helm'], pos3d: [2.6, -0.6, -0.7], pos2d: [640, 178], color: '#94a3b8' },
    ],
    edges: [
      ['ui', 'api'],
      ['api', 'etl'],
      ['api', 'ml'],
      ['etl', 'ml'],
      ['etl', 'pbi'],
      ['ml', 'pbi'],
      ['api', 'aws'],
      ['ml', 'aws'],
    ],
  },
  {
    id: 'ekia-rag',
    tabLabel: 'EKIA (Hybrid RAG)',
    title: 'EKIA — Permission-Aware Hybrid RAG & 6-Node LangGraph Architecture',
    subtitle: 'Cloud deployment on Vercel + Render + Neon PG16 (zero AWS / zero Terraform).',
    flow: 'Next.js 16.5 SSE → PyJWT & 4-Tier ACL → LangGraph Router + HITL → Gemini 768d Embeddings → pgvector HNSW + GIN RRF → Groq LLM → Citation Guardrail',
    nodes: [
      { id: 'query', label: 'Next.js 16.5 SSE', sub: 'Vercel Edge Client', layer: 'Service · UI', kind: 'service', desc: 'Streaming Q&A workspace, demo clearance badge, and clickable [Source N] citation drawers.', tech: ['Next.js 16.5', 'TypeScript', 'SSE'], pos3d: [-4.6, 0.2, 0.8], pos2d: [40, 110], color: '#a7c7e7' },
      { id: 'auth', label: 'PyJWT + 4-Tier ACL', sub: 'SQL Pre-Filtering', layer: 'Infrastructure · Security', kind: 'infra', desc: 'Enforces clearance (public..restricted) and Neon-backed UTC daily request/token quota limits.', tech: ['PyJWT', '4-Tier ACL', 'Quota Guard'], pos3d: [-2.6, 0.9, 0.1], pos2d: [200, 110], color: '#94a3b8' },
      { id: 'router', label: 'LangGraph Router', sub: '6-Node + HITL', layer: 'AI Model · Orchestration', kind: 'ai', desc: 'Detects prompt injection, routes retrieval vs tools, and supports Human-in-the-Loop approvals.', tech: ['LangGraph', 'HITL', 'Injection Guard'], pos3d: [-0.8, 0.1, -0.7], pos2d: [365, 110], color: '#60a5fa' },
      { id: 'emb', label: 'Gemini 768d Emb', sub: 'gemini-embedding-001', layer: 'AI Model · Embeddings', kind: 'ai', desc: 'Task-typed dense query/document embeddings lifting paraphrase similarity by +384%.', tech: ['Gemini 768d', 'LRU Cache'], pos3d: [1.0, 1.4, 0.6], pos2d: [535, 42], color: '#60a5fa' },
      { id: 'rrf', label: 'pgvector + GIN RRF', sub: 'Neon PG16 Hybrid', layer: 'Database · Vector Store', kind: 'database', desc: 'Fuses SQL ACL-scoped HNSW vector cosine search and GIN lexical search with Reciprocal Rank Fusion.', tech: ['pgvector HNSW', 'GIN FTS', 'RRF'], pos3d: [1.2, -0.7, 0.8], pos2d: [535, 178], color: '#34d399' },
      { id: 'llm', label: 'Groq LLM + Guard', sub: 'gpt-oss-120b + Cite', layer: 'AI Model · Synthesis', kind: 'ai', desc: 'Synthesizes citations with qwen/qwen3.8-27b 429 fallback and strict [Source N] validation.', tech: ['gpt-oss-120b', 'v3_unseen 15/15'], pos3d: [3.6, 0.2, -0.2], pos2d: [760, 110], color: '#60a5fa' },
    ],
    edges: [
      ['query', 'auth'],
      ['auth', 'router'],
      ['router', 'emb'],
      ['router', 'rrf'],
      ['emb', 'rrf'],
      ['rrf', 'llm'],
    ],
  },
  {
    id: 'servicenow-aiops',
    tabLabel: 'ServiceNow AIOps',
    title: 'Enterprise AI ServiceNow Operations — 3-Tier Confidence Governance Flow',
    subtitle: 'Keeps ServiceNow x_snc_ai_ops as authoritative system of record with confidence-gated automation & audit logging.',
    flow: 'Triage Portal → FastAPI AI Gateway (TF-IDF + Groq) → Duplicate & KB Check → 3-Tier Router (>=90 / 70-89 / <70) → ServiceNow x_snc_ai_ops & u_ai_audit_trail',
    nodes: [
      { id: 'portal', label: 'AIOps Triage Portal', sub: 'Vercel Frontend', layer: 'Service · UI', kind: 'service', desc: 'Submits incident text, previews live classification confidence, and exposes manager HITL overrides.', tech: ['Vercel Static', 'Decision Console'], pos3d: [-4.2, 0.2, 0.7], pos2d: [40, 110], color: '#a7c7e7' },
      { id: 'gw', label: 'FastAPI AI Gateway', sub: 'NLP + Groq 70B', layer: 'AI Model · Inference', kind: 'ai', desc: 'Runs sentiment, TF-IDF + Groq llama-3.3-70b analysis, duplicate incident matching, and KB search.', tech: ['FastAPI', 'Groq llama-3.3-70b', 'TF-IDF'], pos3d: [-1.8, 0.8, 0.1], pos2d: [240, 110], color: '#60a5fa' },
      { id: 'router', label: '3-Tier Router', sub: 'Confidence Bands', layer: 'Infrastructure · Governance', kind: 'infra', desc: '>=90% Auto-Approve, 70–89% Manager Pending Review, <70% Manual Classification.', tech: ['Confidence Router', 'HITL Gate'], pos3d: [0.6, 0.0, -0.5], pos2d: [460, 110], color: '#94a3b8' },
      { id: 'sno', label: 'x_snc_ai_ops', sub: 'Scripted REST', layer: 'Service · ITSM', kind: 'service', desc: 'IntakeAPI.js, AIOpsIncidentEngine.js, and AIOpsAutoEscalation.js inside ServiceNow PDI.', tech: ['ServiceNow CAD', 'Scripted REST'], pos3d: [3.2, 0.9, 0.6], pos2d: [700, 42], color: '#a7c7e7' },
      { id: 'audit', label: 'u_ai_audit_trail', sub: 'Compliance Ledger', layer: 'Database · Audit Log', kind: 'database', desc: 'Persists prompt versions, model confidence scores, and human override justifications.', tech: ['Custom Table', 'Audit Log'], pos3d: [3.2, -0.7, -0.6], pos2d: [700, 178], color: '#34d399' },
    ],
    edges: [
      ['portal', 'gw'],
      ['gw', 'router'],
      ['router', 'sno'],
      ['router', 'audit'],
      ['sno', 'audit'],
    ],
  },
  {
    id: 'predictiq-ml',
    tabLabel: 'ML, XAI & Power BI',
    title: 'PredictIQ — ML Training, SHAP Explainability & Power BI Semantic Model',
    subtitle: 'Isolated public benchmarks, global + local SHAP attribution, and 62-measure Power BI reporting.',
    flow: 'Feature Store → Churn (0.8391) · Forecasting · RFM · Isolation Forest (0.9318) → SHAP Explainer → MLflow Registry & Power BI (62 DAX)',
    nodes: [
      { id: 'fs', label: 'Feature Engineering', sub: 'Holdout Splits', layer: 'Database · Features', kind: 'database', desc: 'Builds leakage-free behavioral, lag, and RFM features from cleaned star-schema tables.', tech: ['Pandas / NumPy', 'TimeSeriesSplit'], pos3d: [-4.2, 0.2, 0.5], pos2d: [40, 110], color: '#34d399' },
      { id: 'models', label: '4 ML Engines', sub: 'XGB · Ridge · KMeans · IF', layer: 'AI Model · Modeling', kind: 'ai', desc: 'Trains calibrated classification, forecasting, segmentation, and anomaly detection pipelines.', tech: ['XGBoost', 'Scikit-learn'], pos3d: [-1.6, 0.8, 0.1], pos2d: [250, 110], color: '#60a5fa' },
      { id: 'shap', label: 'SHAP Explainer', sub: 'Global & Local', layer: 'AI Model · Explainable AI', kind: 'ai', desc: 'Computes feature attribution drivers globally and per customer risk score.', tech: ['SHAP Tree/Linear', 'Feature Attribution'], pos3d: [1.0, -0.2, 0.6], pos2d: [470, 110], color: '#60a5fa' },
      { id: 'mlf', label: 'MLflow + Evidently', sub: 'Lineage & PSI Drift', layer: 'Infrastructure · MLOps', kind: 'infra', desc: 'Logs artifacts to Neon PG16 + S3, enforces champion gates, and tracks covariate drift.', tech: ['MLflow', 'Evidently AI'], pos3d: [3.4, 0.9, -0.4], pos2d: [700, 42], color: '#94a3b8' },
      { id: 'bi', label: 'Power BI Desktop', sub: '11 Tables · 62 DAX', layer: 'Service · BI Analytics', kind: 'service', desc: 'Delivered via compiled .pbix and versioned .pbip TMDL model across 5 executive views.', tech: ['Power BI', '62 DAX Measures'], pos3d: [3.4, -0.7, 0.5], pos2d: [700, 178], color: '#a7c7e7' },
    ],
    edges: [
      ['fs', 'models'],
      ['models', 'shap'],
      ['shap', 'mlf'],
      ['shap', 'bi'],
    ],
  },
  {
    id: 'fullstack-microservices',
    tabLabel: 'P2P Microservices',
    title: 'P2P & Payroll — Bounded Spring Boot 3.x Microservices & React 19 Console',
    subtitle: 'Decoupled REST financial domains with 422/503 failure isolation and DB unique-key idempotency.',
    flow: 'React 19 Ledger Console (394 kB split) → Procurement (:8081) · Invoice (:8082) · Payroll (:8083) → 422/503 Guards + Unique (employee_id, pay_month)',
    nodes: [
      { id: 'rc', label: 'Ledger Console', sub: 'React 19 + TS', layer: 'Service · UI', kind: 'service', desc: 'Lazy route-split financial UI cutting entry chunk size from 791 kB to 394 kB.', tech: ['React 19', 'Tailwind v4', 'TanStack Query'], pos3d: [-4.2, 0.2, 0.6], pos2d: [40, 110], color: '#a7c7e7' },
      { id: 'proc', label: 'Procurement :8081', sub: 'PO Auto/Approval Rules', layer: 'Service · Spring Boot', kind: 'service', desc: 'Auto-approves POs <= $10k and holds higher amounts for manual sign-off.', tech: ['Java 17', 'Spring Boot 3.x'], pos3d: [-1.2, 1.3, 0.2], pos2d: [280, 40], color: '#a7c7e7' },
      { id: 'inv', label: 'Invoice :8082', sub: '422 / 503 PO Guard', layer: 'Service · Spring Boot', kind: 'service', desc: 'Validates upstream approved POs via RestTemplate + Mirror DTOs without entity coupling.', tech: ['Mirror DTO', '422 / 503 Fault Handling'], pos3d: [-1.0, -0.7, -0.4], pos2d: [280, 178], color: '#a7c7e7' },
      { id: 'pay', label: 'Payroll :8083', sub: 'Unique Key Idempotent', layer: 'Database · JPA Constraint', kind: 'database', desc: 'Enforces unique (employee_id, pay_month) DB index preventing duplicate runs.', tech: ['JPA Constraint', '48 JUnit Tests'], pos3d: [2.2, 0.2, 0.4], pos2d: [560, 110], color: '#34d399' },
    ],
    edges: [
      ['rc', 'proc'],
      ['rc', 'inv'],
      ['rc', 'pay'],
      ['inv', 'proc'],
    ],
  },
];

export const ENGINEERING_EVIDENCE: readonly EvidenceCard[] = [
  {
    id: 'tests-coverage',
    category: 'Automated Verification',
    headline: '389+ Verified Tests Across 5 Repos',
    detail:
      'AI Support: 192 passed Pytest (2 conditional skipped); EKIA: 83/83 Pytest (88% coverage) + 5/5 Vitest; PredictIQ: 52 backend Pytest + 5 frontend Vitest; P2P & Payroll: 48 JUnit 5 microservice tests; ServiceNow AIOps: 9/9 gateway tests.',
    source: 'Verified directly from pytest/junit/vitest test suites & pytest_output.txt',
    sampleScope: 'Unit, API integration, security & ETL checks across all 5 repositories',
    proofImg: '/assets/projects/predictiq/09-ci-pipeline-green.webp',
    proofLabel: 'Inspect CI Pipeline Run',
    tags: ['Pytest (88% EKIA Cov)', 'JUnit 5 (48)', 'Vitest + Playwright'],
  },
  {
    id: 'benchmarks',
    category: 'ML & RAG Evaluation',
    headline: '100% (15/15) EKIA · 0.8391–0.9318 AUC',
    detail:
      'EKIA passed 15/15 on the independent v3_unseen suite (100% hit rate, 100% citation validity, 4/4 ACL/prompt-injection refusals). PredictIQ measured 0.8391 Telco Churn test ROC-AUC, 0.9318 WDBC anomaly AUC, and 0.9778 live Groq NL-to-SQL score.',
    source: 'EKIA v3_unseen eval report & PredictIQ docs/evaluation_comparison.json',
    sampleScope: 'Scoped datasets (5-policy v3_unseen; IBM Telco 7,043 rows; WDBC 397 rows)',
    tags: ['v3_unseen (15/15)', 'IBM Telco & WDBC', 'NL-to-SQL 0.9778'],
  },
  {
    id: 'cloud-honesty',
    category: 'Cloud & Kubernetes Honesty',
    headline: '39 AWS Resources Verified & Cleaned',
    detail:
      'PredictIQ provisioned 39 Terraform 1.11.2 AWS resources across 10 services, passed 11/11 live health checks & 32/32 load checks, then executed terraform destroy (0 orphans). Live public demos run cleanly on Render, Vercel & Neon PG16.',
    source: 'PredictIQ AWS_VERIFICATION.md & EKIA_FINAL_COMPLETION_REPORT.md',
    sampleScope: 'Ephemeral AWS proof vs CI LocalStack 3.8 + kind K8s vs live cloud hosting',
    proofImg: '/assets/projects/predictiq/08-ci-k8s-terraform.webp',
    proofLabel: 'Inspect K8s & LocalStack CI',
    tags: ['Terraform AWS (39 Res)', 'LocalStack 3.8', 'kind + Helm + Prometheus'],
  },
  {
    id: 'powerbi-model',
    category: 'Business Intelligence Model',
    headline: '62 DAX Measures · 11-Table Star Schema',
    detail:
      'Hand-built Microsoft Power BI Desktop deliverable (.pbix artifact & .pbip TMDL project) backed by Pandera-validated SQL warehouse views across 5 interactive report pages and drill-through analysis.',
    source: 'PredictIQ powerbi/PredictIQ_Enterprise_Analytics.pbix & screenshots',
    sampleScope: '543 KB compiled .pbix + 11 VertiPaq tables + 8 active star relationships',
    proofImg: '/assets/projects/predictiq/06-powerbi-executive.webp',
    proofLabel: 'Inspect Power BI Executive Page',
    tags: ['Power BI Desktop', 'TMDL / .pbip', 'Kimball Star Schema'],
  },
];

export const TARGET_ROLES: readonly TargetRoleItem[] = [
  { role: 'AI/ML Engineer', proof: 'Churn XGBoost 0.8391, Forecasting, SHAP, WDBC Anomaly', anchor: '#project-predictiq' },
  { role: 'Generative AI Engineer', proof: 'Hybrid pgvector+GIN RRF, Gemini 768d, 6-Node LangGraph', anchor: '#project-ekia' },
  { role: 'Software Engineer', proof: 'FastAPI (90 ops), Spring Boot 3.x, React 19, Next.js 16.5', anchor: '#project-p2p-payroll' },
  { role: 'Python Developer', proof: 'FastAPI Async Services, Pydantic v2, Pandera ETL, Pytest', anchor: '#project-predictiq' },
  { role: 'Backend Developer', proof: 'PyJWT/Argon2id RBAC, 4-Tier ACLs, 422/503 Fault Isolation', anchor: '#project-ekia' },
  { role: 'Data Scientist', proof: 'Predictive Modeling, SHAP Explainability & Statistical Testing', anchor: '#project-predictiq' },
  { role: 'Data Analyst', proof: 'Power BI (.pbix/.pbip, 62 DAX), SQL Windows & Cohorts', anchor: '#project-predictiq' },
  { role: 'Data Engineer', proof: 'SHA-256 Dedupe, Pandera Contracts & 11-Table Star Schema', anchor: '#project-predictiq' },
  { role: 'Cloud & MLOps Engineer', proof: 'Terraform AWS (39 res), LocalStack, kind K8s, MLflow', anchor: '#evidence' },
  { role: 'QA Automation Engineer', proof: '389+ Repo Tests, 9/9 Live E2E, CI Quality Gates', anchor: '#evidence' },
  { role: 'ServiceNow & AI Support Dev', proof: 'Certified CAD & CSA, x_snc_ai_ops, TF-IDF RAG + EasyOCR', anchor: '#project-servicenow' },
];

export interface AiLabDomain {
  id: string;
  label: string;
  layerIndex: number;
  summary: string;
  technologies: readonly string[];
  projectLinks: readonly { label: string; href: string }[];
  color: string;
}

export const AI_PROCESSOR_LAYERS = [
  { id: 'ingest', label: '01 · Data Input', detail: 'Multi-tenant datasets, ticket text, screenshots & policy documents', color: '#4169e1' },
  { id: 'process', label: '02 · Data Processing', detail: 'Pandera validation, SHA-256 dedupe, chunking & ACL filtering', color: '#00e5ff' },
  { id: 'embed', label: '03 · Embeddings & Features', detail: 'Gemini 768d vectors, TF-IDF matrices, RFM & lag features', color: '#78e8ff' },
  { id: 'infer', label: '04 · Model Inference', detail: 'XGBoost, DistilBERT/LoRA, Isolation Forest, YOLOv8 & Groq LLMs', color: '#00e5ff' },
  { id: 'orchestrate', label: '05 · Agent Orchestration', detail: '6-node LangGraph routing, hybrid RRF fusion & HITL approvals', color: '#8b5cf6' },
  { id: 'eval', label: '06 · Output & Evaluation', detail: 'SHAP explainability, verified citations, ROC-AUC & drift metrics', color: '#34d399' },
] as const;

export const AI_LAB_DOMAINS: readonly AiLabDomain[] = [
  {
    id: 'ml',
    label: 'Machine Learning',
    layerIndex: 3,
    summary: 'Supervised risk classification, unsupervised segmentation, ensemble validation, and threshold calibration on public benchmarks.',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'Random Forest'],
    projectLinks: [{ label: 'PredictIQ Churn & RFM', href: '#project-predictiq' }],
    color: '#00e5ff',
  },
  {
    id: 'dl',
    label: 'Deep Learning',
    layerIndex: 3,
    summary: 'Fine-tuned transformer adapters with LoRA, PyTorch inference pipelines, and neural sequence modeling.',
    technologies: ['PyTorch', 'TensorFlow', 'DistilBERT + LoRA'],
    projectLinks: [{ label: 'AI Support Platform', href: '#project-ai-support' }],
    color: '#4169e1',
  },
  {
    id: 'genai',
    label: 'Generative AI',
    layerIndex: 4,
    summary: 'Structured LLM synthesis with Groq provider failover, strict prompt-injection guards, and verifiable source citations.',
    technologies: ['Large Language Models', 'Groq', 'Prompt Engineering'],
    projectLinks: [
      { label: 'EKIA Assistant', href: '#project-ekia' },
      { label: 'ServiceNow AIOps', href: '#project-servicenow' },
    ],
    color: '#8b5cf6',
  },
  {
    id: 'agentic',
    label: 'Agentic AI',
    layerIndex: 4,
    summary: 'Typed multi-node LangGraph state machines with Human-in-the-Loop approvals and confidence-banded routing.',
    technologies: ['LangGraph', 'LangChain', 'HITL Workflows'],
    projectLinks: [
      { label: 'EKIA 6-Node StateGraph', href: '#project-ekia' },
      { label: 'ServiceNow 3-Tier Router', href: '#project-servicenow' },
    ],
    color: '#00e5ff',
  },
  {
    id: 'rag',
    label: 'Retrieval-Augmented Generation',
    layerIndex: 2,
    summary: 'Pre-fusion SQL document ACL filtering combining pgvector HNSW dense search and GIN lexical Reciprocal Rank Fusion.',
    technologies: ['RAG', 'PostgreSQL + pgvector', 'Gemini 768d Embeddings', 'RRF'],
    projectLinks: [
      { label: 'EKIA Hybrid RAG', href: '#project-ekia' },
      { label: 'PredictIQ NL-to-SQL', href: '#project-predictiq' },
    ],
    color: '#78e8ff',
  },
  {
    id: 'nlp',
    label: 'Natural Language Processing',
    layerIndex: 2,
    summary: 'Ticket classification, VADER sentiment scoring, keyword triage, and duplicate incident similarity detection.',
    technologies: ['NLP', 'TF-IDF', 'VADER', 'Incident Classification'],
    projectLinks: [
      { label: 'AI Customer Support', href: '#project-ai-support' },
      { label: 'ServiceNow AIOps', href: '#project-servicenow' },
    ],
    color: '#34d399',
  },
  {
    id: 'predictive',
    label: 'Predictive Analytics',
    layerIndex: 5,
    summary: 'Walk-forward TimeSeriesSplit sales forecasting, customer churn scoring, and Isolation Forest anomaly detection.',
    technologies: ['XGBoost', 'SHAP Explainability', 'Isolation Forest', 'TimeSeriesSplit'],
    projectLinks: [{ label: 'PredictIQ Analytics Engine', href: '#project-predictiq' }],
    color: '#00e5ff',
  },
  {
    id: 'cv',
    label: 'Computer Vision',
    layerIndex: 0,
    summary: 'Optional screenshot parsing extracting application error codes and product defects via YOLOv8 segmentation and EasyOCR.',
    technologies: ['YOLOv8', 'EasyOCR', 'OpenCV'],
    projectLinks: [{ label: 'AI Customer Support', href: '#project-ai-support' }],
    color: '#78e8ff',
  },
];

export interface SkillNetworkDomain {
  id: string;
  name: string;
  color: string;
  summary: string;
  skills: readonly string[];
  projects: readonly { name: string; href: string }[];
}

export const SKILL_NETWORK_DOMAINS: readonly SkillNetworkDomain[] = [
  {
    id: 'programming',
    name: 'Programming Languages',
    color: '#00e5ff',
    summary: 'Core multi-language engineering across Python backends, Java Spring microservices, SQL querying, and strict TypeScript/JavaScript UIs.',
    skills: ['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript'],
    projects: [
      { name: 'PredictIQ', href: '#project-predictiq' },
      { name: 'EKIA', href: '#project-ekia' },
      { name: 'P2P & Payroll', href: '#project-p2p-payroll' },
    ],
  },
  {
    id: 'aiml-net',
    name: 'Artificial Intelligence & Machine Learning',
    color: '#78e8ff',
    summary: 'Classical ML pipelines, ensemble classification, neural network fine-tuning, NLP classification, and SHAP interpretability.',
    skills: ['Scikit-learn', 'XGBoost', 'TensorFlow', 'PyTorch', 'NLP', 'SHAP'],
    projects: [
      { name: 'PredictIQ', href: '#project-predictiq' },
      { name: 'AI Support Platform', href: '#project-ai-support' },
    ],
  },
  {
    id: 'genai-net',
    name: 'Generative AI & Agentic AI',
    color: '#8b5cf6',
    summary: 'Grounded RAG retrieval, multi-step LangGraph agents, Groq inference failover, and structured prompting.',
    skills: ['Large Language Models', 'RAG', 'LangChain', 'LangGraph', 'Groq', 'Prompt Engineering'],
    projects: [
      { name: 'EKIA', href: '#project-ekia' },
      { name: 'ServiceNow AIOps', href: '#project-servicenow' },
      { name: 'PredictIQ', href: '#project-predictiq' },
    ],
  },
  {
    id: 'software-net',
    name: 'Software Engineering',
    color: '#4169e1',
    summary: 'Production REST APIs, distributed Spring Boot microservices, React/Next.js web apps, and JWT/RBAC access enforcement.',
    skills: ['FastAPI', 'Spring Boot', 'REST APIs', 'Microservices', 'React', 'Next.js'],
    projects: [
      { name: 'P2P & Payroll', href: '#project-p2p-payroll' },
      { name: 'PredictIQ', href: '#project-predictiq' },
      { name: 'EKIA', href: '#project-ekia' },
    ],
  },
  {
    id: 'analytics-net',
    name: 'Data Analytics & Business Intelligence',
    color: '#34d399',
    summary: 'Exploratory analysis, DAX executive calculations, Power Query transformation, and multi-page KPI dashboards.',
    skills: ['Pandas', 'NumPy', 'Power BI', 'DAX', 'Power Query', 'Excel'],
    projects: [{ name: 'PredictIQ', href: '#project-predictiq' }],
  },
  {
    id: 'databases-net',
    name: 'Databases & Data Engineering',
    color: '#38bdf8',
    summary: 'Relational PostgreSQL architecture, pgvector HNSW similarity indexing, automated ETL validation, and Kimball star schemas.',
    skills: ['PostgreSQL', 'pgvector', 'ETL Pipelines', 'Kimball Star Schema', 'SQL Analytics'],
    projects: [
      { name: 'PredictIQ', href: '#project-predictiq' },
      { name: 'EKIA', href: '#project-ekia' },
      { name: 'P2P & Payroll', href: '#project-p2p-payroll' },
    ],
  },
  {
    id: 'cloud-net',
    name: 'Cloud & DevOps',
    color: '#00e5ff',
    summary: 'Infrastructure as Code with Terraform on AWS (ephemeral live validation), containerized builds, Kubernetes/Helm validation, and CI/CD pipelines.',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'CI/CD'],
    projects: [
      { name: 'PredictIQ', href: '#project-predictiq' },
      { name: 'P2P & Payroll', href: '#project-p2p-payroll' },
    ],
  },
  {
    id: 'mlops-net',
    name: 'MLOps',
    color: '#78e8ff',
    summary: 'Experiment tracking, repeatable benchmark evaluation, PSI/covariate drift detection, and model governance gates.',
    skills: ['MLflow', 'Model Evaluation', 'Model Monitoring', 'Model Governance'],
    projects: [
      { name: 'PredictIQ', href: '#project-predictiq' },
      { name: 'EKIA', href: '#project-ekia' },
    ],
  },
  {
    id: 'servicenow-net',
    name: 'ServiceNow & ITSM',
    color: '#34d399',
    summary: 'Certified administration and scoped application development for governed ITSM workflows and automated triage.',
    skills: ['ITSM', 'Incident Management', 'Scoped Applications', 'Workflow Automation'],
    projects: [{ name: 'ServiceNow AIOps', href: '#project-servicenow' }],
  },
  {
    id: 'tools-net',
    name: 'Testing & Engineering Tools',
    color: '#d5dce8',
    summary: 'Version control, Unix tooling, automated pytest/Vitest verification suites, API contract testing, security tokens, and CS foundations.',
    skills: ['Pytest', 'Postman', 'API Testing', 'Git', 'Linux', 'JWT', 'RBAC', 'OOP', 'DSA'],
    projects: [
      { name: 'EKIA', href: '#project-ekia' },
      { name: 'PredictIQ', href: '#project-predictiq' },
      { name: 'AI Support Platform', href: '#project-ai-support' },
    ],
  },
];
