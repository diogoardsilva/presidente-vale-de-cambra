/* Fora do Claude (site, apps de computador e Android): contas, gravações na cloud e salas online pelo Supabase.
   Dá ao jogo as mesmas funções que ele usa dentro do Claude: claude.use("user"), ("db") e ("room"). */
(function(){
"use strict";
if(window.claude&&window.claude.use) return;            /* dentro do Claude: não faz nada */
const CFG=window.VDC_CFG||{};
if(!CFG.url||!CFG.key) return;                           /* sem servidor configurado: o jogo grava só no aparelho */
let sb=null, ready=null;
function carregar(){ if(ready) return ready; ready=new Promise((res,rej)=>{ if(window.supabase){ res(); return; } const s=document.createElement("script"); s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"; s.onload=()=>res(); s.onerror=()=>rej(new Error("sem internet")); document.head.appendChild(s); }).then(()=>{ sb=window.supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}); window.VDC_SB=sb; return sb; }); return ready; }
async function sessao(){ await carregar(); const {data}=await sb.auth.getSession(); return data.session; }
/* ---------- conta ---------- */
const conta={
 async estado(){ try{ const s=await sessao(); return s?{email:s.user.email,id:s.user.id}:null; }catch(e){ return null; } },
 async entrar(email,pass){ await carregar(); const {error}=await sb.auth.signInWithPassword({email,password:pass}); if(error) throw error; location.reload(); },
 async criar(email,pass){ await carregar(); const {data,error}=await sb.auth.signUp({email,password:pass,options:{emailRedirectTo:location.origin+location.pathname}}); if(error) throw error; return !data.session; },
 async sair(){ await carregar(); await sb.auth.signOut(); location.reload(); },
 async recuperar(email){ await carregar(); const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname}); if(error) throw error; },
 async apagar(){ await carregar(); const {error}=await sb.rpc("apagar_a_minha_conta"); if(error) throw error; await sb.auth.signOut(); try{ Object.keys(localStorage).filter(k=>k.startsWith("vdc-")).forEach(k=>localStorage.removeItem(k)); }catch(e){} location.reload(); }
};
window.VDC_CONTA=conta;
/* ---------- documentos (gravações e salas) ---------- */
function docRef(path){ return {
 async get(){ await carregar(); const {data,error}=await sb.from("documentos").select("dados").eq("caminho",path).maybeSingle(); if(error) throw error; return {exists:!!data,data:()=>data?data.dados:undefined,metadata:{fromCache:false}}; },
 async set(obj){ await carregar(); const s=await sessao(); const {error}=await sb.from("documentos").upsert({caminho:path,dados:obj,dono:s?s.user.id:null,atualizado:new Date().toISOString()}); if(error) throw error; },
 async delete(){ await carregar(); await sb.from("documentos").delete().eq("caminho",path); },
 onSnapshot(cb,err){ let ch=null, vivo=true; (async()=>{ try{ const r=await this.get(); if(vivo) cb(r); ch=sb.channel("doc:"+path).on("postgres_changes",{event:"*",schema:"public",table:"documentos",filter:"caminho=eq."+path},pl=>{ const d=pl.new&&pl.new.dados; cb({exists:!!d,data:()=>d,metadata:{fromCache:false}}); }).subscribe(); }catch(e){ if(err) err(e); } })(); return ()=>{ vivo=false; if(ch) sb.removeChannel(ch); }; } }; }
const db={ doc:docRef, collection:base=>({ doc:id=>docRef(base+"/"+id) }) };
/* salas online guardadas, para voltar a um multijogador antigo */
window.VDC_SALAS={ async listar(){ await carregar(); const s=await sessao(); if(!s) return null; const {data,error}=await sb.from("documentos").select("caminho,atualizado,dados").like("caminho","salas/%").order("atualizado",{ascending:false}).limit(25); if(error) throw error; return (data||[]).map(r=>({caminho:r.caminho,code:r.caminho.slice(6).replace(/^vdc-/,"").toUpperCase(),at:r.atualizado,dados:r.dados})); } };
/* ---------- salas online ---------- */
const room={ async join(nome){ await carregar(); const s=await sessao(); const me=(s&&s.user.id)||("anon-"+Math.random().toString(36).slice(2));
  const ch=sb.channel("sala:"+nome,{config:{presence:{key:me}}}); let cbs=[], errs=[], aberto=false, fila=null;
  const peers=()=>{ const st=ch.presenceState(); return Object.keys(st).map(k=>({id:k,presence:st[k][st[k].length-1]})); };
  ch.on("presence",{event:"sync"},()=>{ const pr=peers(); cbs.forEach(f=>f({peers:pr})); });
  await new Promise((res,rej)=>{ ch.subscribe(st=>{ if(st==="SUBSCRIBED"){ aberto=true; res(); if(fila){ ch.track(fila); fila=null; } } else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT"){ if(!aberto) rej(new Error(st)); errs.forEach(f=>f({code:st})); } }); });
  return { async presence(obj){ if(aberto) await ch.track(obj); else fila=obj; }, onPeers(f,e){ cbs.push(f); if(e) errs.push(e); f({peers:peers()}); }, leave(){ sb.removeChannel(ch); } }; } };
const user={ async id(){ const s=await sessao(); return s?s.user.id:null; } };
window.claude={ use:async n=>{ try{ if(n==="user"){ const s=await sessao(); return s?user:null; } if(n==="db"){ const s=await sessao(); return s?db:null; } if(n==="room"){ await carregar(); return room; } }catch(e){} return null; } };
carregar().catch(()=>{});
})();
