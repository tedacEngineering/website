import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import Seo from '../components/Seo';
import Lightbox from '../components/Lightbox';
import { PageHero, ProjectCard, Cta } from '../components/Ui';
import { PROJECTS } from '../data/site';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [open, setOpen] = useState(null);
  const pr = PROJECTS.find((x) => x.slug === slug);
  if (!pr) return <NotFound />;
  const facts = [['Status', pr.status], ['Completed', pr.year], ['Location', pr.place], ['Work type', pr.type]];
  return (
    <>
      <Seo title={pr.short} path={`/projects/${pr.slug}`} description={pr.summary} image={pr.cover} />
      <PageHero crumb={[['Projects', '/projects'], [pr.short]]} title={pr.short} text={pr.summary} image={pr.cover} />
      <section className="border-b border-slate-200 bg-sheet">
        <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([a, b]) => <div key={a} className="border-b border-slate-200 py-6 sm:pr-6 lg:border-b-0"><p className="font-mono text-xs text-slate-500">{a}</p><p className="mt-1 font-bold">{b}</p></div>)}
        </div>
      </section>
      <section className="py-20">
        <div className="wrap grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold">Project overview</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">{pr.overview}</p>
            <p className="mt-6 text-sm font-semibold text-slate-500">{pr.title}</p>
          </div>
          <div className="lg:col-span-2">
            <div className="cut bg-navy p-8 text-white">
              <h3 className="text-xl font-bold">Technical highlights</h3>
              <ul className="mt-5 space-y-4">{pr.highlights.map((h) => <li key={h} className="flex gap-3 text-sm leading-relaxed"><Check size={18} className="mt-0.5 shrink-0 text-gold" />{h}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-sheet py-20">
        <div className="wrap">
          <h2 className="mb-10 text-3xl font-bold">Photo gallery</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {pr.gallery.map((g, i) => (
              <button key={g.src} onClick={() => setOpen(i)} className="group relative block aspect-[4/3] overflow-hidden bg-navy" aria-label={`Open photo ${i + 1}`}>
                <img src={g.thumb} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </button>
            ))}
          </div>
        </div>
      </section>
      <Lightbox items={pr.gallery} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      <section className="py-20">
        <div className="wrap">
          <h2 className="mb-10 text-3xl font-bold">More projects</h2>
          <div className="grid gap-6 md:grid-cols-2">{PROJECTS.filter((x) => x.slug !== slug).map((x) => <ProjectCard key={x.slug} pr={x} />)}</div>
          <Link to="/projects" className="btn-navy mt-10">All projects</Link>
        </div>
      </section>
      <Cta />
    </>
  );
}
