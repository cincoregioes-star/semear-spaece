# Semear SPAECE

Plataforma de treinamento por descritores para estudantes do **2º, 5º e 9º ano** em **Língua Portuguesa e Matemática**, com diagnóstico imediato e painel de acompanhamento para professores, coordenação e gestão.

> Ferramenta escolar independente. **Não oficial**, sem vínculo com a SEDUC/CE, o CAEd/UFJF ou o Governo do Estado do Ceará. O nome SPAECE é citado apenas como referência à avaliação.
> Escola de demonstração: **Escola Sítio Lucas** (fictícia).

## Como usar

Abra `index.html` no navegador, ou publique a pasta no GitHub Pages (Settings → Pages → Branch `main` / root).

| Página | Para quem |
|---|---|
| `index.html` | Página inicial |
| `treinamento.html` | Estudante: simulados de 10 questões (códigos 2P01 … 9M20) |
| `painel-coordenador.html` | Professores, coordenação e gestão (login) |
| `gerar-senha.html` | Gera o código de uma nova senha do painel (modo local) |

### Assistentes virtuais

Cada página tem um botão flutuante de ajuda que muda conforme o perfil: **Broto** (estudante e página inicial), **Ipê** (professor), **Juazeiro** (coordenação e gestão) e **Carnaúba** (administrador). As orientações ficam em `assistente-conteudo.js` e podem ser editadas sem mexer no restante.

## Conteúdo

- `questoes.js`: banco de 180 questões (30 por série e componente), classificadas pela **Matriz de Referência SPAECE 2024**. As habilidades que não fazem parte da matriz da série aparecem como **HC (complementar)**.
- `simulados-fixos.js`: 120 provas fixas de 10 questões.

## Banco de dados online (opcional)

1. Rode `supabase-schema.sql` no Supabase (SQL Editor).
2. Cadastre a equipe em *Authentication → Users* e na tabela `usuarios_painel`.
3. Preencha `supabase-config.js` com a URL e a chave **anon public** e mude `enabled` para `true`.

Regras de acesso: os estudantes só enviam resultados; ninguém sem login lê nomes ou notas; só a equipe cadastrada vê os dados.

## Segurança

- As senhas do painel **não** ficam no código: o código guarda apenas um hash.
- Nunca publique a chave `service_role` do Supabase.

## Idealizadores

Cleilson Paiva (História) e Carlos Tavares (Geografia).
