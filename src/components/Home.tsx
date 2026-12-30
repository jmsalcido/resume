import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import developer from '../data/developer';

const { email, github, linkedin } = developer.contact;
const links = [
  ['Email', `mailto:${email}`],
  ['GitHub', `https://github.com/${github}`],
  ['LinkedIn', `https://linkedin.com/in/${linkedin}`],
];

export default function Home() {
  return (
    <div className="coast">
      <title>Jose Salcido</title>
      <header className="flex items-center justify-between">
        <span className="font-display text-3xl font-semibold tracking-tight">JS<span className="text-[var(--accent-orange)]">.</span></span>
        <nav aria-label="Main" className="flex items-center gap-6">
          <a href="https://blog.otfusion.org/">Blog <ArrowUpRight size={18} aria-hidden="true" /></a>
          <Link to="/resume">Résumé <ArrowRight size={18} aria-hidden="true" /></Link>
        </nav>
      </header>
      <main className="coast-intro animate-fade-up">
        <p className="flex items-center gap-4 font-mono text-xs tracking-wider text-[var(--accent-sand)]">
          <span className="rule-accent" /> Hermosillo, Mexico
        </p>
        <h1 className="font-display my-6 leading-tight tracking-tight">Jose Salcido</h1>
        <p className="max-w-[38ch] text-lg leading-relaxed">
          I write software and roast coffee at Culto al Perro Café. This is where I try things out and share what I’m working on.
        </p>
        <nav aria-label="Contact" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {links.map(([label, href]) => (
            <a key={label} href={href}>{label} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
          ))}
        </nav>
      </main>
    </div>
  );
}
