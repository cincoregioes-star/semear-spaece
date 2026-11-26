-- =====================================================================
-- SEMEAR SPAECE — BANCO DE DADOS (Supabase)
-- Rode este arquivo inteiro no Supabase: SQL Editor → New query → Run.
-- Pode ser executado mais de uma vez e também sobre um banco antigo:
-- ele cria o que falta, acrescenta colunas novas e troca as regras de acesso.
--
-- Regras de acesso (LGPD):
--   • Estudantes (sem login) só podem ENVIAR resultados e consultar
--     o próprio código de prova/avaliação por meio de funções seguras.
--   • Ninguém sem login consegue LER resultados, nomes ou listas.
--   • Professores, coordenação e gestão entram com e-mail e senha
--     (Authentication → Users) e precisam estar cadastrados e ativos
--     na tabela usuarios_painel.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. TABELAS
-- ---------------------------------------------------------------------
create table if not exists public.usuarios_painel (
  email text primary key,
  nome text not null,
  perfil text not null default 'professor',          -- professor | coordenador | gestor
  turma_vinculada text not null default 'Todas',     -- ex.: 2º ano, 5º ano, 9º ano, Todas
  componente_vinculado text not null default 'Todos',-- Português | Matemática | Todos
  acesso_geral boolean not null default false,
  ativo boolean not null default true,
  created_at timestamptz not null default now()
);
-- bancos antigos guardavam senha nesta tabela: a coluna é removida
alter table public.usuarios_painel drop column if exists senha;

create table if not exists public.resultados_treinamento (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);
alter table public.resultados_treinamento
  add column if not exists aluno_nome text,
  add column if not exists escola text,
  add column if not exists turma text,
  add column if not exists serie text,
  add column if not exists serie_codigo text,
  add column if not exists componente_curricular text,
  add column if not exists materia text,
  add column if not exists codigo_prova text,
  add column if not exists codigo_avaliacao text,
  add column if not exists codigo_acesso text,
  add column if not exists professor_nome text,
  add column if not exists professor_usuario text,
  add column if not exists professor_perfil text,
  add column if not exists componente_vinculado text,
  add column if not exists avaliacao_unica boolean default false,
  add column if not exists tipo_avaliacao text,
  add column if not exists destinatario_avaliacao text,
  add column if not exists turma_avaliacao text,
  add column if not exists modo text,
  add column if not exists acertos integer default 0,
  add column if not exists erros integer default 0,
  add column if not exists total_questoes integer default 10,
  add column if not exists percentual integer default 0,
  add column if not exists respostas jsonb default '[]'::jsonb,
  add column if not exists habilidades_detalhadas jsonb default '[]'::jsonb,
  add column if not exists habilidades_revisar jsonb default '[]'::jsonb,
  add column if not exists uso_pedagogico_interno boolean default true,
  add column if not exists lgpd_orientacao_confirmada boolean default false,
  add column if not exists ano_letivo text,
  add column if not exists mes_referencia text,
  add column if not exists criado_em_texto text;

create table if not exists public.avaliacoes_criadas (
  codigo text primary key,
  created_at timestamptz not null default now()
);
alter table public.avaliacoes_criadas
  add column if not exists tipo text default 'aluno',
  add column if not exists aluno_nome text,
  add column if not exists destinatario text,
  add column if not exists turma text,
  add column if not exists escola text,
  add column if not exists serie text,
  add column if not exists codigo_prova text,
  add column if not exists professor_nome text,
  add column if not exists professor_usuario text,
  add column if not exists professor_perfil text,
  add column if not exists componente_vinculado text,
  add column if not exists status text default 'liberada',
  add column if not exists finalizado boolean default false;

create table if not exists public.codigos_finalizados (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);
alter table public.codigos_finalizados
  add column if not exists codigo text,
  add column if not exists aluno_nome text,
  add column if not exists escola text,
  add column if not exists turma text,
  add column if not exists codigo_prova text;

create table if not exists public.provas_personalizadas (
  codigo text primary key,
  created_at timestamptz not null default now()
);
alter table public.provas_personalizadas
  add column if not exists titulo text,
  add column if not exists serie text,
  add column if not exists componente text,
  add column if not exists professor_nome text,
  add column if not exists professor_usuario text,
  add column if not exists aluno_nome text,
  add column if not exists turma text,
  add column if not exists escola text,
  add column if not exists questoes jsonb default '[]'::jsonb;

create table if not exists public.banco_icones (
  id uuid primary key default gen_random_uuid(),
  icone text not null,
  nome text not null,
  categoria text default 'geral',
  descricao text,
  ativo boolean default true,
  created_at timestamptz not null default now()
);
create unique index if not exists banco_icones_icone_nome on public.banco_icones (icone, nome);

create index if not exists idx_resultados_created_at on public.resultados_treinamento (created_at desc);
create index if not exists idx_resultados_serie on public.resultados_treinamento (serie_codigo);
create index if not exists idx_resultados_materia on public.resultados_treinamento (materia);
create index if not exists idx_codigos_finalizados_codigo on public.codigos_finalizados (codigo);

