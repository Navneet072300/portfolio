// ─── Single source of truth for portfolio content ────────────────────────────

export const PROFILE = {
  name: 'Navneet Shahi',
  user: 'navneet',
  host: 'rhel9',
  role: 'Site Reliability / Platform Engineer',
  location: 'Delhi, India',
  email: 'navneetshahi345@gmail.com',
  github: 'https://github.com/Navneet072300',
  githubHandle: 'Navneet072300',
  linkedin: 'https://linkedin.com/in/navneet-shahi',
  resume: '/resume.pdf',
  summary:
    'SRE / Platform Engineer with hands-on production experience operating Kubernetes across AWS EKS and Red Hat OpenShift. Merged contributor to Argo CD (CNCF). I work on GitOps, CI/CD, infrastructure-as-code, secrets management and observability, with a focus on reliability, automation and cutting operational toil.',
};

export const PROMPT = `[${PROFILE.user}@${PROFILE.host} ~]$`;

// Skills rendered as pods inside namespaces
export interface Namespace {
  name: string;
  pods: string[];
}

export const NAMESPACES: Namespace[] = [
  { name: 'orchestration', pods: ['kubernetes', 'openshift', 'docker', 'helm', 'kustomize'] },
  { name: 'gitops-cicd', pods: ['argocd', 'github-actions'] },
  { name: 'cloud-iac', pods: ['aws-eks', 'aws-ec2', 'aws-iam', 'aws-vpc', 'aws-s3', 'route53', 'terraform'] },
  { name: 'observability', pods: ['prometheus', 'grafana', 'loki', 'tempo', 'opentelemetry'] },
  { name: 'networking-sec', pods: ['nginx', 'haproxy', 'vault', 'gvisor', 'trivy'] },
  { name: 'kube-system', pods: ['linux-rhel', 'bash', 'python', 'go', 'fastapi', 'javascript'] },
];

export interface Job {
  unit: string;
  role: string;
  company: string;
  since: string;
  clients: { name: string; env: string; logs: string[] }[];
}

export const EXPERIENCE: Job[] = [
  {
    unit: 'keen-and-able.service',
    role: 'Site Reliability / DevOps Engineer',
    company: 'Keen and Able Pvt Ltd',
    since: 'Jun 2025',
    clients: [
      {
        name: 'coredge',
        env: 'AWS EKS · production',
        logs: [
          'Operate and troubleshoot production workloads on AWS EKS — deployments, namespaces and pod lifecycle for containerized microservices.',
          'Built GitOps delivery with Argo CD for automated, auditable deployments; authored and maintain Helm charts as the packaging standard.',
          'Engineered CI/CD pipelines in GitHub Actions covering build, test and rolling production releases.',
          'Stood up Prometheus metrics/alerting and Grafana dashboards for application and cluster health, improving incident visibility.',
        ],
      },
      {
        name: 'kpmg',
        env: 'Red Hat OpenShift · production',
        logs: [
          'Deployed and operated a multi-node Red Hat OpenShift cluster in production, including OpenShift Virtualization for VM provisioning.',
          'Configured NGINX ingress and HAProxy load balancing; designed internal networking, storage classes and ingress routing.',
        ],
      },
    ],
  },
];

export const EDUCATION = {
  unit: 'chandigarh-university.service',
  degree: 'B.E. Computer Science & Engineering (DevOps specialization)',
  school: 'Chandigarh University',
  period: '2021 – 2025',
  cgpa: '7.93',
};

