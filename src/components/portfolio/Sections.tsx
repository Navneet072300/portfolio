import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, GitMerge, Star, Box } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { EDUCATION, EXPERIENCE, NAMESPACES, OSS, PROFILE, PROJECTS, type Project } from './data';
import { K8sWheel, Prompt, Section, StatusDot, TermWindow } from './ui';

// ─── About: neofetch ─────────────────────────────────────────────────────────

const FETCH: [string, React.ReactNode][] = [
  ['OS', 'Red Hat Enterprise Linux 9 x86_64'],
  ['Host', PROFILE.location],
  ['Role', PROFILE.role],
  ['Uptime', 'in production since Jun 2025'],
  ['Shell', 'bash 5.1'],
  ['Clusters', 'Red Hat OpenShift, Kubernetes, AWS EKS'],
  ['GitOps', 'Argo CD, Helm'],
  ['CI/CD', 'GitHub Actions'],
  ['IaC', 'Terraform'],
  ['Observability', 'Prometheus, Grafana, Loki'],
  ['Secrets', 'HashiCorp Vault'],
  ['Systems', 'Linux, NGINX, HAProxy, networking'],
  ['Upstream', 'Argo CD contributor (CNCF)'],
];

const SWATCHES = ['#07090c', '#ee0000', '#4ade80', '#fbbf24', '#326ce5', '#a371f7', '#56d4dd', '#c9d1d9'];

