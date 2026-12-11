/* Ecrã inicial, novo jogo e arranque */
(function(V){
"use strict";
const {FREG,esc,$,$$,fm,pc} = V;
const COLORS=["#2fa7a0","#8a5cc8","#e0b02f","#3c8dde","#5cb85c","#ff7f50","#c06090","#7a7a7a"];
V.intro=function(){ const sv=V.load(); const canCont=sv&&!sv.over&&sv.v===3;
 V.ov(`<div class="title"><img src="${V.IC.vereacao}" alt=""><div><h1>Presidente da Câmara</h1><p class="sub">Vale de Cambra · as 7 freguesias, as ruas, as empresas e os partidos</p></div></div>
 <div class="menu">
 ${canCont?`<button class="mbtn y" id="mcont">${V.MODO_IMG("play")}<span><b>Continuar</b><em>${esc(sv.nome)} · ${esc(sv.par.sigla)} · ${V.dstrS(sv.t)}</em></span></button>`:""}
 ${V.jogosGuardados?`<button class="mbtn" id="mjogos">${V.MODO_IMG("relatorios")}<span><b>Jogos guardados</b><em>${V.jogosGuardados().length?V.jogosGuardados().length+" jogo"+(V.jogosGuardados().length>1?"s":"")+" · continuar, exportar ou importar":"Importar um jogo de outro aparelho"}</em></span></button>`:""}
 <button class="mbtn" id="mnew">${V.MODO_IMG("vereacao")}<span><b>Novo jogo</b><em>Um jogador: governa e tenta ser reeleito, sem fim</em></span></button>
 ${V.Reino.hasLocal()?`<button class="mbtn y" id="mcmp">${V.MODO_IMG("grupo")}<span><b>Continuar multijogador</b><em>A partida no mesmo aparelho que ficou a meio</em></span></button>`:""}
 <button class="mbtn" id="mloc">${V.MODO_IMG("grupo")}<span><b>Multijogador no mesmo aparelho</b><em>2 a 6 partidos: quem ganha governa, os outros fazem oposição</em></span></button>
 <button class="mbtn" id="monl">${V.MODO_IMG("debate")}<span><b>Multijogador online</b><em>Até 6 partidos: campanha, debates e depois quem ganha governa</em></span></button>
 ${V.temContas&&V.temContas()?`<button class="mbtn" id="mconta">${V.MODO_IMG("grupo")}<span><b>Conta</b><em>Gravar os jogos na cloud e jogar online</em></span></button>`:""}
 <button class="mbtn" id="mhelp">${V.MODO_IMG("ajuda")}<span><b>Como se joga</b><em>Regras e dicas</em></span></button></div>
 <p class="note">Dica: roda o telemóvel para jogar na horizontal.</p>`);
 if(canCont) $("#mcont").onclick=()=>{ V.audioUnlock(); V.sfx("ok"); V.setS(sv); V.ovClose(); V.render(); V.toast("Bem-vindo de volta. Carrega em Jogar.",""); startMusic(); };
 { const c=$("#mconta"); if(c) c.onclick=()=>{ V.audioUnlock(); V.ecraConta(); }; }
 { const j=$("#mjogos"); if(j) j.onclick=()=>{ V.audioUnlock(); V.ecraJogos(); }; }
 { const c=$("#mcmp"); if(c) c.onclick=()=>{ V.audioUnlock(); V.sfx("ok"); V.Reino.resumeLocal(); startMusic(); }; }
 $("#mnew").onclick=()=>{ V.audioUnlock(); V.sfx("click"); newForm(); };
 $("#mloc").onclick=()=>{ V.audioUnlock(); V.sfx("click"); V.MP.localSetup(); };
 $("#monl").onclick=()=>{ V.audioUnlock(); V.sfx("click"); V.MP.onlineSetup(); };
 $("#mhelp").onclick=()=>{ V.audioUnlock(); V.sfx("click"); V.ov(`<h1>Como se joga</h1>${helpTxt()}<div class="btns"><button class="btn y" id="hb">Voltar</button></div>`); $("#hb").onclick=()=>V.intro(); }; };
V.helpTxt=()=>helpTxt();
V.dstrS=t=>{ const a=2025*12+10+t; return V.MES[a%12]+" "+Math.floor(a/12); };
function helpTxt(){ return `<div class="card"><p class="sub">Dados do mapa © contribuidores do OpenStreetMap (licença ODbL).</p></div><div class="card"><h3>Jogar noutro aparelho</h3><p>No iPhone ou iPad: abre o link do jogo no Safari ou na app Claude. Para ficar como uma app, no Safari toca em Partilhar e depois em «Adicionar ao ecrã principal». No Android: abre no Chrome, menu e «Adicionar ao ecrã principal». Com a sessão do Claude iniciada, o jogo fica gravado na tua conta e continuas em qualquer aparelho. Se não ouvires som no iPhone, sobe o volume; o jogo já toca mesmo com o botão de silêncio ligado.</p></div><div class="card"><p>Começas em julho de 2025 com um partido novo: tens de ganhar as eleições de outubro contra o CDS-PP, que governa, o PSD, o PS, o Chega e a CDU. Se ganhares, nem sempre tens maioria. Governas mês a mês: decisões, pedidos de empresas, obras, ruas, esgotos, leis, impostos e contas. Sem maioria, as propostas importantes vão a votação.</p><p>De 4 em 4 anos há campanha (12 semanas, 3 debates) e eleições. Para continuar tens de ter mais votos do que o CDS-PP, o PSD, o PS, o Chega e a CDU. O jogo acaba quando perdes.</p></div><div class="card"><p>Há ${V.deckSize()} acontecimentos diferentes que nunca se repetem até saírem todos, e problemas que crescem em cadeia se não os resolveres.</p></div>`; }
function newForm(){ let cor=COLORS[0];
 V.ov(`<h1>Cria o teu partido</h1>
 <label for="ncand">O teu nome (candidato a presidente)</label><input type="text" id="ncand" maxlength="30" value="Diogo">
 <label for="npar">Nome do partido</label><input type="text" id="npar" maxlength="40" value="Movimento Cambra Primeiro">
 <label for="nsig">Sigla</label><input type="text" id="nsig" maxlength="6" value="MCP" style="text-transform:uppercase">
 <label for="nideo">Ideologia</label><select id="nideo">${V.IDEOS.map(x=>`<option value="${x[0]}" ${x[0]==="centro"?"selected":""}>${x[1]}</option>`).join("")}</select>
 <p class="note">A ideologia muda a relação com cada partido e o que cada um aceita votar contigo.</p>
 <label>Cor</label><div class="cols">${COLORS.map((c,k)=>`<button class="colb ${k===0?"on":""}" data-c="${c}" style="background:${c}" aria-label="Cor ${k+1}"></button>`).join("")}</div>
 <label for="ndif">Dificuldade</label><select id="ndif"><option value="0">Fácil</option><option value="1" selected>Normal (já é difícil)</option><option value="2">Difícil</option></select>
 <div class="btns"><button class="btn go" id="ngo">Começar a campanha de 2025</button><button class="btn" id="nback">Voltar</button></div>`);
 $$(".colb").forEach(b=>b.onclick=()=>{ $$(".colb").forEach(x=>x.classList.remove("on")); b.classList.add("on"); cor=b.dataset.c; V.sfx("click"); });
 $("#nback").onclick=()=>V.intro();
 $("#ngo").onclick=()=>{ const id=$("#nideo").value, ide=V.IDEOS.find(x=>x[0]===id); const nome=$("#npar").value.trim()||"O teu partido";
  const S=V.newGame({cand:$("#ncand").value.trim()||"Presidente",nome,sigla:($("#nsig").value.trim()||nome.split(/\s+/).map(w=>w[0]).join("")).toUpperCase().slice(0,6),cor,ideo:ide[2],ideoId:id,dif:+$("#ndif").value});
  S.estreia=true; S.mand=0; V.setS(S); V.sfx("crowd"); V.render(); startMusic(); V.Camp.start(); }; }
function night2025(){ const S=V.getS(); const e=S.elec[0]; const ks=Object.keys(e.sh).sort((a,b)=>e.sh[b]-e.sh[a]);
 V.ov(`<h1>Ganhaste, por pouco</h1><p class="sub">12 de outubro de 2025 · noite eleitoral</p><p>${esc(S.nome)}, o <b>${esc(S.par.nome)} (${esc(S.par.sigla)})</b> é o mais votado para a Câmara de Vale de Cambra. Mas não tens maioria: o CDS-PP e o PSD juntos têm mais vereadores do que tu.</p>
 ${ks.map(k=>`<div class="pbar big"><span>${esc(V.pname(k))}</span><span class="bar2"><i class="grow" style="width:0;background:${V.pcor(k)}" data-w="${e.sh[k]*100}"></i></span><b>${pc(e.sh[k]*100,1)}</b><em>${S.cam[k]||0} ver.</em></div>`).join("")}
 <div class="card">${V.facts([["Vereação","o teu partido tem "+S.cam.us+" de 7"],["Assembleia Municipal","o teu partido tem "+S.am.us+" de 28"],["Juntas ganhas","Vila Chã, Codal e V. C. Perrinho; Macieira de Cambra"],["Mandato","2025 a 2029"]])}</div>
 <div class="btns"><button class="btn y" id="posse">Tomar posse</button></div>`);
 setTimeout(()=>$$(".grow").forEach(x=>{ x.style.transition="width 1.4s ease"; x.style.width=x.dataset.w+"%"; }),80); setTimeout(()=>{ V.sfx("win"); if(V.confetes) V.confetes(); },900);
 $("#posse").onclick=()=>{ V.sfx("ok"); V.ovClose(); V.news("Tomada de posse","O novo executivo entra em funções nos Paços do Concelho.","good"); V.save(); V.render(); startMusic(); V.alert({lvl:"info",ti:"Bem-vindo à Câmara",tx:"Carrega em Jogar para o tempo andar. Os avisos aparecem aqui e no mapa.",snd:"news"}); }; }
function startMusic(){ try{ V.AU.amb=localStorage.getItem("vdc-amb")!=="0"; const v=localStorage.getItem("vdc-vol"); if(v!=null){ V.AU.vol=+v; } if(localStorage.getItem("vdc-mus")!=="0"&&!V.AU.mus) V.musica(true); }catch(_){ V.musica(true); } }
V.startMusic=startMusic;
/* arranque */
document.addEventListener("pointerdown",function first(){ document.removeEventListener("pointerdown",first,true); V.audioUnlock(); startMusic(); },true);
function boot(){ try{ V.uiInit(); }catch(e){ document.body.insertAdjacentHTML("beforeend",`<pre style="color:#fff;padding:20px">Erro ao iniciar: ${esc(e&&e.message)}</pre>`); throw e; } V.setPlay(false,true); V.intro(); }
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();
})(window.V);
