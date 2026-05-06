-- ১. অর্ডার টেবিল তৈরি করা
create table if not exists orders (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,
  total_amount numeric not null,
  status text default 'pending',
  payment_status text default 'pending',
  items jsonb not null
);

-- ২. পারমিশন সেট করা (RLS)
alter table orders enable row level security;

-- সবাই যাতে অর্ডার করতে পারে
do $$ 
begin
  if not exists (select from pg_policies where policyname = 'Allow public insert orders' and tablename = 'orders') then
    create policy "Allow public insert orders" on orders for insert with check (true);
  end if;

  if not exists (select from pg_policies where policyname = 'Allow public read orders' and tablename = 'orders') then
    create policy "Allow public read orders" on orders for select using (true);
  end if;
end $$;