export function About() {
  return (
    <Section id="about" index={1} name="about" command="neofetch">
      <TermWindow title="neofetch — navneet@rhel9" bodyClassName="!p-6 sm:!p-8">
        <div className="grid gap-8 md:grid-cols-[220px_1fr] md:gap-10">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-term-red/50 via-transparent to-term-k8s/50 blur-sm" />
              <Image
                src="/profile.jpg"
                alt={PROFILE.name}
                width={200}
                height={200}
                className="relative rounded-xl border border-term-line object-cover grayscale-[25%]"
              />
              <K8sWheel className="absolute -bottom-3 -right-3 h-11 w-11 drop-shadow-[0_0_10px_rgba(50,108,229,0.6)]" />
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-base">
              <span className="text-term-green">{PROFILE.user}</span>
              <span className="text-term-dim">@</span>
              <span className="text-term-red">{PROFILE.host}</span>
            </p>
            <p className="mb-3 text-term-faint">{'-'.repeat(13)}</p>
            <dl className="space-y-1">
              {FETCH.map(([k, v]) => (
                <div key={k} className="flex flex-wrap gap-x-1">
                  <dt className="font-semibold text-term-red">{k}:</dt>
                  <dd className="text-term-text">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex gap-0" aria-hidden>
              {SWATCHES.map(c => (
                <span key={c} className="h-4 w-7" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-term-line pt-6">
          <Prompt cmd="cat ~/README.md" />
          <p className="mt-3 max-w-3xl font-sans text-[15px] leading-7 text-term-text/85">{PROFILE.summary}</p>
          <p className="mt-3 font-sans text-[14px] text-term-dim">
            🎓 {EDUCATION.degree}, {EDUCATION.school} · {EDUCATION.period}
          </p>
        </div>
      </TermWindow>
    </Section>
  );
}

// ─── Skills: pods in namespaces ──────────────────────────────────────────────

export function Skills() {
  const total = NAMESPACES.reduce((n, ns) => n + ns.pods.length, 0);
  return (
    <Section id="skills" index={2} name="skills" command="kubectl get pods --all-namespaces">
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] text-term-dim">
        <span className="flex items-center gap-2">
          <StatusDot /> {total}/{total} pods Running
        </span>
        <span>{NAMESPACES.length} namespaces</span>
        <span>0 restarts</span>
        <span className="text-term-faint">cluster: prod-ap-south-1</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {NAMESPACES.map(ns => (
          <div
            key={ns.name}
            className="group rounded-lg border border-dashed border-term-line bg-term-panel/40 p-4 transition hover:border-term-k8s/50 hover:bg-term-k8s/[0.04]"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
              <span className="text-term-dim">
                ns/<span className="text-term-blue">{ns.name}</span>
              </span>
              <span className="text-term-faint">{ns.pods.length} pods</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ns.pods.map(p => (
                <span
                  key={p}
                  title={`${p} — 1/1 Running`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-term-line bg-term-bg px-2.5 py-1.5 font-mono text-[12px] text-term-text transition hover:border-term-green/50 hover:text-term-green"
                >
                  <Box size={11} className="text-term-k8s" />
                  {p}
                  <StatusDot pulse={false} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Experience: systemctl status ────────────────────────────────────────────

export function Experience() {
  return (
    <Section id="experience" index={3} name="experience" command="systemctl status career.target">
      <div className="space-y-6">
        {EXPERIENCE.map(job => (
          <TermWindow key={job.unit} title={`systemctl status ${job.unit}`}>
            <div className="space-y-1">
              <p className="flex flex-wrap items-center gap-2">
                <StatusDot />
                <span className="text-term-text">{job.unit}</span>
                <span className="text-term-dim">— </span>
                <span className="font-semibold text-term-amber">{job.role}</span>
              </p>
              <p className="pl-4 text-term-dim">
                {'    '}Loaded: <span className="text-term-text">loaded</span> (/etc/systemd/system/{job.unit};{' '}
                <span className="text-term-green">enabled</span>)
              </p>
              <p className="pl-4 text-term-dim">
                {'    '}Active: <span className="font-semibold text-term-green">active (running)</span> since{' '}
                <span className="text-term-text">{job.since}</span>
              </p>
              <p className="pl-4 text-term-dim">
                {'   '}Company: <span className="text-term-text">{job.company}</span>
              </p>
              <p className="pl-4 text-term-dim">
                {'    '}CGroup: /career.slice/{job.unit}
              </p>
              {job.clients.map((c, i) => (
                <p key={c.name} className="pl-4 text-term-dim">
                  {'            '}
                  {i === job.clients.length - 1 ? '└─' : '├─'}
                  <span className="text-term-blue">client@{c.name}</span>{' '}
                  <span className="text-term-faint">({c.env})</span>
                </p>
              ))}
            </div>

            <div className="mt-5 space-y-5 border-t border-term-line pt-5">
              {job.clients.map(c => (
                <div key={c.name}>
                  <p className="mb-2 text-[11px] uppercase tracking-widest text-term-dim">
                    journalctl -u {job.unit} --grep={c.name}
                  </p>
                  <ul className="space-y-2">
                    {c.logs.map(l => (
                      <li key={l} className="grid grid-cols-[5.5rem_1fr] gap-x-3 text-[12.5px] sm:grid-cols-[8.5rem_1fr]">
                        <span className="pt-0.5 text-term-faint">
                          <span className="hidden sm:inline">rhel9 </span>
                          <span className="text-term-blue">{c.name}</span>[{job.clients.indexOf(c) + 1}]:
                        </span>
                        <span className="font-sans text-[14px] leading-6 text-term-text/85">{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </TermWindow>
        ))}

        <TermWindow title={`systemctl status ${EDUCATION.unit}`}>
          <p className="flex flex-wrap items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-term-dim" />
            <span className="text-term-text">{EDUCATION.unit}</span>
            <span className="text-term-dim">—</span>
            <span className="text-term-amber">{EDUCATION.degree}</span>
          </p>
          <p className="pl-4 text-term-dim">
            {'    '}Active: <span className="text-term-text">inactive (dead)</span> — exited{' '}
            <span className="text-term-green">status=0/SUCCESS</span> · {EDUCATION.period}
          </p>
        </TermWindow>
      </div>
    </Section>
  );
}

// ─── Projects: deployments ───────────────────────────────────────────────────

function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-lg border border-term-line bg-term-panel/70 transition hover:-translate-y-0.5 hover:border-term-green/40 hover:shadow-[0_10px_40px_-15px_rgba(74,222,128,0.25)] ${
        p.featured ? 'ring-1 ring-term-green/10' : ''
      }`}
    >
      <header className="flex items-center justify-between gap-3 border-b border-term-line bg-term-raised/60 px-4 py-2.5 font-mono text-[11px]">
        <span className="truncate text-term-dim">
          deployment.apps/<span className="text-term-text">{p.name}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-term-green">
          <StatusDot />
          {p.replicas}/{p.replicas} Running
        </span>
      </header>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-medium text-[#f0f0f0] transition group-hover:text-term-green">{p.title}</h3>
        <p className="mb-3 font-mono text-[11px] text-term-blue">{p.tagline}</p>
        <p className="text-[14px] leading-6 text-term-text/75">{p.description}</p>

        {p.highlights && (
          <ul className="mt-4 space-y-1.5 font-mono text-[12px] leading-5">
            {p.highlights.map(h => (
              <li key={h} className="flex gap-2 text-term-text/80">
                <span className="text-term-green">›</span>
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
          {p.stack.map(t => (
            <span
              key={t}
              className="rounded border border-term-line bg-term-bg px-2 py-0.5 font-mono text-[10.5px] text-term-dim"
            >
              <span className="text-term-faint">stack=</span>
              {t.toLowerCase().replace(/\s+/g, '-')}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-5 font-mono text-[12px]">
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-term-dim transition hover:text-term-text"
          >
            <FaGithub size={13} /> git clone
          </a>
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-term-dim transition hover:text-term-green"
            >
              <ArrowUpRight size={13} /> port-forward
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" index={4} name="projects" command="kubectl get deployments -n projects">
      <div className="mb-6 overflow-x-auto rounded-lg border border-term-line bg-term-panel/60 p-4 font-mono text-[12px]">
        <table className="w-full min-w-[520px] text-left">
          <thead className="text-term-dim">
            <tr>
              <th className="pb-1 pr-6 font-normal">NAME</th>
              <th className="pb-1 pr-6 font-normal">READY</th>
              <th className="pb-1 pr-6 font-normal">UP-TO-DATE</th>
              <th className="pb-1 pr-6 font-normal">AVAILABLE</th>
              <th className="pb-1 font-normal">STACK</th>
            </tr>
          </thead>
          <tbody>
            {PROJECTS.map(p => (
              <tr key={p.name} className="text-term-text">
                <td className="pr-6">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="hover:text-term-green">
                    {p.name}
                  </a>
                </td>
                <td className="pr-6 text-term-green">
                  {p.replicas}/{p.replicas}
                </td>
                <td className="pr-6">{p.replicas}</td>
                <td className="pr-6">{p.replicas}</td>
                <td className="text-term-dim">{p.stack.slice(0, 3).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PROJECTS.map(p => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </Section>
  );
}

// ─── Open source: git log / PR ───────────────────────────────────────────────

export function OpenSource() {
  return (
    <Section id="opensource" index={5} name="open source" command={`git log --author="${PROFILE.name}" --merges`}>
      <a href={OSS.url} target="_blank" rel="noopener noreferrer" className="group block">
        <TermWindow
          title={`${OSS.repo} — pull/${OSS.pr}`}
          right={
            <span className="inline-flex items-center gap-1 text-term-dim">
              <Star size={10} /> 18k+
            </span>
          }
          className="transition group-hover:border-term-purple/50"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-term-purple/15 px-2.5 py-1 text-[11px] font-semibold text-term-purple">
              <GitMerge size={12} /> Merged
            </span>
            <span className="text-term-dim">{OSS.repo}</span>
            <span className="text-term-faint">#{OSS.pr}</span>
            <span className="rounded border border-term-line px-2 py-0.5 text-[10px] text-term-dim">{OSS.badge}</span>
          </div>

          <h3 className="mt-4 font-sans text-lg font-medium text-[#f0f0f0] transition group-hover:text-term-purple">
            {OSS.title}
          </h3>

          <pre className="mt-4 overflow-x-auto rounded-md border border-term-line bg-term-bg p-4 text-[12px] leading-6">
            {OSS.diff.map(d => (
              <div key={d.l} className={d.t === 'add' ? 'bg-term-green/[0.07] text-term-green' : 'text-term-dim'}>
                {d.t === 'add' ? '+ ' : '  '}
                {d.l}
              </div>
            ))}
          </pre>

          <ul className="mt-4 space-y-1.5">
            {OSS.notes.map(n => (
              <li key={n} className="flex gap-2 font-sans text-[14px] leading-6 text-term-text/80">
                <span className="font-mono text-term-purple">›</span>
                {n}
              </li>
            ))}
          </ul>

          <p className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-term-dim transition group-hover:text-term-text">
            <FaGithub size={13} /> view the pull request <ArrowUpRight size={12} />
          </p>
        </TermWindow>
      </a>
    </Section>
  );
}
