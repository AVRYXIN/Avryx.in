import PageHeader from '@/components/PageHeader';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Book a meeting — Avryx',
  description: 'Pick a day and time to talk with Avryx about your website, app, automation or ads.',
  alternates: { canonical: '/book' },
};

export default function BookPage() {
  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="page book-page">
        <PageHeader />
        <Booking />
        <Footer />
      </div>
    </>
  );
}
