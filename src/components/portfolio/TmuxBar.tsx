'use client';

import React, { useEffect, useState } from 'react';
import { SECTIONS } from './data';

/** tmux-style status bar, fixed to the bottom; each "window" is a section link. */
export default function TmuxBar() {
  const [active, setActive] = useState<string>('home');
  const [clock, setClock] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current: string = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const fmt = () =>
      setClock(
        new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }),
      );
    fmt();
    const t = setInterval(fmt, 15000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(t);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-50 flex h-8 items-stretch border-t border-term-line bg-[#0a0d12]/95 font-mono text-[11px] backdrop-blur"
    >
      <span className="flex items-center bg-term-green px-3 font-semibold text-black">[portfolio]</span>
      <ul className="flex flex-1 items-stretch overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SECTIONS.map((s, i) => {
          const on = active === s.id;
          return (
            <li key={s.id} className="flex">
              <a
                href={`#${s.id}`}
                aria-current={on ? 'true' : undefined}
                className={`flex items-center whitespace-nowrap px-3 transition-colors ${
                  on ? 'bg-term-raised text-term-green' : 'text-term-dim hover:text-term-text'
                }`}
              >
                {i}:{s.label}
                <span className={on ? 'text-term-green' : 'text-transparent'}>*</span>
              </a>
            </li>
          );
        })}
      </ul>
      <span className="hidden items-center gap-3 px-3 text-term-dim md:flex">
        <span>
          ctx:<span className="text-term-blue">prod-ap-south-1</span>
        </span>
        <span className="text-term-faint">│</span>
        <span>ns:default</span>
        <span className="text-term-faint">│</span>
        <span className="text-term-text">{clock} IST</span>
      </span>
    </nav>
  );
}
