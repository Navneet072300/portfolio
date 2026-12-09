import React from 'react';
import { PROFILE } from './data';

/** A terminal window: title bar with traffic lights + body. */
export function TermWindow({
  title,
  children,
  className = '',
  bodyClassName = '',
  right,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  right?: React.ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-term-line bg-term-panel/90 shadow-[0_0_0_1px_rgba(0,0,0,0.4),0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-sm ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-term-line bg-term-raised/80 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <span className="flex-1 truncate text-center font-mono text-[11px] text-term-dim">{title}</span>
        <span className="font-mono text-[10px] text-term-faint">{right}</span>
      </div>
      <div className={`p-4 font-mono text-[13px] leading-relaxed sm:p-5 ${bodyClassName}`}>{children}</div>
    </div>
  );
}

/** The RHEL-style bash prompt: [navneet@rhel9 ~]$ */
export function Prompt({ path = '~', cmd }: { path?: string; cmd?: React.ReactNode }) {
  return (
    <div className="break-words">
      <span className="text-term-dim">[</span>
      <span className="text-term-green">{PROFILE.user}</span>
      <span className="text-term-dim">@</span>
      <span className="text-term-red">{PROFILE.host}</span>
      <span className="text-term-blue"> {path}</span>
      <span className="text-term-dim">]$ </span>
      {cmd !== undefined && <span className="text-term-text">{cmd}</span>}
    </div>
  );
}

/** Section wrapper: a numbered "window" heading + the command that "renders" it. */
export function Section({
  id,
  index,
  name,
  command,
  children,
}: {
  id: string;
  index: number;
  name: string;
  command: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="mb-10">
        <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-term-dim">
          <span className="text-term-green">{String(index).padStart(2, '0')}</span>
          <span className="h-px w-8 bg-term-line" />
          <span>{name}</span>
        </div>
        <div className="font-mono text-sm sm:text-base">
          <Prompt cmd={command} />
        </div>
      </div>
      {children}
    </section>
  );
}

export function StatusDot({ color = 'green', pulse = true }: { color?: 'green' | 'amber' | 'blue' | 'red'; pulse?: boolean }) {
  const c = {
    green: 'bg-term-green shadow-[0_0_8px_rgba(74,222,128,0.7)]',
    amber: 'bg-term-amber shadow-[0_0_8px_rgba(251,191,36,0.7)]',
    blue: 'bg-term-blue shadow-[0_0_8px_rgba(91,141,239,0.7)]',
    red: 'bg-term-red shadow-[0_0_8px_rgba(238,0,0,0.7)]',
  }[color];
  return <span className={`inline-block h-2 w-2 shrink-0 rounded-full ${c} ${pulse ? 'animate-pulsedot' : ''}`} />;
}

/** The Kubernetes helm-wheel logo, simplified. */
export function K8sWheel({ className = '' }: { className?: string }) {
  const spokes = Array.from({ length: 7 }, (_, i) => (i * 360) / 7);
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <polygon
        points="50,4 86,21 95,60 70,92 30,92 5,60 14,21"
        fill="#326ce5"
        stroke="#fff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <g stroke="#fff" strokeWidth="4.5" strokeLinecap="round" fill="none">
        <circle cx="50" cy="52" r="20" />
        {spokes.map(a => (
          <line
            key={a}
            x1="50"
            y1="52"
            x2={50 + Math.sin((a * Math.PI) / 180) * 30}
            y2={52 - Math.cos((a * Math.PI) / 180) * 30}
          />
        ))}
      </g>
      <circle cx="50" cy="52" r="6" fill="#fff" />
    </svg>
  );
}
