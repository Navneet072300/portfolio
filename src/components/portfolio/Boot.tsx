'use client';

import React, { useEffect, useState } from 'react';

const LINES: [string, string][] = [
  ['OK', 'Reached target Local File Systems.'],
  ['OK', 'Started Network Manager.'],
  ['OK', 'Started containerd container runtime.'],
  ['OK', 'Started kubelet: The Kubernetes Node Agent.'],
  ['OK', 'Joined cluster prod-ap-south-1 as node navneet.'],
  ['OK', 'Synced Argo CD application portfolio (Healthy).'],
  ['OK', 'Reached target Multi-User System.'],
];

/** systemd-style boot log, shown once per browser session. Click or press a key to skip. */
export default function Boot() {
  const [visible, setVisible] = useState(true);
  const [shown, setShown] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sessionStorage.getItem('booted') || reduce) {
      setVisible(false);
      return;
    }
    document.documentElement.dataset.booting = '1';
    document.body.style.overflow = 'hidden';
    const release = () => {
      document.body.style.overflow = '';
      delete document.documentElement.dataset.booting;
      window.dispatchEvent(new Event('boot:done'));
    };

    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      sessionStorage.setItem('booted', '1');
      setFading(true);
      timers.push(
        setTimeout(() => {
          setVisible(false);
          release();
        }, 300),
      );
    };
    const tick = () => {
      i += 1;
      setShown(i);
      if (i < LINES.length) timers.push(setTimeout(tick, 110 + Math.random() * 120));
      else timers.push(setTimeout(finish, 450));
    };
    timers.push(setTimeout(tick, 200));

    const skip = () => {
      timers.forEach(clearTimeout);
      finish();
    };
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('pointerdown', skip, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
      if (document.documentElement.dataset.booting) release();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end bg-black p-6 font-mono text-[12px] leading-6 text-term-text transition-opacity duration-300 sm:items-start sm:p-10 sm:text-[13px] ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden
    >
      <div className="w-full max-w-3xl">
        <p className="mb-3 text-term-dim">Red Hat Enterprise Linux 9.4 (Plow) — kernel 5.14.0-427.el9.x86_64</p>
        {LINES.slice(0, shown).map(([s, l]) => (
          <p key={l}>
            <span className="text-term-dim">[</span>
            <span className="text-term-green"> {s} </span>
            <span className="text-term-dim">]</span> {l}
          </p>
        ))}
        {shown >= LINES.length && (
          <p className="mt-3">
            rhel9 login: <span className="text-term-green">navneet</span>
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-term-green" />
          </p>
        )}
        <p className="mt-6 text-[10px] text-term-faint">press any key to skip</p>
      </div>
    </div>
  );
}
