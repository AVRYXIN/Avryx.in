import '@/components/Booking.css'; // same panel as the "request is in" screen
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Footer from '@/components/Footer';

export const metadata = { title: 'Page not found — Avryx' };

export default function NotFound() {
  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="page book-page">
        <PageHeader />
        <main className="book">
          <div className="book-shell book-done">
            <h1>This page isn&apos;t here.</h1>
            <p>The link may be old or mistyped. Everything we do is on the home page.</p>
            <Link href="/" className="btn-primary">Go to home</Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