-- ---------------------------------------------------------------------
-- 2. QUEM É DA EQUIPE (usado pelas regras abaixo)
-- ---------------------------------------------------------------------
create or replace function public.e_equipe()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.usuarios_painel
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')) and ativo
  );
$$;

-- ---------------------------------------------------------------------
-- 3. REGRAS DE ACESSO (RLS) — apaga as regras antigas e recria
-- ---------------------------------------------------------------------
do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies
           where schemaname = 'public'
             and tablename in ('usuarios_painel','resultados_treinamento','avaliacoes_criadas',
                               'codigos_finalizados','provas_personalizadas','banco_icones')
  loop
    execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

alter table public.usuarios_painel        enable row level security;
alter table public.resultados_treinamento enable row level security;
alter table public.avaliacoes_criadas     enable row level security;
alter table public.codigos_finalizados    enable row level security;
alter table public.provas_personalizadas  enable row level security;
alter table public.banco_icones           enable row level security;

-- usuários: cada pessoa da equipe lê o próprio cadastro
create policy "equipe le o proprio cadastro" on public.usuarios_painel
  for select to authenticated using (lower(email) = lower(coalesce(auth.jwt() ->> 'email','')));

-- resultados: estudante só envia; equipe lê
create policy "estudante envia resultado" on public.resultados_treinamento
  for insert to anon, authenticated with check (true);
create policy "equipe le resultados" on public.resultados_treinamento
  for select to authenticated using (public.e_equipe());
create policy "equipe apaga resultados" on public.resultados_treinamento
  for delete to authenticated using (public.e_equipe());

-- códigos finalizados: estudante registra; equipe lê
create policy "estudante registra finalizacao" on public.codigos_finalizados
  for insert to anon, authenticated with check (true);
create policy "equipe le finalizacoes" on public.codigos_finalizados
  for select to authenticated using (public.e_equipe());

-- avaliações, provas personalizadas e ícones: só a equipe
create policy "equipe gerencia avaliacoes" on public.avaliacoes_criadas
  for all to authenticated using (public.e_equipe()) with check (public.e_equipe());
create policy "equipe gerencia provas" on public.provas_personalizadas
  for all to authenticated using (public.e_equipe()) with check (public.e_equipe());
create policy "equipe gerencia icones" on public.banco_icones
  for all to authenticated using (public.e_equipe()) with check (public.e_equipe());

-- ---------------------------------------------------------------------
-- 4. FUNÇÕES SEGURAS PARA O ESTUDANTE
--    Devolvem somente o registro do código digitado, nunca a lista.
-- ---------------------------------------------------------------------
create or replace function public.buscar_avaliacao(p_codigo text)
returns setof public.avaliacoes_criadas language sql stable security definer set search_path = public as $$
  select * from public.avaliacoes_criadas where upper(codigo) = upper(trim(p_codigo)) limit 1;
$$;

create or replace function public.buscar_prova_personalizada(p_codigo text)
returns setof public.provas_personalizadas language sql stable security definer set search_path = public as $$
  select * from public.provas_personalizadas where upper(codigo) = upper(trim(p_codigo)) limit 1;
$$;

create or replace function public.codigo_finalizado(p_codigo text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.codigos_finalizados where upper(codigo) = upper(trim(p_codigo)))
      or exists (select 1 from public.avaliacoes_criadas where upper(codigo) = upper(trim(p_codigo)) and finalizado);
$$;

create or replace function public.finalizar_avaliacao(p_codigo text)
returns void language sql security definer set search_path = public as $$
  update public.avaliacoes_criadas set finalizado = true, status = 'finalizada'
  where upper(codigo) = upper(trim(p_codigo));
$$;

revoke all on function public.buscar_avaliacao(text), public.buscar_prova_personalizada(text),
  public.codigo_finalizado(text), public.finalizar_avaliacao(text), public.e_equipe() from public;
grant execute on function public.buscar_avaliacao(text), public.buscar_prova_personalizada(text),
  public.codigo_finalizado(text), public.finalizar_avaliacao(text) to anon, authenticated;
grant execute on function public.e_equipe() to authenticated;

-- ---------------------------------------------------------------------
-- 5. CADASTRO DA EQUIPE
--    a) Crie cada pessoa em Authentication → Users → Add user
--       (e-mail + senha; marque "Auto Confirm User").
--    b) Desative cadastros públicos: Authentication → Providers → Email
--       → desmarque "Allow new users to sign up".
--    c) Cadastre o perfil de cada pessoa abaixo (troque os e-mails).
-- ---------------------------------------------------------------------
-- insert into public.usuarios_painel (email, nome, perfil, turma_vinculada, componente_vinculado, acesso_geral) values
--   ('coordenacao@escola.com', 'Nome Coordenador', 'coordenador', 'Todas',  'Todos',      true),
--   ('gestao@escola.com',      'Nome Gestor', 'gestor',      'Todas',  'Todos',      true),
--   ('professor1@escola.com',  'Nome Professor', 'professor',   '5º ano', 'Matemática', false)
-- on conflict (email) do update set nome = excluded.nome, perfil = excluded.perfil,
--   turma_vinculada = excluded.turma_vinculada, componente_vinculado = excluded.componente_vinculado,
--   acesso_geral = excluded.acesso_geral, ativo = true;
