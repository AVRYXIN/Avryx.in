import Image from 'next/image';
import Reveal from './Reveal';
import { SERVICES } from '@/lib/content';

export default function Services() {
  return (
    <>
      <section className="section-intro" id="service">
        <Reveal className="eyebrow" index={0}>What <span>&middot;</span> We <span>&middot;</span> Offer</Reveal>
        <Reveal as="h2" index={1}>Everything, wired together.</Reveal>
        <Reveal as="p" className="sub" index={2}>Every service below plugs into the same pipeline — built to take a business from first click to closed deal.</Reveal>
      </section>

      <section className="services-grid">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} className="service-card" index={i % 3}>
            <div className="service-photo">
              <Image
                src={`/Images/${s.img}`}
                alt={s.title}
                width={640}
                height={480}
                sizes="(max-width: 620px) 100vw, (max-width: 980px) 50vw, 33vw"
              />
            </div>
            <div className="service-body">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}
