import Link from 'next/link';

// Root-level fallback for unmatched paths (outside the [locale] segment).
export default function NotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FBF7F0',
          color: '#493219',
          fontFamily: 'Georgia, serif',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <h1 style={{ fontSize: '4rem', margin: 0 }}>404</h1>
        <p style={{ marginTop: '1rem', color: '#A8884C' }}>
          This page could not be found.
        </p>
        <Link
          href="/en"
          style={{
            marginTop: '1.5rem',
            padding: '0.75rem 1.75rem',
            borderRadius: '9999px',
            background: '#493219',
            color: '#FBF7F0',
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
      </body>
    </html>
  );
}