export interface Project {
  name: string;
  title: string;
  tagline: string;
  description: string;
  highlights?: string[];
  stack: string[];
  github: string;
  live?: string;
  replicas: number;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    name: 'arc',
    title: 'Arc',
    tagline: 'Serverless PostgreSQL-as-a-Service',
    description:
      'Self-hosted serverless Postgres platform on AWS EKS, in the spirit of Neon/Supabase.',
    highlights: [
      'Scale-to-zero: idle instances → 0 replicas with PVC retained, ~15s auto-resume',
      'PITR via WAL archiving to S3, streaming read replicas, signed webhooks',
      'Full AWS infra (VPC, EKS, RDS, ECR) in Terraform; HPA 2–10 pods + PDB',
    ],
    stack: ['FastAPI', 'AWS EKS', 'Terraform', 'PgBouncer', 'Next.js', 'GitHub Actions'],
    github: 'https://github.com/Navneet072300/arc',
    replicas: 3,
    featured: true,
  },
  {
    name: 'relay',
    title: 'Relay',
    tagline: 'Cloud Deployment Platform (Render/Railway-style PaaS)',
    description:
      'Connect a GitHub repo, set env vars, get a live URL — a control-plane / data-plane PaaS.',
    highlights: [
      'Deployment state machine (pending → building → deploying → live) with ephemeral Kaniko Jobs',
      'NATS JetStream + Redis idempotency and locks; zero-downtime, metric-gated rollback',
      'Prometheus, Grafana, Loki, Tempo, OTel tracing; gVisor, default-deny NetworkPolicies, Trivy',
    ],
    stack: ['Go', 'Kubernetes', 'NATS JetStream', 'Redis', 'Kaniko', 'gVisor', 'OpenTelemetry'],
    github: 'https://github.com/Navneet072300/Relay',
    replicas: 3,
    featured: true,
  },
  {
    name: 'mini-k8s',
    title: 'Mini-Kubernetes-Clone',
    tagline: 'Container scheduler from scratch',
    description:
      'A Kubernetes-inspired scheduler and orchestrator written from scratch in Python — runs real Docker workloads, or a built-in simulation layer when Docker is unavailable.',
    stack: ['Python', 'FastAPI', 'Docker'],
    github: 'https://github.com/Navneet072300/Mini-Kubernetes-Clone',
    replicas: 2,
  },
  {
    name: 'queueforge',
    title: 'QueueForge',
    tagline: 'Distributed job queue',
    description:
      'Distributed job queue built from first principles — priority queues, cron scheduling, exponential-backoff retries, distributed locking and a real-time dashboard.',
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Next.js'],
    github: 'https://github.com/Navneet072300/queueforge',
    replicas: 2,
  },
  {
    name: 'collabedit',
    title: 'CollabEdit',
    tagline: 'Real-time collaborative editor',
    description:
      'Collaborative code editor with Operational Transform conflict resolution, WebSockets and multi-language execution. Deployed on Amazon EKS via Terraform.',
    stack: ['Next.js', 'FastAPI', 'WebSockets', 'EKS', 'Terraform'],
    github: 'https://github.com/Navneet072300/CollabEdit',
    replicas: 2,
  },
  {
    name: 'code-review',
    title: 'AI Code Reviewer',
    tagline: 'LLM-powered code review',
    description:
      'Reads, explains, debugs and reviews code — paste a snippet or a GitHub repo URL for architectural analysis, with streaming responses and test generation.',
    stack: ['Next.js', 'FastAPI', 'TypeScript', 'Ollama'],
    github: 'https://github.com/Navneet072300/code-review',
    replicas: 1,
  },
];

export const OSS = {
  repo: 'argoproj/argo-cd',
  project: 'Argo CD',
  badge: 'CNCF · 18k+ ★',
  pr: 26876,
  url: 'https://github.com/argoproj/argo-cd/pull/26876',
  title: 'feat(health): add health check for karpenter.sh/NodeClaim',
  diff: [
    { t: 'ctx', l: 'resource_customizations/karpenter.sh/' },
    { t: 'ctx', l: '  NodePool/health.lua        # existing' },
    { t: 'ctx', l: '  EC2NodeClass/health.lua    # existing' },
    { t: 'add', l: '  NodeClaim/health.lua       # new — closes node-level observability gap' },
    { t: 'add', l: '    Progressing | Healthy | Degraded | Suspended' },
    { t: 'add', l: '  NodeClaim/health_test.yaml # 6 test cases, all states' },
  ] as { t: 'ctx' | 'add'; l: string }[],
  notes: [
    'Custom Lua health check for Karpenter v1 NodeClaim — Argo CD was blind to individual node provisioning states.',
    'Maps node lifecycle to four health states for accurate GitOps sync status.',
    'Reviewed and approved by Argo CD core maintainers.',
  ],
};

export const SECTIONS = [
  { id: 'home', label: 'bash' },
  { id: 'about', label: 'neofetch' },
  { id: 'skills', label: 'pods' },
  { id: 'experience', label: 'systemctl' },
  { id: 'projects', label: 'deploy' },
  { id: 'opensource', label: 'git' },
  { id: 'contact', label: 'ssh' },
] as const;
