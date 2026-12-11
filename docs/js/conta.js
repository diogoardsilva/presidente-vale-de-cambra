/* Ecrã da conta: criar, entrar, recuperar palavra-passe, terminar sessão e apagar a conta. */
(function(V){
"use strict";
const C=()=>window.VDC_CONTA; const esc=V.esc, $=V.$;
V.temContas=()=>!!C();
V.ecraConta=async function(voltar){ const c=C(); if(!c) return; const est=await c.estado(); const back=voltar||(()=>V.intro());
 if(est){ V.ov(`<h1>A tua conta</h1><div class="card"><p>Entraste como <b>${esc(est.email)}</b>.</p><p class="sub">Os teus jogos ficam gravados na conta e aparecem em todos os aparelhos onde entrares.</p></div>
  <div class="btns col"><button class="btn" id="csair">Terminar sessão</button><button class="btn no" id="capagar">Apagar a minha conta</button><a class="btn" href="privacidade.html" target="_blank" rel="noopener">Privacidade</a><button class="btn y" id="cvolta">Voltar</button></div>`);
  $("#cvolta").onclick=back; $("#csair").onclick=()=>c.sair();
  $("#capagar").onclick=()=>{ V.ov(`<h1>Apagar a conta</h1><div class="card warn"><p>Isto apaga a tua conta e todos os jogos gravados nela, para sempre. Os jogos guardados só neste aparelho também são apagados.</p></div><label>Para confirmar, escreve APAGAR</label><input type="text" id="cconf" autocomplete="off"><div class="btns"><button class="btn no" id="cok">Apagar para sempre</button><button class="btn" id="cnao">Cancelar</button></div>`);
   $("#cnao").onclick=()=>V.ecraConta(voltar); $("#cok").onclick=async()=>{ if($("#cconf").value.trim().toUpperCase()!=="APAGAR"){ V.toast("Escreve APAGAR para confirmar.","bad"); return; } try{ await c.apagar(); }catch(e){ V.toast("Não foi possível apagar: "+(e.message||e),"bad"); } }; };
  return; }
 V.ov(`<h1>Conta</h1><p class="sub">Com uma conta, os teus jogos ficam gravados na cloud e podes jogar online. Podes jogar sem conta: os jogos ficam só neste aparelho.</p>
 <label>Email</label><input type="email" id="cemail" autocomplete="email" inputmode="email"><label>Palavra-passe (mínimo 8 letras ou números)</label><input type="password" id="cpass" autocomplete="current-password">
 <div class="btns col"><button class="btn y" id="centrar">Entrar</button><button class="btn go" id="ccriar">Criar conta nova</button><button class="btn" id="crec">Esqueci-me da palavra-passe</button><button class="btn" id="cvolta">Voltar</button></div>
 <p class="sub">Ao criar conta aceitas a <a href="privacidade.html" target="_blank" rel="noopener">política de privacidade</a>. Só guardamos o teu email e os teus jogos.</p>`);
 const em=()=>$("#cemail").value.trim(), pw=()=>$("#cpass").value;
 $("#cvolta").onclick=back;
 $("#centrar").onclick=async()=>{ try{ await c.entrar(em(),pw()); }catch(e){ V.toast(/Invalid login/i.test(e.message)?"Email ou palavra-passe errados.":/not confirmed/i.test(e.message)?"Confirma primeiro o email: abre a mensagem que te enviámos.":"Erro: "+e.message,"bad"); } };
 $("#ccriar").onclick=async()=>{ if(pw().length<8){ V.toast("A palavra-passe tem de ter pelo menos 8 caracteres.","bad"); return; } try{ const conf=await c.criar(em(),pw()); if(conf) V.ov(`<h1>Confirma o teu email</h1><p>Enviámos uma mensagem para <b>${esc(em())}</b>. Abre-a e carrega no link para ativar a conta. Depois volta aqui e entra.</p><div class="btns"><button class="btn y" id="cvolta2">Voltar</button></div>`), $("#cvolta2").onclick=back; else location.reload(); }catch(e){ V.toast("Erro: "+e.message,"bad"); } };
 $("#crec").onclick=async()=>{ if(!em()){ V.toast("Escreve primeiro o teu email.","bad"); return; } try{ await c.recuperar(em()); V.toast("Enviámos um email para mudares a palavra-passe.","good"); }catch(e){ V.toast("Erro: "+e.message,"bad"); } };
};
})(window.V);
