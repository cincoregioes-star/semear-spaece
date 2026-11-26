/* =====================================================================
   SEMEAR SPAECE — CONTEÚDO DOS ASSISTENTES VIRTUAIS
   Cada pergunta tem:
     t      → texto da pergunta (aparece como botão)
     r      → resposta (pode usar <b>, <br>, <ul><li>)
     ir     → (opcional) onde levar o usuário: {h:"título da seção"} ou {sel:"#id"}
     sub    → (opcional) lista de novas perguntas
   Para editar uma orientação, altere apenas o texto entre aspas.
   ===================================================================== */
(function(){

/* ---------- BROTO — estudante ---------- */
const ALUNO = [
 {t:"Como começo o treinamento?", sub:[
   {t:"Passo a passo para entrar", r:"<ul><li><b>Nome ou código do aluno:</b> escreva seu nome completo ou o código que o professor entregou.</li><li><b>Nome da escola:</b> já vem preenchido.</li><li><b>Série/Ano:</b> escolha a sua série.</li><li><b>Código da prova:</b> digite o código que o professor passou (ex.: 5M01).</li><li>Marque a caixa de confirmação e clique em <b>ENTRAR NO TREINAMENTO</b>.</li></ul>", ir:{sel:"#nomeAluno"}},
   {t:"O que é o código da prova?", r:"É a identificação da prova que você vai fazer. O número é a série (2, 5 ou 9), a letra é a matéria (<b>P</b> = Português, <b>M</b> = Matemática) e o final é o número da prova.<br>Exemplo: <b>9P03</b> = 9º ano, Português, prova 3.", ir:{sel:"#codigoProva"}},
   {t:"O professor me deu um código grande (ex.: AL9…)", r:"Esse é um <b>código individual</b>. Digite-o no primeiro campo, <b>Nome ou código do aluno</b>. A plataforma reconhece sozinha seu nome, sua turma e a prova. Esse código só pode ser usado <b>uma vez</b>.", ir:{sel:"#nomeAluno"}},
   {t:"Para que serve a caixa de confirmação?", r:"Ela confirma que você está usando a plataforma com orientação da escola ou do professor. Não escreva CPF, endereço, telefone nem outros dados pessoais: basta o seu nome.", ir:{sel:"#aceiteLgpd"}},
 ]},
 {t:"Durante a prova", sub:[
   {t:"Como respondo uma questão?", r:"Leia o texto e a pergunta, clique na alternativa que você acha correta e depois em <b>Avançar</b>. São <b>10 questões</b>."},
   {t:"Posso mudar uma resposta?", r:"Sim. Depois da última questão aparece a tela de <b>conferência</b>, com todas as suas respostas. Clique em <b>Alterar resposta da questão</b> para voltar a qualquer uma."},
   {t:"Como entrego a prova?", r:"Na tela de conferência, clique em <b>FINALIZAR E ENVIAR AO COORDENADOR</b>. Depois disso as respostas não podem mais ser alteradas."},
   {t:"Posso fechar a página no meio?", r:"Evite. Se fechar antes de finalizar, as respostas daquela tentativa se perdem e é preciso começar de novo."},
 ]},
 {t:"Depois de enviar", sub:[
   {t:"Por que não vejo minha nota?", r:"Esse é o funcionamento normal. O resultado vai direto para o professor, que vai conversar com a turma sobre o que precisa ser revisado."},
   {t:"Posso fazer outro treinamento?", r:"Sim. Clique em <b>FAZER OUTRO TREINAMENTO</b> e use outro código de prova passado pelo professor."},
 ]},
 {t:"Apareceu uma mensagem de erro", sub:[
   {t:"“Código de prova não encontrado”", r:"Confira se digitou certo: número da série + letra da matéria + número da prova (ex.: <b>5M01</b>). Não use espaços."},
   {t:"“O código não corresponde à série”", r:"O número do código precisa ser o mesmo da série escolhida. Um código <b>9P…</b> só funciona com <b>9º ano</b>."},
   {t:"“Esta avaliação já foi finalizada”", r:"Seu código individual já foi usado. Procure o professor para receber uma nova liberação."},
   {t:"“Selecione uma alternativa”", r:"Escolha uma das alternativas antes de clicar em Avançar."},
 ]},
 {t:"O que são descritores?", r:"São as <b>habilidades</b> que a prova avalia, como “localizar uma informação no texto” ou “resolver problemas com porcentagem”. Cada questão treina um descritor da matriz do SPAECE, e é assim que o professor descobre o que você já domina e o que precisa revisar."},
];

/* ---------- Página inicial (visitante) ---------- */
const INICIO = [
 {t:"O que é o Semear SPAECE?", r:"É uma <b>plataforma de treinamento por descritores</b> para estudantes do 2º, 5º e 9º ano em Português e Matemática. O estudante faz simulados de 10 questões e o professor acompanha, no painel, quais habilidades a turma domina e quais precisam de reforço.<br><br>É uma ferramenta independente, não oficial."},
 {t:"Sou estudante: por onde começo?", r:"Clique em <b>Abrir treinamento</b> e tenha em mãos o código da prova que o professor passou.", ir:{sel:"a[href='treinamento.html']"}},
 {t:"Sou professor ou coordenador", r:"Clique em <b>Abrir painel coordenador</b> e entre com o usuário e a senha recebidos. Lá dentro, o assistente do seu perfil explica cada seção.", ir:{sel:"a.btn.secondary[href='painel-coordenador.html']"}},
 {t:"Como funciona o diagnóstico?", r:"Cada questão está ligada a um descritor da Matriz SPAECE 2024. Quando a turma erra muitas questões de um descritor, o painel mostra essa habilidade como crítica e sugere um plano de intervenção."},
 {t:"Os dados dos alunos ficam protegidos?", r:"Sim. Sem o banco online, os resultados ficam só no computador usado. Com o banco online, quem não fez login não lê nenhum nome nem nota, e o painel exige usuário e senha."},
];

/* ---------- Painel: antes do login ---------- */
const LOGIN = [
 {t:"Como entro no painel?", r:"Digite seu <b>usuário</b> (ex.: nome.sobrenome) e sua <b>senha</b> e clique em <b>Entrar no painel</b>. Com o banco online ativado, use o <b>e-mail</b> cadastrado no lugar do usuário.", ir:{sel:"#usuarioPainel"}},
 {t:"Esqueci minha senha", r:"Peça ao administrador da plataforma. Ele gera uma nova senha na página <b>gerar-senha.html</b> e atualiza o painel."},
 {t:"O que cada perfil vê?", r:"<ul><li><b>Professor:</b> só a sua turma e o seu componente.</li><li><b>Coordenação e gestão:</b> todas as turmas e os dashboards de gestão.</li><li><b>Administrador:</b> tudo, além das orientações de senhas e configuração.</li></ul>"},
];

/* ---------- Painel: blocos compartilhados ---------- */
function blocoFiltros(restrito){ return {t:"Filtros e exportações", sub:[
  {t:"Como filtrar os resultados?", r:"Use a barra de filtros: <b>Aluno</b> (busca por nome ou código), <b>Série</b>, <b>Turma</b>, <b>Componente</b>, <b>Escola</b>, <b>Ano</b> e <b>Mês</b>. Os números e gráficos se atualizam na hora. <b>Limpar filtros</b> volta a mostrar tudo."+(restrito?"<br><br>No seu perfil, série e componente ficam <b>travados</b> na sua turma.":""), ir:{sel:"#filtroSerie"}},
  {t:"Mudar o tipo de gráfico", r:"No campo <b>Gráfico</b>, escolha barras, pizza, linha, área, funil, velocímetro, mapa de árvore ou tabela de calor. A escolha vale para os dashboards.", ir:{sel:"#tipoGrafico"}},
  {t:"Ocultar nomes (projetar na sala)", r:"O botão <b>Ocultar nomes</b> troca o nome de cada aluno por um código (ex.: ALUNO-12345). Clique de novo em <b>Mostrar nomes</b> para voltar. Use sempre que for projetar o painel ou tirar print.", ir:{sel:"#filtroSerie"}},
  {t:"Baixar planilhas e relatórios", r:"<ul><li><b>CSV simples:</b> tabela para abrir no Excel ou no Google Planilhas.</li><li><b>Planilha com gráficos:</b> arquivo do Excel já com os gráficos.</li><li><b>Relatório visual com gráficos:</b> página pronta para imprimir ou salvar em PDF.</li></ul>As versões <b>anonimizadas</b> saem sem os nomes dos alunos: use essas para reuniões e para enviar à Secretaria.", ir:{sel:"#filtroSerie"}},
  {t:"Recuperar dados por data", r:"Preencha <b>De</b> e <b>Até</b> e clique em <b>Recuperar dados por data</b> para ver só os resultados daquele período.", ir:{sel:"#dataInicioRecuperar"}},
  {t:"O que faz “Limpar locais”?", r:"Apaga os resultados guardados <b>neste navegador</b>. Use apenas depois de exportar o que precisa. Os dados do banco online não são apagados."},
]};}

const ANALISES = {t:"Gráficos e análises da turma", sub:[
  {t:"Comparativo por componente", r:"Compara a média de Português e de Matemática.", ir:{h:"Comparativo por Componente Curricular"}},
  {t:"Faixa de desempenho", r:"Mostra quantos alunos estão abaixo de 50%, entre 50% e 69% e acima de 70%.", ir:{h:"Faixa de desempenho"}},
  {t:"Descritores com maior dificuldade", r:"Lista as habilidades com mais erros. É o melhor ponto de partida para planejar a revisão.", ir:{h:"Descritores com maior dificuldade"}},
  {t:"Descritores com melhor domínio", r:"Lista as habilidades em que a turma mais acerta.", ir:{h:"Descritores com melhor domínio"}},
  {t:"Ranking pedagógico de evolução", r:"Mostra os 10 alunos que mais melhoraram entre os dois últimos simulados. Serve para valorizar o avanço, não para expor quem está atrás.", ir:{h:"Ranking pedagógico de evolução"}},
  {t:"Nível de acompanhamento", r:"Lista os alunos com resultado abaixo de 70% no último simulado, do menor para o maior, mostrando se subiram ou caíram em relação ao anterior.", ir:{h:"Nível de acompanhamento pedagógico"}},
  {t:"Mapa de calor dos descritores", r:"Tabela colorida por descritor e ano: quanto mais quente a cor, maior a dificuldade.", ir:{h:"Mapa de calor dos descritores por ano"}},
  {t:"Evolução por descritor", r:"Mostra se cada habilidade melhorou ao longo do tempo.", ir:{h:"Evolução por descritor"}},
  {t:"Plano automático de intervenção", r:"A plataforma sugere ações para os descritores críticos. Use como ponto de partida e adapte à sua turma.", ir:{h:"Plano automático de intervenção"}},
  {t:"Relatório pedagógico automático", r:"Clique em <b>Gerar relatório</b> para montar um resumo com média, faixas, descritores prioritários e alunos que precisam de apoio, pronto para copiar em atas.", ir:{h:"Relatório pedagógico automático"}},
  {t:"Desempenho mensal", r:"Compara o desempenho do aluno e da turma mês a mês.", ir:{h:"DESEMPENHO DO ALUNO E DA TURMA MENSAL"}},
  {t:"Resultados detalhados", r:"Cartões com cada prova enviada: aluno, acertos, percentual e descritores para revisar. Clique em <b>Expandir</b> para abrir.", ir:{h:"Resultados detalhados"}},
]};

const DASH_GESTAO = {t:"Dashboards de gestão", sub:[
  {t:"Visão geral da escola", r:"Resumo com total de avaliados, média geral e quantos alunos estão em cada faixa. Não faz ranking de professores.", ir:{h:"Dashboard da Gestão e Coordenação"}},
  {t:"Dashboard por turma", r:"Compara as turmas (2º, 5º e 9º ano).", ir:{h:"Dashboard por turma"}},
  {t:"Dashboard por componente", r:"Compara Português e Matemática na escola inteira.", ir:{h:"Dashboard por componente"}},
  {t:"Alunos em atenção", r:"Lista os alunos com resultado abaixo do esperado, para acompanhamento prioritário.", ir:{h:"Dashboard de alunos em atenção"}},
  {t:"Descritores críticos", r:"As habilidades com mais erros em toda a escola.", ir:{h:"Dashboard de descritores críticos"}},
  {t:"Evolução mensal", r:"A média da escola mês a mês.", ir:{h:"Dashboard de evolução mensal"}},
  {t:"Plano de intervenção", r:"Prioridades sugeridas para a escola a partir dos descritores críticos.", ir:{h:"Dashboard de plano de intervenção"}},
]};

function blocoAvaliacoes(restrito){ return {t:"Aplicar provas aos alunos", sub:[
  {t:"Quais provas existem?", r:"São <b>120 provas fixas</b> de 10 questões: 20 por série e componente, de <b>2P01</b> a <b>9M20</b>. O número é a série, <b>P</b> = Português, <b>M</b> = Matemática. Cada código é sempre a mesma prova, sem sorteio."},
  {t:"Jeito simples: só passar o código", r:"Passe o código da prova (ex.: <b>5M03</b>) para os alunos. Cada um entra com o próprio nome, a série e o código. Os resultados chegam ao painel."},
  {t:"Criar código individual para um aluno", r:"Em <b>Criar avaliação</b>: escolha o tipo <b>Aluno específico</b>, digite o nome completo, a turma e a prova, clique em <b>Gerar código(s)</b> e depois em <b>Salvar avaliação(ões)</b>. O aluno digita esse código no lugar do nome e ele só funciona uma vez."+(restrito?" A turma já vem travada na sua.":""), ir:{h:"Criar avaliação para aluno ou turma"}},
  {t:"Criar códigos para a turma inteira", r:"Escolha o tipo <b>Turma</b>, clique em <b>Lista da turma</b>, marque os alunos, escolha a prova e clique em <b>Gerar código(s)</b> e <b>Salvar</b>. Cada aluno recebe um código próprio; use <b>Copiar código</b> para enviar.", ir:{h:"Criar avaliação para aluno ou turma"}},
  {t:"Imprimir prova em papel", r:"Em <b>Imprimir prova por código</b>, digite o código (ex.: 9P10) e clique em <b>Imprimir prova</b>. <b>Imprimir gabarito</b> gera a folha de respostas para correção.", ir:{h:"Imprimir prova por código"}},
]};}

const DEV = {t:"Criar provas novas (Área DEV)", sub:[
  {t:"Simulado por descritores", r:"Escolha a série e o componente e clique em <b>Listar descritores</b> para ver os disponíveis. Digite os que quer treinar, um por linha (basta o código, ex.: <b>D19</b>), e clique em <b>Gerar prova DEV</b>. Se houver menos de 10 questões desses descritores, a plataforma completa com outras da série. <b>Imprimir prova DEV</b> gera a versão em papel.", ir:{h:"Área DEV — Criar simulado por descritores"}},
  {t:"Prova personalizada com minhas questões", r:"Preencha título e série, clique em <b>Montar 10 questões com ícones</b>, escreva cada questão, as 4 alternativas e a resposta correta, e clique em <b>Salvar prova personalizada</b>. A plataforma gera um código para os alunos usarem no treinamento. <b>Listar provas salvas</b> mostra as que você já criou.", ir:{h:"Área DEV — Criar avaliação personalizada por professor"}},
  {t:"Para que servem os ícones?", r:"Cada questão pode ter um ícone (📘, 🔢, 🌎…) que ajuda os alunos menores a se localizar. <b>Aplicar ícone padrão</b> usa o mesmo ícone nas 10 questões. Você também pode criar ícones novos em <b>Adicionar ícone ao banco</b>.", ir:{h:"Área DEV — Criar avaliação personalizada por professor"}},
]};

const ENTENDER = {t:"Entender os resultados", sub:[
  {t:"O que significam as cores e faixas?", r:"<ul><li><b>Abaixo de 50%:</b> intervenção prioritária.</li><li><b>De 50% a 69%:</b> aluno em atenção.</li><li><b>70% ou mais:</b> desempenho adequado.</li></ul>"},
  {t:"O que é “HC — complementar”?", r:"São questões de habilidades que <b>não fazem parte</b> da matriz SPAECE da série (ex.: probabilidade no 9º ano). Elas aparecem separadas para não distorcer o diagnóstico."},
  {t:"Por que não aparece nenhum resultado?", r:"<ul><li>Confira os filtros e clique em <b>Limpar filtros</b>.</li><li>Sem banco online, o painel só mostra os resultados feitos <b>neste mesmo navegador</b>.</li><li>Clique em <b>Atualizar</b>.</li></ul>", ir:{sel:"#filtroSerie"}},
]};

const ADMIN = {t:"Administração da plataforma", sub:[
  {t:"Trocar a senha de alguém", r:"Abra <b>gerar-senha.html</b>, digite o usuário e a nova senha e copie o código gerado. No arquivo <b>painel-coordenador.html</b>, procure a lista <b>USUARIOS_PAINEL</b> e troque o <b>senha_hash</b> daquela pessoa. Depois envie o arquivo atualizado para o GitHub."},
  {t:"Cadastrar um novo professor", r:"Copie uma linha da lista <b>USUARIOS_PAINEL</b> e troque nome, usuário, turma, componente e o <b>senha_hash</b> (gerado em gerar-senha.html). Para dar acesso geral, use <b>acesso_geral:true</b>."},
  {t:"Ativar o banco online (Supabase)", r:"<ul><li>Rode o arquivo <b>supabase-schema.sql</b> no SQL Editor do Supabase.</li><li>Cadastre a equipe em <b>Authentication → Users</b> e na tabela <b>usuarios_painel</b>.</li><li>Preencha <b>supabase-config.js</b> com a URL e a chave <b>anon public</b> e mude <b>enabled</b> para <b>true</b>.</li></ul>Nunca coloque a chave <b>service_role</b> no site."},
  {t:"Cuidados com a LGPD", r:"Use só o nome do aluno, sem CPF ou endereço. Para reuniões externas, prefira os relatórios <b>anonimizados</b> e o botão <b>Ocultar nomes</b>. Não compartilhe prints com nomes em grupos."},
  {t:"Atualizar o site no GitHub", r:"No repositório <b>semear-spaece</b>, use <b>Add file → Upload files</b> e envie os arquivos alterados com o mesmo nome. O site é atualizado em 1 ou 2 minutos."},
]};

window.SEMEAR_ASSISTENTES = {
  broto:    {nome:"Broto",     papel:"assistente do estudante",              cor:"#34d399", saudacao:"Oi! Eu sou o Broto 🌱. Escolha sua dúvida:", perguntas:ALUNO},
  inicio:   {nome:"Broto",     papel:"guia da plataforma",                   cor:"#34d399", saudacao:"Olá! Eu sou o Broto 🌱. Quer conhecer a plataforma?", perguntas:INICIO},
  login:    {nome:"Ipê",       papel:"ajuda para entrar",                    cor:"#e879f9", saudacao:"Olá! Eu sou a Ipê 🌳. Posso ajudar você a entrar no painel:", perguntas:LOGIN},
  ipe:      {nome:"Ipê",       papel:"assistente do professor",              cor:"#e879f9", saudacao:"Olá, professor(a)! Eu sou a Ipê 🌳. Como posso ajudar?", perguntas:[blocoAvaliacoes(true), ENTENDER, ANALISES, blocoFiltros(true), DEV]},
  juazeiro: {nome:"Juazeiro",  papel:"assistente da coordenação e gestão",   cor:"#2dd4bf", saudacao:"Olá! Eu sou o Juazeiro 🌿. Vamos acompanhar a escola?", perguntas:[DASH_GESTAO, ANALISES, blocoAvaliacoes(false), ENTENDER, blocoFiltros(false), DEV]},
  carnauba: {nome:"Carnaúba",  papel:"assistente do administrador",          cor:"#fbbf24", saudacao:"Olá, administrador! Eu sou a Carnaúba 🌴. Do que você precisa?", perguntas:[ADMIN, DASH_GESTAO, ANALISES, blocoAvaliacoes(false), ENTENDER, blocoFiltros(false), DEV]},
};
})();
