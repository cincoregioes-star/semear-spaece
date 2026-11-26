/*
SEMEAR SPAECE — CONFIGURAÇÃO DO BANCO ONLINE (Supabase)

ATENÇÃO: se você JÁ TEM um supabase-config.js com a URL e a chave do seu projeto,
mantenha o seu arquivo e não substitua por este.

Enquanto "enabled" estiver false, o sistema funciona no modo local:
os resultados ficam salvos apenas no navegador do aparelho usado.

Para ativar o modo online:
1. No Supabase, rode o arquivo supabase-schema.sql (SQL Editor → New query → Run).
2. Cadastre a equipe em Authentication → Users e na tabela usuarios_painel
   (instruções no final do supabase-schema.sql).
3. Abra Project Settings → API, copie a "Project URL" e a chave "anon public".
4. Cole abaixo e troque enabled para true.

A chave "anon public" pode ficar no site: as regras de acesso do banco impedem
que visitantes leiam resultados. NUNCA coloque aqui a chave "service_role".
*/

window.MATRIZ_SUPABASE = {
  enabled: false,
  url: "COLE_AQUI_A_URL_DO_PROJETO_SUPABASE",
  anonKey: "COLE_AQUI_A_ANON_PUBLIC_KEY"
};
