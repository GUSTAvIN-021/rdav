-- =============================================================
-- RDAV — estrutura do banco de dados (Supabase)
-- Cole tudo no SQL Editor do Supabase e clique em "Run".
-- Pode rodar de novo sem problema.
-- =============================================================

-- Pedidos feitos pelo site
create table if not exists public.orders (
  id           uuid primary key default gen_random_uuid(),
  order_number text not null unique check (char_length(order_number) <= 20),
  nome         text not null check (char_length(nome) between 3 and 120),
  whatsapp     text not null check (char_length(whatsapp) between 10 and 20),
  observacao   text check (char_length(observacao) <= 500),
  items        jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 50),
  total        numeric(10,2) not null check (total >= 0),
  status       text not null default 'novo'
               check (status in ('novo', 'pago', 'entregue', 'cancelado')),
  created_at   timestamptz not null default now()
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- E-mails de quem pode ver e gerenciar os pedidos (a liderança)
create table if not exists public.admins (
  email text primary key
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(auth.jwt() ->> 'email')
  );
$$;

-- Segurança: ninguém acessa nada, exceto o que as regras abaixo liberam
alter table public.orders enable row level security;
alter table public.admins enable row level security;

drop policy if exists "visitantes podem criar pedidos" on public.orders;
create policy "visitantes podem criar pedidos"
  on public.orders for insert
  to anon, authenticated
  with check (status = 'novo');

drop policy if exists "admins veem pedidos" on public.orders;
create policy "admins veem pedidos"
  on public.orders for select
  to authenticated
  using (public.is_admin());

drop policy if exists "admins atualizam pedidos" on public.orders;
create policy "admins atualizam pedidos"
  on public.orders for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- A tabela admins não tem regras: só dá para editar pelo painel do Supabase.

-- =============================================================
-- DEPOIS DE RODAR: troque o e-mail abaixo pelo seu e rode só esta linha
-- (repita para cada pessoa da liderança que vai acessar o painel)
-- =============================================================
-- insert into public.admins (email) values ('seu-email@exemplo.com');
