import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { PageHero, Cta, Head } from '../components/Ui';
import { PROJECTS } from '../data/site';
import { p } from '../data/images';

export default function Projects() {
  return (
    <>
      <Seo title="Projects" path="/projects" description="Completed TEDAC projects: Ogini Flow Station tank project, Ughelli East gaslift compressor package and Oghara LACT unit installation." />
      <PageHero crumb={[['Projects']]} title="Work delivered in the field" text="Recent projects across civil and foundation works, equipment installation and commissioning." image={p('projects-hero')} />
      <section className="py-24">
        <div className="wrap">
          <Head label="Completed projects" title="Three projects, delivered in 2025 and 2026" />
          <div className="space-y-24">
            {PROJECTS.map((pr, i) => (
              <article key={pr.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link to={`/projects/${pr.slug}`} className={`brk block ${i % 2 ? 'lg:order-2' : ''}`}><img src={pr.cover} alt={pr.short} loading="lazy" className="cut aspect-[4/3] w-full object-cover" /></Link>
                <div>
                  <p className="font-mono text-xs text-gold-deep">{pr.type} · {pr.year}</p>
                  <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{pr.short}</h2>
                  <p className="mt-2 text-sm font-semibold text-slate-500">{pr.place}</p>
                  <p className="mt-5 text-lg leading-relaxed text-slate-600">{pr.summary}</p>
                  <Link to={`/projects/${pr.slug}`} className="btn-navy mt-8">View project and photos</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Have a similar scope in mind?" />
    </>
  );
}
