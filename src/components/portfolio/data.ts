// ─── Single source of truth for portfolio content ────────────────────────────

export const PROFILE = {
  name: 'Navneet Shahi',
  user: 'navneet',
  host: 'rhel9',
  role: 'DevOps Engineer',
  location: 'Noida, Uttar Pradesh, India',
  email: 'navneetshahi345@gmail.com',
  github: 'https://github.com/Navneet072300',
  githubHandle: 'Navneet072300',
  linkedin: 'https://linkedin.com/in/navneet-shahi-4636191a9',
  linkedinHandle: 'linkedin.com/in/navneet-shahi-4636191a9',
  resume: '/resume.pdf',
  summary:
    'DevOps Engineer who builds and operates production infrastructure at scale — equally comfortable writing code and running the systems it ships to. I design GitOps-driven delivery, automate away operational toil, and keep large Kubernetes environments reliable across cloud and on-prem. A merged CNCF contributor who treats infrastructure as software: version-controlled, tested and observable.',
};

export const PROMPT = `[${PROFILE.user}@${PROFILE.host} ~]$`;

// Skills rendered as pods inside namespaces
export interface Namespace {
  name: string;
  pods: string[];
}

export const NAMESPACES: Namespace[] = [
  { name: 'orchestration', pods: ['kubernetes', 'openshift', 'openshift-virt', 'docker', 'helm'] },
  { name: 'gitops-cicd', pods: ['argocd', 'github-actions', 'git', 'github'] },
  { name: 'cloud-iac', pods: ['aws-eks', 'aws-ec2', 'aws-iam', 'aws-vpc', 'aws-s3', 'route53', 'terraform'] },
  { name: 'observability', pods: ['prometheus', 'grafana', 'loki'] },
  { name: 'networking-sec', pods: ['nginx', 'haproxy', 'load-balancing', 'http-tcp', 'vault'] },
  { name: 'kube-system', pods: ['linux', 'bash', 'python', 'javascript'] },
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
    role: 'DevOps Engineer',
    company: 'Keen and Able Pvt Ltd',
    since: 'Jun 2025',
    clients: [
      {
        name: 'fortna',
        env: 'Red Hat OpenShift · production',
        logs: [
          'Manage production infrastructure on Red Hat OpenShift — operating cluster workloads, namespaces and application lifecycle across environments.',
          'Drove GitOps-based delivery with Argo CD for automated, auditable rollouts and continuous reconciliation of desired state.',
        ],
      },
      {
        name: 'coredge',
        env: 'Kubernetes · production',
        logs: [
          'Built automated CI/CD pipelines with GitHub Actions, enabling faster and more reliable delivery of backend services.',
          'Set up HashiCorp Vault for centralized secrets management and Kubernetes-integrated secret injection.',
        ],
      },
      {
        name: 'kpmg',
        env: 'Red Hat OpenShift · production',
        logs: [
          'Deployed and managed a multi-node Red Hat OpenShift cluster in production.',
          'Implemented NGINX ingress and HAProxy-based load balancing.',
        ],
      },
    ],
  },
];

export const EDUCATION = {
  unit: 'chandigarh-university.service',
  degree: 'B.E. Computer Science and Engineering',
  school: 'Chandigarh University, Mohali',
  period: 'Jul 2021 – May 2025',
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
      'Scale-to-zero when idle — data retained, instance resumes in ~15s',
      'Point-in-time recovery via WAL backups to S3, read replicas',
      'Signed webhooks with retries and usage tracking; infra in Terraform',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'AWS EKS', 'Terraform', 'PgBouncer', 'Next.js', 'GitHub Actions'],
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
    tagline: 'Kubernetes-inspired orchestrator',
    description:
      'A small container orchestrator inspired by Kubernetes, with a controller that reconciles desired vs actual container state.',
    highlights: [
      'Scheduler, HTTP/TCP/exec health probes, round-robin and least-connections load balancing',
      'FastAPI REST API with Swagger docs',
      'kubectl-style CLI (Click): deploy, scale, logs, watch',
    ],
    stack: ['Python', 'FastAPI', 'Docker SDK', 'Click'],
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
