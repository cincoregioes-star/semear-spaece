/* =====================================================================
   SEMEAR SPAECE — ASSISTENTE VIRTUAL (botão flutuante)
   Depende de: assistente-conteudo.js (carregar antes deste arquivo)
   ===================================================================== */
(function(){
  "use strict";
  if (window.__semearAssistente) return;
  window.__semearAssistente = true;

  const DADOS = window.SEMEAR_ASSISTENTES || {};
  const pagina = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  /* ---------- qual assistente mostrar ---------- */
  function usuarioPainel(){
    try { return JSON.parse(sessionStorage.getItem("matriz_usuario_painel") || "null"); } catch(e){ return null; }
  }
  function escolherAssistente(){
    if (pagina.startsWith("treinamento")) return "broto";
    if (pagina.startsWith("painel")) {
      const u = usuarioPainel();
      if (!u) return "login";
      const perfil = String(u.perfil || "").toLowerCase();
      if (perfil === "administrador" || perfil === "admin") return "carnauba";
      if (u.acesso_geral || perfil === "coordenador" || perfil === "gestor") return "juazeiro";
      return "ipe";
    }
    return "inicio";
  }

  /* ---------- estilos ---------- */
  const css = `
  html body .sa-btn{position:fixed!important;right:18px!important;bottom:18px!important;z-index:2147483000!important;display:flex!important;align-items:center!important;gap:10px!important;padding:6px 16px 6px 6px!important;border-radius:999px!important;border:2px solid var(--sa-cor)!important;background:#071220ee!important;color:#fff!important;font:800 15px/1 Arial,Helvetica,sans-serif!important;cursor:pointer!important;box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 18px color-mix(in srgb,var(--sa-cor) 45%,transparent)!important;backdrop-filter:blur(8px)!important;transition:transform .15s!important}
  html body .sa-btn:hover{transform:translateY(-2px)!important}
  html body .sa-btn img{width:46px!important;height:46px!important;border-radius:50%!important;object-fit:cover!important;border:2px solid var(--sa-cor)!important}
  html body .sa-btn small{display:block!important;font-weight:600!important;font-size:11px!important;color:#cbd5e1!important;margin-top:3px!important}
  html body .sa-btn .sa-pulse{position:absolute!important;left:4px!important;top:4px!important;width:50px!important;height:50px!important;border-radius:50%!important;box-shadow:0 0 0 0 var(--sa-cor)!important;animation:saPulse 2.4s infinite!important}
  @keyframes saPulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--sa-cor) 60%,transparent)}70%{box-shadow:0 0 0 14px transparent}100%{box-shadow:0 0 0 0 transparent}}
  html body .sa-painel{position:fixed!important;right:18px!important;bottom:88px!important;z-index:2147483001!important;width:min(380px,calc(100vw - 24px))!important;max-height:min(72vh,620px)!important;display:none!important;flex-direction:column!important;background:#0b1626!important;color:#e2e8f0!important;border:1px solid color-mix(in srgb,var(--sa-cor) 55%,transparent)!important;border-radius:20px!important;box-shadow:0 24px 60px rgba(0,0,0,.55)!important;overflow:hidden!important;font:15px/1.5 Arial,Helvetica,sans-serif!important}
  html body .sa-painel.aberto{display:flex!important;animation:saIn .18s ease-out!important}
  @keyframes saIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  html body .sa-topo{display:flex!important;align-items:center!important;gap:10px!important;padding:12px 14px!important;background:linear-gradient(135deg,color-mix(in srgb,var(--sa-cor) 28%,#0b1626),#0b1626)!important;border-bottom:1px solid #1e293b!important}
  html body .sa-topo img{width:40px!important;height:40px!important;border-radius:50%!important;border:2px solid var(--sa-cor)!important}
  html body .sa-topo b{display:block!important;font-size:16px!important;color:#fff!important}
  html body .sa-topo span{font-size:12px!important;color:#94a3b8!important}
  html body .sa-x{margin-left:auto!important;background:none!important;border:0!important;color:#cbd5e1!important;font-size:22px!important;cursor:pointer!important;padding:4px 8px!important;border-radius:8px!important}
  html body .sa-x:hover{background:#1e293b!important}
  html body .sa-busca{padding:10px 14px 0!important}
  html body .sa-busca input{width:100%!important;box-sizing:border-box!important;padding:10px 12px!important;border-radius:12px!important;border:1px solid #334155!important;background:#020617!important;color:#fff!important;font-size:14px!important}
  html body .sa-busca input:focus{outline:2px solid var(--sa-cor)!important;border-color:transparent!important}
  html body .sa-corpo{padding:12px 14px 14px!important;overflow:auto!important}
  html body .sa-msg{background:#111f33!important;border:1px solid #1e293b!important;border-radius:14px 14px 14px 4px!important;padding:10px 12px!important;margin-bottom:10px!important;color:#e2e8f0!important}
  html body .sa-msg ul{margin:6px 0 0 18px!important;padding:0!important}
  html body .sa-msg li{margin:3px 0!important}
  html body .sa-trilha{font-size:12px!important;color:#94a3b8!important;margin-bottom:8px!important}
  html body .sa-op{display:flex!important;align-items:center!important;gap:8px!important;width:100%!important;text-align:left!important;margin:6px 0!important;padding:10px 12px!important;border-radius:12px!important;border:1px solid #243247!important;background:#0f1d30!important;color:#f1f5f9!important;font:600 14px/1.35 Arial,Helvetica,sans-serif!important;cursor:pointer!important}
  html body .sa-op:hover,html body .sa-op:focus{border-color:var(--sa-cor)!important;background:#13253c!important;outline:none!important}
  html body .sa-op::after{content:"›"!important;margin-left:auto!important;color:var(--sa-cor)!important;font-size:18px!important}
  html body .sa-acoes{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin-top:10px!important}
  html body .sa-acao{padding:9px 12px!important;border-radius:10px!important;border:0!important;cursor:pointer!important;font:800 13px Arial,Helvetica,sans-serif!important}
  html body .sa-ir{background:var(--sa-cor)!important;color:#04121c!important}
  html body .sa-voltar{background:#1e293b!important;color:#e2e8f0!important}
  html body .sa-vazio{color:#94a3b8!important;font-size:14px!important}
  html body .sa-destaque{outline:3px solid var(--sa-cor-destaque,#fbbf24)!important;outline-offset:4px!important;border-radius:12px!important;animation:saBrilho 1s ease-in-out 3!important}
  @keyframes saBrilho{50%{outline-color:transparent}}
  @media (max-width:600px){html body .sa-btn{right:12px!important;bottom:12px!important;padding:5px!important}html body .sa-btn .sa-txt{display:none!important}html body .sa-painel{right:8px!important;left:8px!important;width:auto!important;bottom:78px!important;max-height:75vh!important}}
  @media print{html body .sa-btn,html body .sa-painel{display:none!important}}
  `;
  const estilo = document.createElement("style");
  estilo.id = "semear-assistente-css";
  estilo.textContent = css;
  document.head.appendChild(estilo);

  /* ---------- elementos ---------- */
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "sa-btn";
  btn.setAttribute("aria-haspopup","dialog");
  const painel = document.createElement("div");
  painel.className = "sa-painel"; painel.setAttribute("role","dialog");
  document.body.appendChild(btn); document.body.appendChild(painel);

  let chaveAtual = null, A = null, pilha = [];

  function el(tag, cls, html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
  function semTags(s){ return String(s||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); }
  function normalizar(s){ return semTags(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""); }

  function montarBotao(){
    document.documentElement.style.setProperty("--sa-cor", A.cor);
    btn.innerHTML = `<span class="sa-pulse"></span><img src="semear-icone-192.png" alt=""><span class="sa-txt">${A.nome}<small>Precisa de ajuda?</small></span>`;
    btn.setAttribute("aria-label", `Abrir ${A.nome}, ${A.papel}`);
    btn.title = `${A.nome} — ${A.papel}`;
  }

  function montarPainel(){
    painel.setAttribute("aria-label", `${A.nome}, ${A.papel}`);
    painel.innerHTML = "";
    const topo = el("div","sa-topo",`<img src="semear-icone-192.png" alt=""><div><b>${A.nome}</b><span>${A.papel}</span></div>`);
    const x = el("button","sa-x","×"); x.type="button"; x.setAttribute("aria-label","Fechar"); x.onclick = fechar;
    topo.appendChild(x);
    const busca = el("div","sa-busca");
    const inp = el("input"); inp.type="search"; inp.placeholder="Buscar: código, imprimir, senha…"; inp.setAttribute("aria-label","Buscar uma dúvida");
    inp.addEventListener("input", ()=> inp.value.trim() ? mostrarBusca(inp.value) : mostrarNivel());
    busca.appendChild(inp);
    const corpo = el("div","sa-corpo"); corpo.id = "saCorpo";
    painel.append(topo, busca, corpo);
  }

  function corpo(){ return painel.querySelector("#saCorpo"); }
  function trilha(){ return pilha.length ? `<div class="sa-trilha">Início › ${pilha.map(p=>semTags(p.t)).join(" › ")}</div>` : ""; }

  function botaoOpcao(item){
    const b = el("button","sa-op", item.t); b.type="button";
    b.onclick = ()=>{ pilha.push(item); mostrarNivel(); };
    return b;
  }

  function mostrarNivel(){
    const c = corpo(); c.innerHTML = "";
    const atual = pilha[pilha.length-1];
    c.insertAdjacentHTML("beforeend", trilha());
    if (!atual){
      c.appendChild(el("div","sa-msg", A.saudacao));
      A.perguntas.forEach(p=>c.appendChild(botaoOpcao(p)));
      return;
    }
    if (atual.r) c.appendChild(el("div","sa-msg", atual.r));
    if (atual.sub) atual.sub.forEach(p=>c.appendChild(botaoOpcao(p)));
    const acoes = el("div","sa-acoes");
    if (atual.ir){
      const ir = el("button","sa-acao sa-ir","📍 Me leve até lá"); ir.type="button";
      ir.onclick = ()=> levarAte(atual.ir);
      acoes.appendChild(ir);
    }
    const v = el("button","sa-acao sa-voltar","← Voltar"); v.type="button"; v.onclick = ()=>{ pilha.pop(); mostrarNivel(); };
    acoes.appendChild(v);
    if (pilha.length > 1){ const i = el("button","sa-acao sa-voltar","Início"); i.type="button"; i.onclick=()=>{ pilha=[]; mostrarNivel(); }; acoes.appendChild(i); }
    c.appendChild(acoes);
    c.scrollTop = 0;
  }

  function todasPerguntas(lista, caminho, saida){
    (lista||[]).forEach(p=>{ const cam=[...caminho,p]; saida.push(cam); todasPerguntas(p.sub, cam, saida); });
    return saida;
  }
  function mostrarBusca(texto){
    const termos = normalizar(texto).split(" ").filter(t=>t.length>1);
    const c = corpo(); c.innerHTML = "";
    const achados = todasPerguntas(A.perguntas, [], [])
      .map(cam=>{ const p=cam[cam.length-1]; const alvo=normalizar(p.t+" "+(p.r||"")); const tit=normalizar(p.t);
        let pts=0; termos.forEach(t=>{ if(tit.includes(t)) pts+=3; else if(alvo.includes(t)) pts+=1; }); return {cam,pts}; })
      .filter(x=>x.pts>0).sort((a,b)=>b.pts-a.pts).slice(0,8);
    if (!achados.length){ c.appendChild(el("div","sa-vazio","Não encontrei essa dúvida. Tente outra palavra ou navegue pelo menu.")); return; }
    c.appendChild(el("div","sa-trilha","Resultados da busca"));
    achados.forEach(({cam})=>{
      const p = cam[cam.length-1];
      const b = el("button","sa-op", p.t + (cam.length>1?`<br><small style="color:#94a3b8;font-weight:500">${cam.slice(0,-1).map(x=>semTags(x.t)).join(" › ")}</small>`:""));
      b.type="button"; b.onclick = ()=>{ pilha = cam.slice(); painel.querySelector(".sa-busca input").value=""; mostrarNivel(); };
      c.appendChild(b);
    });
  }

  /* ---------- "Me leve até lá" ---------- */
  function acharAlvo(ir){
    if (ir.sel) return document.querySelector(ir.sel);
    if (ir.h){
      const alvo = normalizar(ir.h);
      const hs = [...document.querySelectorAll("h1,h2,h3")];
      return hs.find(h=>normalizar(h.textContent)===alvo) || hs.find(h=>normalizar(h.textContent).includes(alvo)) || null;
    }
    return null;
  }
  function visivel(e){ return !!(e && (e.offsetParent || e.getClientRects().length)); }
  function levarAte(ir){
    let alvo = acharAlvo(ir);
    if (alvo){
      const card = alvo.closest(".card");
      if (card && card.classList.contains("tool-collapsed")){
        const t = card.querySelector(".tool-toggle"); if (t) t.click();
      }
    }
    if (!alvo || !visivel(alvo)){
      const c = corpo();
      const aviso = el("div","sa-msg", pagina.startsWith("treinamento")
        ? "Essa parte aparece na tela de entrada do treinamento. Se você já começou a prova, termine ou recarregue a página."
        : "Essa seção não está visível agora. Ela pode não estar disponível para o seu perfil ou depender de dados carregados.");
      c.appendChild(aviso); aviso.scrollIntoView({block:"nearest"});
      return;
    }
    const bloco = alvo.closest(".card, section, .box, label, div") || alvo;
    fechar();
    bloco.scrollIntoView({behavior:"smooth", block:"center"});
    bloco.classList.add("sa-destaque");
    setTimeout(()=>bloco.classList.remove("sa-destaque"), 3600);
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(alvo.tagName)) setTimeout(()=>{ try{ alvo.focus({preventScroll:true}); }catch(e){} }, 600);
  }

  /* ---------- abrir / fechar ---------- */
  function abrir(){ painel.classList.add("aberto"); btn.setAttribute("aria-expanded","true"); mostrarNivel(); setTimeout(()=>{ const i=painel.querySelector(".sa-busca input"); if(i && window.innerWidth>600) i.focus(); },50); }
  function fechar(){ painel.classList.remove("aberto"); btn.setAttribute("aria-expanded","false"); }
  btn.onclick = ()=> painel.classList.contains("aberto") ? fechar() : abrir();
  document.addEventListener("keydown", e=>{ if (e.key==="Escape" && painel.classList.contains("aberto")) fechar(); });

  function aplicar(){
    const chave = escolherAssistente();
    if (chave === chaveAtual || !DADOS[chave]) return;
    chaveAtual = chave; A = DADOS[chave]; pilha = [];
    const estavaAberto = painel.classList.contains("aberto");
    montarBotao(); montarPainel();
    if (estavaAberto) mostrarNivel();
  }
  aplicar();
  /* troca de assistente quando a pessoa entra ou sai do painel */
  setInterval(aplicar, 1000);
})();
