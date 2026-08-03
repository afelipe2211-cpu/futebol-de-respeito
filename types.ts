export type Game = {
  id: string;
  title: string;
  location: string;
  starts_at: string;
  price_cents: number;
  capacity: number;
  status: 'open' | 'closed' | 'cancelled';
};

export type Booking = {
  id: string;
  player_name: string;
  phone: string;
  status: 'pending' | 'paid' | 'waitlist' | 'refunded' | 'cancelled';
  created_at: string;
};
