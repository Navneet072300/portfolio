'use client';

import React, { useEffect, useRef, useState } from 'react';
import { NAMESPACES, PROFILE, PROJECTS } from './data';
import { Prompt } from './ui';

type Line = { kind: 'in' | 'out'; node: React.ReactNode };

const link = (href: string, text: string) => (
  <a
    href={href}
    target={href.startsWith('mailto') ? undefined : '_blank'}
    rel="noopener noreferrer"
    className="text-term-blue underline decoration-term-blue/40 underline-offset-2 hover:text-term-green"
  >
    {text}
  </a>
);

const HELP: [string, string][] = [
  ['help', 'list available commands'],
  ['whoami', 'who is this'],
  ['contact', 'ways to reach me'],
  ['email', 'open a new email'],
  ['resume', 'open resume.pdf'],
  ['projects', 'kubectl get deploy -n projects'],
  ['skills', 'kubectl get ns'],
  ['github / linkedin', 'open profile'],
  ['clear', 'clear the terminal'],
];

function run(raw: string): React.ReactNode | 'clear' {
  const cmd = raw.trim();
  const [bin, ...args] = cmd.split(/\s+/);
  switch (bin) {
    case '':
      return null;
    case 'help':
      return (
        <div className="grid grid-cols-[auto_1fr] gap-x-6">
          {HELP.map(([c, d]) => (
            <React.Fragment key={c}>
              <span className="text-term-green">{c}</span>
              <span className="text-term-dim">{d}</span>
            </React.Fragment>
          ))}
        </div>
      );
    case 'whoami':
      return `${PROFILE.name} — ${PROFILE.role}, ${PROFILE.location}`;
    case 'contact':
      return (
        <div>
          <div>email    {link(`mailto:${PROFILE.email}`, PROFILE.email)}</div>
          <div>github   {link(PROFILE.github, `github.com/${PROFILE.githubHandle}`)}</div>
          <div>linkedin {link(PROFILE.linkedin, 'linkedin.com/in/navneet-shahi')}</div>
        </div>
      );
    case 'email':
    case 'mail':
      window.location.href = `mailto:${PROFILE.email}`;
      return <>opening mail client → {link(`mailto:${PROFILE.email}`, PROFILE.email)}</>;
    case 'resume':
    case 'cat':
      if (bin === 'cat' && !args[0]?.startsWith('resume')) return `cat: ${args[0] ?? ''}: Permission denied`;
      window.open(PROFILE.resume, '_blank', 'noopener');
      return <>opening {link(PROFILE.resume, 'resume.pdf')}</>;
    case 'github':
      window.open(PROFILE.github, '_blank', 'noopener');
      return <>→ {link(PROFILE.github, PROFILE.github)}</>;
    case 'linkedin':
      window.open(PROFILE.linkedin, '_blank', 'noopener');
      return <>→ {link(PROFILE.linkedin, PROFILE.linkedin)}</>;
    case 'projects':
      return (
        <div className="whitespace-pre">
          <div className="text-term-dim">NAME            READY   STATUS</div>
          {PROJECTS.map(p => (
            <div key={p.name}>
              {link(p.github, p.name)}
              {' '.repeat(16 - p.name.length)}
              {`${p.replicas}/${p.replicas}`.padEnd(8)}
              <span className="text-term-green">Running</span>
            </div>
          ))}
        </div>
      );
    case 'skills':
      return (
        <div className="whitespace-pre">
          <div className="text-term-dim">NAME               STATUS   PODS</div>
          {NAMESPACES.map(n => (
            <div key={n.name}>
              {n.name.padEnd(19)}
              <span className="text-term-green">Active</span>   {n.pods.length}
            </div>
          ))}
        </div>
      );
    case 'kubectl':
      if (args[0] === 'get' && args[1]?.startsWith('pod')) return run('skills');
      if (args[0] === 'get' && args[1]?.startsWith('deploy')) return run('projects');
      return `error: try "kubectl get pods" or "kubectl get deploy"`;
    case 'ls':
      return (
        <span>
          <span className="text-term-blue">projects/</span> <span className="text-term-blue">skills/</span> README.md{' '}
          resume.pdf
        </span>
      );
    case 'sudo':
      return (
        <span className="text-term-red">
          {PROFILE.user} is not in the sudoers file. This incident will be reported.
        </span>
      );
    case 'rm':
      return <span className="text-term-amber">nice try. PodDisruptionBudget says no.</span>;
    case 'uname':
      return 'Linux rhel9 5.14.0-427.el9.x86_64 #1 SMP x86_64 GNU/Linux';
    case 'exit':
      return 'logout — but the pod restarts. restartPolicy: Always';
    case 'clear':
      return 'clear';
    default:
      return <span className="text-term-red">bash: {bin}: command not found — try &apos;help&apos;</span>;
  }
}

export default function Shell() {
  const [lines, setLines] = useState<Line[]>([
    { kind: 'out', node: <span className="text-term-dim">Interactive shell. Type &apos;help&apos; to get started.</span> },
  ]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const submit = (raw: string) => {
    const out = run(raw);
    if (out === 'clear') {
      setLines([]);
    } else {
      setLines(l => [
        ...l,
        { kind: 'in', node: raw },
        ...(out !== null ? [{ kind: 'out' as const, node: out }] : []),
      ]);
    }
    if (raw.trim()) setHistory(h => [raw, ...h].slice(0, 50));
    setHIdx(-1);
    setValue('');
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      submit(value);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      if (history[i] !== undefined) {
        setHIdx(i);
        setValue(history[i]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(Math.max(i, -1));
      setValue(i >= 0 ? history[i] : '');
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = HELP.flatMap(([c]) => c.split(' / ')).find(c => c.startsWith(value) && value);
      if (match) setValue(match);
    }
  };

  return (
    <div
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
      className="h-[320px] cursor-text overflow-y-auto text-[12.5px]"
    >
      {lines.map((l, i) =>
        l.kind === 'in' ? (
          <Prompt key={i} cmd={l.node} />
        ) : (
          <div key={i} className="mb-2 overflow-x-auto text-term-text/90">
            {l.node}
          </div>
        ),
      )}
      <label className="flex items-center">
        <span className="sr-only">Shell command</span>
        <span className="shrink-0">
          <Prompt />
        </span>
        <input
          ref={inputRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          className="ml-1 min-w-0 flex-1 bg-transparent text-term-text caret-term-green outline-none"
        />
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        {['help', 'contact', 'projects', 'resume'].map(c => (
          <button
            key={c}
            type="button"
            onClick={e => {
              e.stopPropagation();
              submit(c);
            }}
            className="rounded border border-term-line px-2 py-0.5 text-[11px] text-term-dim transition hover:border-term-green/40 hover:text-term-green"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
