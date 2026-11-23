import Intro from '@/components/Intro';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Strip from '@/components/Strip';
import Services from '@/components/Services';
import Work from '@/components/Work';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Intro />
      <div className="grid-backdrop" />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="page">
        <Header />
        <Hero />
        <Strip />
        <Services />
        <Work />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
