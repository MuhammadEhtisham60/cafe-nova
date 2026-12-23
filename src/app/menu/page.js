import { Suspense } from 'react';
import MenuClient from '@/components/MenuClient';

export const metadata = {
  title: 'Official Menu',
  description:
    'Explore Café Nova’s complete official menu featuring Beef Steak, Continental, Chinese, Rice & Noodles, Pasta, Pizza, Burgers & Sandwiches, Tandoor, Salads, Desserts, Espresso & Cold Bar.',
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#FDF0D5',
            fontFamily: 'Cinzel, serif',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            fontSize: '0.75rem',
          }}
        >
          Loading Official Menu…
        </div>
      }
    >
      <MenuClient />
    </Suspense>
  );
}
