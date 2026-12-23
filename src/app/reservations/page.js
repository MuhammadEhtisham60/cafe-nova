import ReservationsClient from '@/components/ReservationsClient';

export const metadata = {
  title: 'Reservations',
  description:
    'Request a table reservation at Café Nova for fine dining, family gatherings, birthdays, anniversaries, or private events.',
};

export default function ReservationsPage() {
  return <ReservationsClient />;
}
