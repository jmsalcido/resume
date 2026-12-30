import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import developer from '../data/developer';
import resume from '../data/resume';

const { email, linkedin, github } = developer.contact;

export default function Resume() {
  const { hash } = useLocation();
  useEffect(() => {
    document.getElementById(hash.slice(1) || 'resume')?.scrollIntoView();
  }, [hash]);

  return (
    <div id="resume" className="relative bg-[#052c49]">
      <title>Jose Salcido — Résumé</title>
      <div className="coast resume-cover">
        <header className="flex items-center justify-between">
          <Link to="/" aria-label="Home" className="font-display text-3xl">JS<span className="-ml-2 text-[var(--accent-orange)]">.</span></Link>
          <Link to="/"><ArrowLeft size={18} aria-hidden="true" /> Home</Link>
        </header>
        <div className="coast-intro animate-fade-up">
          <p className="flex items-center gap-4 font-mono text-xs tracking-wider text-[var(--accent-sand)]">
            <span className="rule-accent" /> Résumé · Hermosillo, Mexico
          </p>
          <h1 className="font-display my-6 leading-tight tracking-tight">{developer.profile.name}</h1>
          <p className="max-w-[40ch] text-lg leading-relaxed">{developer.profile.tagline}</p>
          <nav aria-label="Résumé sections" className="mt-8 flex flex-wrap gap-6 text-sm">
            {['Experience', 'Skills', 'Ventures', 'Contact'].map(label => (
              <a key={label} href={'#' + label.toLowerCase()}>{label}<ArrowDown size={14} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
      </div>
      <main className="resume-body mx-auto max-w-5xl px-[7vw] pb-24 lg:px-12">
        <section id="experience">
          <h2>Experience</h2>
          <p className="max-w-[68ch] text-lg leading-8">{resume.summary}</p>
          {[...resume.leadership, ...resume.softwareTimeline].map(job => (
            <article key={job.company + job.time}>
              <div className="font-mono text-xs leading-6 text-[var(--text-muted)]">
                <div className="text-[var(--accent-sand)]">{job.time}</div>
                {job.location}
              </div>
              <div>
                <h3 className="font-display text-2xl">{job.company}</h3>
                <p className="mt-2 font-medium">{job.position}</p>
                <div className="mt-4 space-y-3 leading-7 text-[var(--text-muted)]">
                  <ReactMarkdown>{job.description}</ReactMarkdown>
                  {job.description_extra && <ReactMarkdown>{job.description_extra}</ReactMarkdown>}
                  {job.technologies && <p className="font-mono text-xs leading-6 text-[var(--accent-sand)]">{job.technologies.join(' · ')}</p>}
                </div>
              </div>
            </article>
          ))}
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {resume.skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
          {([
            ['Highlights', resume.highlights],
            ['Languages', developer.languages.map(lang => lang.name + ' (' + lang.level + ')')],
            ['Interests', [developer.interests.join(' · ')]],
          ] as const).map(([title, items]) => (
            <article key={title}>
              <h3 className="font-display text-2xl">{title}</h3>
              <div className="space-y-3 leading-7 text-[var(--text-muted)]">
                {items.map(item => <p key={item}>{item}</p>)}
              </div>
            </article>
          ))}
        </section>
        <section id="ventures">
          <h2>Ventures &amp; community</h2>
          {resume.ventures.map(item => (
            <article key={item.name}>
              <h3><a href={item.url}>{item.name} <ArrowUpRight size={16} /></a></h3>
              <p className="leading-7 text-[var(--text-muted)]">{item.description}</p>
            </article>
          ))}
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <div className="flex flex-wrap gap-6">
            <a href={`mailto:${email}`}>{email} <ArrowUpRight size={16} /></a>
            <a href={`https://github.com/${github}`}>GitHub <ArrowUpRight size={16} /></a>
            <a href={`https://linkedin.com/in/${linkedin}`}>LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </section>
      </main>
    </div>
  );
}
