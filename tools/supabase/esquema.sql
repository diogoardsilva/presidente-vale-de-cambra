-- Presidente VDC: jogos gravados, salas online e apagar conta
create table if not exists public.documentos (
  caminho text primary key,
  dados jsonb not null,
  dono uuid references auth.users(id) on delete cascade,
  atualizado timestamptz not null default now(),
  constraint tamanho check (octet_length(dados::text) < 800000)
);
alter table public.documentos enable row level security;
grant select, insert, update, delete on public.documentos to authenticated;
revoke all on public.documentos from anon;

-- cada pessoa só vê e mexe nos seus jogos; as salas online são partilhadas por quem tem conta
drop policy if exists ler on public.documentos;
create policy ler on public.documentos for select to authenticated
  using (caminho like 'data/users/' || auth.uid()::text || '/%' or caminho like 'salas/%');
drop policy if exists criar on public.documentos;
create policy criar on public.documentos for insert to authenticated
  with check ((caminho like 'data/users/' || auth.uid()::text || '/%' or caminho like 'salas/%') and dono = auth.uid());
drop policy if exists mudar on public.documentos;
create policy mudar on public.documentos for update to authenticated
  using (caminho like 'data/users/' || auth.uid()::text || '/%' or caminho like 'salas/%')
  with check ((caminho like 'data/users/' || auth.uid()::text || '/%' or caminho like 'salas/%') and dono = auth.uid());
drop policy if exists apagar on public.documentos;
create policy apagar on public.documentos for delete to authenticated
  using (caminho like 'data/users/' || auth.uid()::text || '/%' or (caminho like 'salas/%' and dono = auth.uid()));

-- avisos em tempo real para quem vê uma sala online
do $$ begin
  alter publication supabase_realtime add table public.documentos;
exception when duplicate_object then null; end $$;

-- apagar a própria conta e tudo o que lhe pertence
create or replace function public.apagar_a_minha_conta() returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'sem sessão'; end if;
  delete from public.documentos where dono = auth.uid() or caminho like 'data/users/' || auth.uid()::text || '/%';
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.apagar_a_minha_conta() from public, anon;
grant execute on function public.apagar_a_minha_conta() to authenticated;
