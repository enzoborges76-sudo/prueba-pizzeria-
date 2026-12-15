-- 1) Crear la tabla
create table public.pedidos (
  id       bigint generated always as identity primary key,
  creado   timestamptz not null default now(),
  nombre   text not null check (char_length(nombre) between 1 and 60),
  gusto    text not null check (char_length(gusto) <= 30),
  cantidad int  not null check (cantidad between 1 and 20)
);

-- 2) Activar la seguridad por filas (RLS)
alter table public.pedidos enable row level security;
revoke all on public.pedidos from anon, authenticated;

-- 3) Cualquiera puede ENVIAR un pedido
grant insert (nombre, gusto, cantidad) on public.pedidos to anon, authenticated;
create policy "enviar_pedido" on public.pedidos
  for insert to anon, authenticated with check (true);

-- 4) Solo con usuario y contraseña se pueden VER
grant select on public.pedidos to authenticated;
create policy "ver_pedidos" on public.pedidos
  for select to authenticated using (true);
