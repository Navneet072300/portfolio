'use client';

import React, { useEffect, useState } from 'react';
import { Mail, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import BinaryTree from './BinaryTree';
import { PROFILE } from './data';
import { Prompt, TermWindow, StatusDot } from './ui';

/** kubectl-style age since the first production role (Jun 2025). */
function Age() {
  const days = Math.max(0, Math.floor((Date.now() - Date.UTC(2025, 5, 1)) / 86_400_000));
  const txt = days >= 730 ? `${Math.floor(days / 365)}y${days % 365}d` : `${days}d`;
  return <span suppressHydrationWarning>{txt}</span>;
}

type Step = { cmd: string; out: React.ReactNode };

const SCRIPT: Step[] = [
  { cmd: 'whoami', out: <span className="text-term-text">navneet-shahi</span> },
  { cmd: 'cat /etc/role', out: <span className="text-term-amber">{PROFILE.role}</span> },
  {
    cmd: 'kubectl get node navneet',
    out: (
      <div className="overflow-x-auto whitespace-pre text-[12px]">
        <div className="text-term-dim">NAME      STATUS   ROLES                    AGE    VERSION</div>
        <div>
          navneet   <span className="text-term-green">Ready</span>    devops,platform,gitops   <Age />   v1.31
        </div>
      </div>
    ),
  },
];

/** Types each command, then reveals its output. */
function useTypedScript(steps: Step[]) {
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(steps.length);
      setDone(true);
      return;
    }
    let s = 0;
    let c = 0;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      if (s >= steps.length) {
        setDone(true);
        return;
      }
      if (c < steps[s].cmd.length) {
        c += 1;
        setChars(c);
        t = setTimeout(next, 45 + Math.random() * 55);
      } else {
        s += 1;
        c = 0;
        setStep(s);
        setChars(0);
        t = setTimeout(next, 500);
      }
    };
    // If the boot screen is up, start typing once it finishes.
    const start = () => {
      t = setTimeout(next, 500);
    };
    const check = setTimeout(() => {
      if (document.documentElement.dataset.booting === '1') window.addEventListener('boot:done', start, { once: true });
      else start();
    }, 0);
    return () => {
      clearTimeout(check);
      clearTimeout(t);
      window.removeEventListener('boot:done', start);
    };
  }, [steps]);

  return { step, chars, done };
}

export default function Hero() {
  const { step, chars, done } = useTypedScript(SCRIPT);

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <BinaryTree />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-term-bg to-transparent"
        aria-hidden
      />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center px-5 pb-24 pt-16 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-term-line bg-term-panel/80 px-3 py-1 font-mono text-[11px] text-term-dim backdrop-blur">
          <StatusDot />
          <span>
            node/<span className="text-term-text">navneet</span> · Ready · open to DevOps / platform roles
          </span>
        </div>

        <h1 className="mb-3 text-[clamp(42px,8.5vw,88px)] font-light leading-[1.02] tracking-[-0.03em] text-[#f0f0f0] [text-shadow:0_0_40px_rgba(7,9,12,0.95),0_0_80px_rgba(7,9,12,0.8)]">
          {PROFILE.name}
        </h1>
        <p className="mb-10 font-mono text-[clamp(12px,1.6vw,15px)] text-term-dim [text-shadow:0_0_20px_#07090c]">
          <span className="text-term-blue">kubernetes</span> · <span className="text-term-red">rhel</span> ·{' '}
          <span className="text-term-green">gitops</span> · <span className="text-term-amber">observability</span>
        </p>

        <TermWindow
          title={`${PROFILE.user}@${PROFILE.host}: ~ — bash`}
          className="w-full text-left"
          right="80×24"
        >
          <div className="min-h-[218px] space-y-1.5">
            {SCRIPT.map((s, i) => {
              if (i > step) return null;
              const typing = i === step;
              return (
                <div key={s.cmd}>
                  <Prompt
                    cmd={
                      <>
                        {typing ? s.cmd.slice(0, chars) : s.cmd}
                        {typing && !done && (
                          <span className="ml-px inline-block h-[1.05em] w-[0.55em] translate-y-[3px] animate-blink bg-term-green" />
                        )}
                      </>
                    }
                  />
                  {!typing && <div className="mb-2">{s.out}</div>}
                </div>
              );
            })}
            {done && (
              <Prompt
                cmd={<span className="inline-block h-[1.05em] w-[0.55em] translate-y-[3px] animate-blink bg-term-green" />}
              />
            )}
          </div>
        </TermWindow>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-mono text-[12px]">
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-term-green/40 bg-term-green/10 px-4 py-2 text-term-green transition hover:bg-term-green/20"
          >
            <FileText size={13} /> cat resume.pdf
          </a>
          {[
            { href: PROFILE.github, icon: <FaGithub size={14} />, label: 'GitHub' },
            { href: PROFILE.linkedin, icon: <FaLinkedin size={14} />, label: 'LinkedIn' },
            { href: `mailto:${PROFILE.email}`, icon: <Mail size={14} />, label: 'Email' },
          ].map(l => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={l.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-term-line bg-term-panel/70 text-term-dim transition hover:border-term-blue/50 hover:text-term-text"
            >
              {l.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
