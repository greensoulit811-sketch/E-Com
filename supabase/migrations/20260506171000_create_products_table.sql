-- ১. প্রোডাক্ট টেবিল তৈরি করা
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  price numeric not null,
  old_price numeric,
  image text,
  sold_count integer default 0,
  rating numeric default 5
);

-- ২. পারমিশন সেট করা (RLS)
alter table products enable row level security;

-- সবাই যাতে প্রোডাক্ট দেখতে পারে
do $$ 
begin
  if not exists (select from pg_policies where policyname = 'Allow public read' and tablename = 'products') then
    create policy "Allow public read" on products for select using (true);
  end if;

  if not exists (select from pg_policies where policyname = 'Allow public insert' and tablename = 'products') then
    create policy "Allow public insert" on products for insert with check (true);
  end if;

  if not exists (select from pg_policies where policyname = 'Allow public delete' and tablename = 'products') then
    create policy "Allow public delete" on products for delete using (true);
  end if;
end $$;
