create extension if not exists "pgcrypto";
create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  title text not null default 'Futebol de Respeito',
  location text not null,
  starts_at timestamptz not null,
  price_cents integer not null check (price_cents > 0),
  capacity integer not null check (capacity > 0),
  status text not null default 'open' check (status in ('open','closed','cancelled')),
  created_at timestamptz not null default now()
);
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games(id) on delete cascade,
  player_name text not null,
  phone text not null,
  status text not null default 'pending' check (status in ('pending','paid','waitlist','refunded','cancelled')),
  stripe_checkout_session_id text unique,
  stripe_payment_intent_id text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists bookings_game_status_idx on public.bookings(game_id,status);
alter table public.games enable row level security;
alter table public.bookings enable row level security;
-- A aplicação usa somente a service role no servidor; nenhuma tabela é aberta diretamente ao navegador.
insert into public.games (title,location,starts_at,price_cents,capacity,status)
values ('Futebol de Respeito','Porto — altere o campo no Supabase', now() + interval '7 days',500,15,'open');
