import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '72vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '8rem 1.5rem 5rem',
        backgroundColor: '#FDF0D5',
        gap: '1.25rem',
      }}
    >
      <span className="eyebrow eyebrow--center">404</span>
      <h1
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
          fontWeight: 400,
          lineHeight: 1.08,
        }}
      >
        This Table Could Not Be <em>Found.</em>
      </h1>
      <p style={{ maxWidth: '46ch', color: 'var(--ink-soft)' }}>
        The page you requested may have moved. Return to Café Nova’s home or explore
        our official dining catalogue.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" className="btn btn--primary">
          <span>Return Home</span>
          <ArrowRight size={14} strokeWidth={1.6} />
        </Link>
        <Link href="/menu" className="btn btn--outline-dark">
          <span>Explore Menu</span>
        </Link>
      </div>
    </section>
  );
}
