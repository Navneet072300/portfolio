import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Boot from './Boot';
import Hero from './Hero';
import TmuxBar from './TmuxBar';
import Shell from './Shell';
import { About, Experience, OpenSource, Projects, Skills } from './Sections';
import { Section, TermWindow } from './ui';
import { PROFILE } from './data';

function Contact() {
  return (
    <Section id="contact" index={6} name="contact" command={`ssh ${PROFILE.user}@hire.me`}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        <div>
          <h2 className="mb-4 text-3xl font-light tracking-tight text-[#f0f0f0] sm:text-4xl">
            Let&apos;s keep things <span className="text-term-green">running</span>.
          </h2>
          <p className="mb-8 max-w-md text-[15px] leading-7 text-term-text/75">
            Open to SRE, platform and DevOps roles, and to conversations about Kubernetes, GitOps and reliability.
            Use the shell, or the plain links below.
          </p>
          <div className="flex flex-col gap-2 font-mono text-[13px]">
            {[
              { href: `mailto:${PROFILE.email}`, icon: <Mail size={14} />, text: PROFILE.email },
              { href: PROFILE.github, icon: <FaGithub size={14} />, text: `github.com/${PROFILE.githubHandle}` },
              { href: PROFILE.linkedin, icon: <FaLinkedin size={14} />, text: 'linkedin.com/in/navneet-shahi' },
            ].map(l => (
              <a
                key={l.href}
                href={l.href}
                target={l.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-3 text-term-dim transition hover:text-term-green"
              >
                {l.icon}
                {l.text}
              </a>
            ))}
          </div>
        </div>

        <TermWindow title={`ssh ${PROFILE.user}@hire.me — interactive`} right="bash">
          <Shell />
        </TermWindow>
      </div>
    </Section>
  );
}

export default function Portfolio() {
  return (
    <div className="scanlines relative min-h-screen bg-term-bg pb-8 text-term-text">
      <Boot />
      <Hero />
      <main>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <OpenSource />
        <Contact />
      </main>
      <footer className="border-t border-term-line px-5 py-8 text-center font-mono text-[11px] text-term-faint">
        <p>
          <span className="text-term-dim">$</span> echo $? <span className="text-term-green">0</span> · built by{' '}
          {PROFILE.name.toLowerCase()} · {new Date().getFullYear()}
        </p>
      </footer>
      <TmuxBar />
    </div>
  );
}
