import Loader from '@/components/Loader';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HeroBackdrop from '@/components/HeroBackdrop';
import Strip from '@/components/Strip';
import Services from '@/components/Services';
import Work from '@/components/Work';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <Loader />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="page">
        <Header />
        {/* Each .screen fills the viewport, so the next section only shows on scroll */}
        <div className="screen screen-hero"><HeroBackdrop /><Hero /><Strip /></div>
        <div className="screen"><Services /></div>
        <div className="screen"><Work /></div>
        <div className="screen"><About /></div>
        <div className="screen screen-last"><Contact /><Footer /></div>
      </div>
    </>
  );
}
