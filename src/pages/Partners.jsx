import Seo from '../components/Seo';
import { Head, PageHero, PartnerCard, LogoWall, Cta } from '../components/Ui';
import { PARTNERS } from '../data/site';
import { p } from '../data/images';

export default function Partners() {
  return (
    <>
      <Seo title="Clients and partners" path="/partners" description="The project partners TEDAC collaborates with and the energy companies it serves indirectly." />
      <PageHero crumb={[['Clients & partners']]} title="Strong relationships, stronger delivery" text="Established Nigerian organisations whose expertise complements ours, and the leading names we serve." image={p('partners-hero')} />
      <section className="py-24">
        <div className="wrap">
          <Head label="Our project partners" title="Complementary expertise for every assignment" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{PARTNERS.map((pt) => <PartnerCard key={pt.name} pt={pt} />)}</div>
        </div>
      </section>
      <section className="bg-sheet py-24">
        <div className="wrap">
          <Head label="Our indirect clients" title="Trusted across Nigerian energy" />
          <LogoWall />
        </div>
      </section>
      <Cta title="Interested in partnering with TEDAC?" text="We welcome enquiries, partnerships and opportunities to work together." />
    </>
  );
}
