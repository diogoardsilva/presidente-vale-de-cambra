/* Base: utilitários, ícones pixel, sons e dados fixos do concelho */
window.V = window.V || {};
(function(V){
"use strict";
V.$ = s => document.querySelector(s);
V.$$ = s => Array.from(document.querySelectorAll(s));
V.esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
V.R = Math.random;
V.ri = (a,b) => Math.floor(a + V.R()*(b-a+1));
V.rf = (a,b) => a + V.R()*(b-a);
V.pick = a => a[Math.floor(V.R()*a.length)];
V.cl = (v,a,b) => Math.max(a, Math.min(b, v));
V.mul = function(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
V.hash = function(s){ let h=2166136261; s=String(s); for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; };
V.fm = function(v){ const s=v<0?"-":""; v=Math.abs(v); if(v>=1e6) return s+(v/1e6).toFixed(2).replace(".",",")+" M€"; if(v>=1e3) return s+Math.round(v/1000)+" mil €"; return s+Math.round(v)+" €"; };
V.pc = (v,d) => (v).toFixed(d||0).replace(".",",")+"%";
V.num = v => Math.round(v).toLocaleString("pt-PT");
V.MES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
V.MESL = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

/* ---------- Ícones pixel (desenhados, sem emojis nem símbolos de texto) ---------- */
const PAL={k:"#1b1a12",w:"#f4efd8",y:"#f2d14b",o:"#d98b2b",r:"#c8443a",g:"#6aa84f",G:"#3f6b2e",b:"#4a7fd0",B:"#2c4f8f",s:"#a9a99a",d:"#5a5a50",n:"#8a5a32",N:"#5e3b20",l:"#d8d2b0",p:"#e0604f",c:"#7fd4e8",v:"#9a6ad0"};
function spr(rows){ const h=rows.length,w=rows[0].length,c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d");
  rows.forEach((r,j)=>{ for(let i=0;i<w;i++){ const ch=r[i]; if(PAL[ch]){ x.fillStyle=PAL[ch]; x.fillRect(i,j,1,1);} } }); return c.toDataURL(); }
V.IC = {
 pedidos:spr(["..kkkkkk..",".kllllllk.",".klkkkklk.",".kllllllk.",".klkkkklk.",".kllllllk.",".klkkllllk",".kllllllk.","kNnnnnnnNk",".kkkkkkkk."]),
 decisoes:spr(["..kkkkkk..",".kyyyyyyk.","kyykkkkyyk","kyyyyykyyk","kyyyykkyyk","kyyykkyyyk","kyyykyyyyk","kyyyyyyyyk",".kyykyyyk.","..kkkkkk.."]),
 obras:spr(["kkkkkkk...","ksssssskk.","kssssssddk","kkkkNkkkk.","....kNk...","....kNk...","....kNk...","....kNk...","....kNk...",".....k...."]),
 ruas:spr(["kkkkkkkkkk","kddddddddk","kddddddddk","kdddyydddk","kddddddddk","kddddddddk","kdddyydddk","kddddddddk","kddddddddk","kkkkkkkkkk"]),
 esgotos:spr(["....kk....","...kbbk...","...kbbk...","..kbbcbk..",".kbbbcbbk.",".kbbbbcbk.","kbbbbbbbbk","kbbbbbbbbk",".kBbbbbBk.","..kkkkkk.."]),
 leis:spr(["..kkkkkk..",".kyyyyyyk.","..kkkkkk..","...knnk...","...knnk...","...knnk...","...knnk...","..kkkkkk..",".kyyyyyyk.","kkkkkkkkkk"]),
 vereacao:spr(["....kk....","...kwwk...","..kwwwwk..",".kkkkkkkk.",".kwkwkwkk.",".kwkwkwkk.",".kwkwkwkk.",".kwkwkwkk.","kkkkkkkkkk","kssssssssk"]),
 financas:spr(["...kkkk...","..kyyyyk..",".kyyoyyyk.",".kyokkyyk.",".kyyookyk.",".kyykkoyk.",".kyyyoyyk.","..kyyyyk..","...kkkk...",".........."]),
 impostos:spr([".kk....kk.","kyyk..kyk.",".kk..kyk..","....kyk...","...kyk....","..kyk.....",".kyk..kk..",".kk..kyyk.","......kk..",".........."]),
 empresas:spr(["kk........","kdk.......","kdk..k..k.","kdkkkdkkdk","kddddddddk","kdyydyydyk","kddddddddk","kdNNddyydk","kdNNddddk.","kkkkkkkkkk"]),
 freguesias:spr(["kkkkkkkkkk","kgggGGkbbk","kggGGGkbbk","kkkkkkkbbk","kyyykGGGGk","kyyykGGGGk","kyyykkkkkk","kkkkkgggkk","kgggggggkk","kkkkkkkkkk"]),
 sondagem:spr(["kkkkkkkkkk","k......yyk","k......yyk","k...gg.yyk","k...gg.yyk","k.rrgg.yyk","k.rrgg.yyk","k.rrgg.yyk","k.rrgg.yyk","kkkkkkkkkk"]),
 relatorios:spr([".kkkkkkk..",".kwwwwwkk.",".kwkkkwwk.",".kwwwwwwk.",".kwkkkkwk.",".kwwwwwwk.",".kwkkkkwk.",".kwwwwwwk.",".kwkkkkwk.",".kkkkkkkk."]),
 noticias:spr(["kkkkkkkkk.","kwwwwwwwkk","kwkkkwwwkw","kwkkkwkwkw","kwwwwwwwkw","kwkkkkkwkw","kwwwwwwwkw","kwkkkkkwkw","kwwwwwwwkk","kkkkkkkkk."]),
 mapa:spr(["..kkkkkk..",".kGGggggk.","kGGgbbgggk","kGgbbbgyyk","kgbbggyyyk","kggggkkyyk","kggggkdkyk",".kgggkkkk.","..kkkkkk..",".........."]),
 ajuda:spr(["..kkkkkk..",".kbbbbbbk.","kbbkkkkbbk","kbbbbbkbbk","kbbbbkkbbk","kbbbkkbbbk","kbbbkbbbbk","kbbbbbbbbk",".kbbkbbbk.","..kkkkkk.."]),
 opcoes:spr(["...kkkk...","..kssssk..","kkkskkskkk","kssk..ksskk".slice(0,10),"ksk....ksk","ksk....ksk","kssk..kssk","kkkskkskkk","..kssssk..","...kkkk..."]),
 coin:spr(["..kkkk..",".kyyyyk.","kyyoyyok","kyoyyyok","kyyyyyok","kyyyyyok",".kooook.","..kkkk.."]),
 heart:spr([".kk..kk.","kppkkppk","kpwppppk","kppppppk",".kppppk.","..kppk..","...kk...","........"]),
 cal:spr(["kkkkkkkk","krrrrrrk","kkkkkkkk","kwkwkwwk","kwwwwwwk","kwkwkwwk","kwwwwwwk","kkkkkkkk"]),
 urna:spr(["..kkkk..","..kwwk..","kkkwwkkk","ksssyssk","kskkkksk","kssssssk","kssssssk","kkkkkkkk"]),
 play:spr(["kk......","kykk....","kyyykk..","kyyyyykk","kyyyyykk","kyyykk..","kykk....","kk......"]),
 pause:spr(["kkk.kkk.","kyk.kyk.","kyk.kyk.","kyk.kyk.","kyk.kyk.","kyk.kyk.","kyk.kyk.","kkk.kkk."]),
 fast:spr(["k...k...","kk..kk..","kykkkykk","kyyykyyk","kyyykyyk","kykkkykk","kk..kk..","k...k..."]),
 fx:spr(["kk....kk","kwk..kwk",".kwkkwk.","..kwwk..","..kwwk..",".kwkkwk.","kwk..kwk","kk....kk"]),
 mais:spr(["...kk...","...kwk..","kkkkwkkk","kwwwwwwk","kkkkwkkk","...kwk..","...kk...","........"]),
 menos:spr(["........","........","kkkkkkkk","kwwwwwwk","kkkkkkkk","........","........","........"]),
 tudo:spr(["kkk..kkk","kwk..kwk","kkk..kkk","........","........","kkk..kkk","kwk..kwk","kkk..kkk"]),
 som:spr(["....k...","...kk.k.","kkkwk..k","kwwwk.k.","kwwwk.k.","kkkwk..k","...kk.k.","....k..."]),
 mudo:spr(["....k...","...kk...","kkkwk.kk","kwwwk...","kwwwk...","kkkwk.kk","...kk...","....k..."]),
 musica:spr(["...kkkkk","...kwwwk","...kkkkk","...k...k","...k...k",".kkk.kkk","kwwkkwwk",".kk..kk."]),
 tela:spr(["kkkkkkkk","kw....wk","k......k","k......k","k......k","k......k","kw....wk","kkkkkkkk"]),
 alerta:spr(["...kk...","..kyyk..","..kykk..",".kyykyk.",".kyykyk.","kyyyyyyk","kyyykyyk","kkkkkkkk"]),
 fogo:spr(["...k....","..kok...","..koyk..",".kooyk..",".koyyok.","kooyyook","koyyyyok",".kkkkkk."]),
 gota:spr(["...kk...","..kbbk..","..kbbk..",".kbbcbk.",".kbbbcbk","kbbbbbbk",".kbbbbk.","..kkkk.."]),
 bom:spr(["......kk",".....kgk","....kgk.","kk.kgk..","kgkkgk..",".kggk...","..kgk...","...k...."]),
 mau:spr(["kk....kk","kpk..kpk",".kpkkpk.","..kppk..","..kppk..",".kpkkpk.","kpk..kpk","kk....kk"]),
 info:spr(["..kkkk..",".kbwwbk.","kbbkkbbk","kbbbbbbk","kbbwwbbk","kbbwwbbk",".kbwwbk.","..kkkk.."]),
 campanha:spr(["kk......","kykkk...","kyyyykk.","kyyyyyyk","kyyyyykk","kykkk...","kk......","kk......"]),
 debate:spr(["kkkkk...","kwwwk...","kwwwkkkk","kkwkkwwk","..kkwwwk","...kwwwk","...kkkwk","......kk"]),
 construir:spr(["kkkkkkkkk.","kyyyyyyyyk","kkkkykkkk.","....yk....","....yk.kk.","....yk.kdk","....yk.kdk","...kyyk.k.","..kssssk..","..kkkkkk.."]),
 transportes:spr([".kkkkkkkk.","kbbbbbbbbk","kbwwbwwbbk","kbwwbwwbbk","kbbbbbbbbk","kbbbbbbbbk","kyybbbbyyk","kkkkkkkkkk",".kdk..kdk.","..k....k.."]),
 comunicacao:spr(["........k.",".......kk.","kk...kkyk.","kwk.kyyyk.","kwkkyyyyk.","kwkkyyyyk.","kwk.kyyyk.","kk...kkyk.","..k....kk.","..k.....k."]),
 grupo:spr(["..kk.kk.",".kwwkwwk",".kwwkwwk","..kk.kk.",".kbbkrrk","kbbbkrrk","kbbbkrrk","kkkkkkkk"]),
};

/* ---------- Som (sintetizado, sem ficheiros) ---------- */
const AU = V.AU = { ctx:null, on:true, mus:false, vol:0.5, musTimer:null };
function ctx(){ if(!AU.ctx){ const C=window.AudioContext||window.webkitAudioContext; if(!C) return null; try{ AU.ctx=new C(); AU.master=AU.ctx.createGain(); AU.master.gain.value=AU.vol; AU.master.connect(AU.ctx.destination);}catch(e){ return null; } } if(AU.ctx.state==="suspended") AU.ctx.resume().catch(()=>{}); return AU.ctx; }
/* desbloquear o som: o iPhone e o iPad só deixam tocar depois de um toque, e o botão de silêncio corta o som da página
   se não houver um elemento de áudio a tocar; por isso toca-se um som mudo num <audio> e num buffer */
let silentEl=null;
function unlockNow(){ const c=ctx(); try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}
 if(c){ try{ const b=c.createBuffer(1,1,22050), s=c.createBufferSource(); s.buffer=b; s.connect(c.destination); s.start(0); }catch(e){} if(c.state!=="running") c.resume().catch(()=>{}); }
 try{ if(!silentEl){ silentEl=document.createElement("audio"); silentEl.setAttribute("playsinline",""); silentEl.loop=true; silentEl.src="data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"; silentEl.volume=0.01; } const pr=silentEl.play(); if(pr&&pr.catch) pr.catch(()=>{}); }catch(e){}
 if(c&&c.state==="running"){ ["touchend","click","keydown","pointerup"].forEach(ev=>document.removeEventListener(ev,unlockNow,true)); AU.ok=true; } }
["touchend","click","keydown","pointerup"].forEach(ev=>document.addEventListener(ev,unlockNow,true));
document.addEventListener("visibilitychange",()=>{ if(!document.hidden&&AU.ctx&&AU.ctx.state!=="running") AU.ctx.resume().catch(()=>{}); });
V.audioUnlock = function(){ unlockNow(); };
V.somEstado = function(){ return AU.ctx?AU.ctx.state:"sem"; };
function tone(f,d,type,vol,when,slide){ const c=ctx(); if(!c) return; const t=c.currentTime+(when||0); const o=c.createOscillator(), g=c.createGain(); o.type=type||"square"; o.frequency.setValueAtTime(f,t); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t+d); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||0.12,t+0.01); g.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(g); g.connect(AU.master); o.start(t); o.stop(t+d+0.02); }
function noise(d,vol,when,hp){ const c=ctx(); if(!c) return; const t=c.currentTime+(when||0); const n=Math.floor(c.sampleRate*d), b=c.createBuffer(1,n,c.sampleRate), a=b.getChannelData(0); for(let i=0;i<n;i++) a[i]=(Math.random()*2-1)*(1-i/n); const s=c.createBufferSource(); s.buffer=b; const f=c.createBiquadFilter(); f.type="bandpass"; f.frequency.value=hp||1200; const g=c.createGain(); g.gain.value=vol||0.15; s.connect(f); f.connect(g); g.connect(AU.master); s.start(t); }
const SFX = {
 click(){ tone(660,0.05,"square",0.06); },
 open(){ tone(440,0.06,"square",0.06); tone(660,0.08,"square",0.06,0.05); },
 close(){ tone(520,0.06,"square",0.05); tone(360,0.08,"square",0.05,0.05); },
 ok(){ [784,988,1319].forEach((f,i)=>tone(f,0.09,"square",0.07,i*0.07)); },
 no(){ tone(196,0.22,"sawtooth",0.07,0,120); },
 coin(){ tone(988,0.07,"square",0.07); tone(1319,0.16,"square",0.07,0.07); },
 alert(){ for(let i=0;i<3;i++){ tone(880,0.11,"square",0.1,i*0.26); tone(660,0.11,"square",0.1,i*0.26+0.13);} },
 bad(){ tone(330,0.15,"triangle",0.1); tone(247,0.3,"triangle",0.1,0.14); },
 good(){ tone(523,0.08,"triangle",0.1); tone(659,0.08,"triangle",0.1,0.08); tone(784,0.18,"triangle",0.1,0.16); },
 news(){ tone(1046,0.12,"sine",0.08); tone(1568,0.25,"sine",0.06,0.06); },
 tick(){ tone(1400,0.025,"square",0.025); },
 build(){ for(let i=0;i<3;i++) noise(0.05,0.2,i*0.14,2500); },
 done(){ [523,659,784,1046].forEach((f,i)=>tone(f,0.12,"square",0.08,i*0.09)); },
 crowd(){ for(let i=0;i<14;i++) noise(0.18,0.06,i*0.07,1500+Math.random()*1500); },
 boo(){ tone(140,0.6,"sawtooth",0.08,0,110); noise(0.5,0.05,0,400); },
 win(){ [523,659,784,1046,784,1046,1319].forEach((f,i)=>tone(f,0.16,"square",0.09,i*0.13)); this.crowd(); },
 lose(){ [494,466,440,392].forEach((f,i)=>tone(f,0.35,"triangle",0.1,i*0.3)); },
 fire(){ for(let i=0;i<4;i++) tone(950,0.2,"sawtooth",0.07,i*0.3,650); },
 water(){ for(let i=0;i<4;i++) tone(500+Math.random()*400,0.06,"sine",0.08,i*0.08,1400); },
 vote(yes){ yes?tone(880,0.08,"square",0.06):tone(220,0.12,"square",0.06); },
 page(){ noise(0.08,0.06,0,3000); },
 pop(){ tone(520,0.05,"sine",0.08,0,900); },
 swoosh(){ noise(0.18,0.08,0,1800); },
 bus(){ tone(110,0.4,"sawtooth",0.04,0,90); noise(0.3,0.04,0.05,600); },
 sino(){ [0,0.6].forEach(w=>{ tone(659,1.2,"sine",0.06,w); tone(1318,0.8,"sine",0.02,w); }); },
 plane(){ tone(180,1.4,"sawtooth",0.03,0,260); noise(1.2,0.03,0,900); },
 select(){ tone(880,0.04,"square",0.04); tone(1175,0.05,"square",0.04,0.04); },
 money(){ [1319,1568,2093].forEach((f,i)=>tone(f,0.06,"square",0.05,i*0.05)); }
};
/* sons de navegação (abrir, fechar, tocar em botões) ficam desligados por defeito: só soam as coisas que importam */
const UI_SONS={click:1,open:1,close:1,page:1,select:1,pop:1,swoosh:1,tick:1};
try{ AU.botoes=localStorage.getItem("vdc-bot")==="1"; }catch(e){ AU.botoes=false; }
let lastS={};
V.sfx = function(n,a){ if(!AU.on) return; if(UI_SONS[n]&&!AU.botoes) return; const now=performance.now(); if(lastS[n]&&now-lastS[n]<180) return; lastS[n]=now; try{ const f=SFX[n]; if(f) f.call(SFX,a); }catch(e){} };
/* música: três temas gerados ao vivo (guitarra dedilhada ao estilo português, baixo, percussão leve) */
const mf = n => 440*Math.pow(2,(n-69)/12);
function pluck(f,d,vol,when){ const c=ctx(); if(!c) return; const t=c.currentTime+when; [0,4].forEach((det,k)=>{ const o=c.createOscillator(), g=c.createGain(), fl=c.createBiquadFilter(); o.type=k?"sawtooth":"triangle"; o.frequency.setValueAtTime(f,t); o.detune.value=det; fl.type="lowpass"; fl.frequency.setValueAtTime(3200,t); fl.frequency.exponentialRampToValueAtTime(600,t+d); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol*(k?0.35:1),t+0.006); g.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(fl); fl.connect(g); g.connect(AU.musBus||AU.master); o.start(t); o.stop(t+d+0.05); }); }
function soft(f,d,type,vol,when){ const c=ctx(); if(!c) return; const t=c.currentTime+when; const o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(vol,t+Math.min(0.08,d*0.3)); g.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(g); g.connect(AU.musBus||AU.master); o.start(t); o.stop(t+d+0.05); }
function kick(when,vol){ const c=ctx(); if(!c) return; const t=c.currentTime+when; const o=c.createOscillator(), g=c.createGain(); o.frequency.setValueAtTime(140,t); o.frequency.exponentialRampToValueAtTime(45,t+0.15); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0001,t+0.18); o.connect(g); g.connect(AU.musBus||AU.master); o.start(t); o.stop(t+0.2); }
function hat(when,vol,len,hp){ const c=ctx(); if(!c) return; const t=c.currentTime+when; const n=Math.floor(c.sampleRate*(len||0.04)), b=c.createBuffer(1,n,c.sampleRate), a=b.getChannelData(0); for(let i=0;i<n;i++) a[i]=(Math.random()*2-1)*(1-i/n); const sN=c.createBufferSource(); sN.buffer=b; const f=c.createBiquadFilter(); f.type="highpass"; f.frequency.value=hp||7000; const g=c.createGain(); g.gain.value=vol; sN.connect(f); f.connect(g); g.connect(AU.musBus||AU.master); sN.start(t); }
const SONGS={
 calmo:{dt:0.24,chords:[[57,60,64],[50,53,57],[55,59,62],[48,52,55],[53,57,60],[50,53,57],[52,56,59],[57,60,64]],scale:[69,71,72,74,76,77,79,81],pat:[0,2,1,2,0,2,1,2],perc:0,mel:0.4},
 guitarra:{dt:0.21,chords:[[50,53,57],[45,49,52],[50,53,57],[55,58,62],[50,53,57],[45,49,52],[45,49,52],[50,53,57]],scale:[62,64,65,67,69,70,73,74],pat:[0,1,2,1,2,1,0,2],perc:0,mel:0.55},
 vira:{dt:0.15,chords:[[50,54,57],[45,49,52],[50,54,57],[43,47,50],[50,54,57],[45,49,52],[45,49,52],[50,54,57]],scale:[74,76,78,79,81,83,85,86],pat:[0,1,2,0,1,2],perc:1,mel:0.5},
 noite:{dt:0.33,chords:[[52,55,59],[48,52,55],[43,47,50],[50,54,57]],scale:[64,66,67,69,71,72,74,76],pat:[0,1,2,1,0,1,2,1],perc:0,mel:0.3},
 campanha:{dt:0.17,chords:[[48,52,55],[55,59,62],[57,60,64],[53,57,60],[48,52,55],[55,59,62],[53,57,60],[55,59,62]],scale:[72,74,76,77,79,81,83,84],pat:[0,1,2,1,0,1,2,1],perc:2,mel:0.55},
 marcha:{dt:0.15,chords:[[53,57,60],[48,52,55],[53,57,60],[46,50,53],[53,57,60],[48,52,55],[48,52,55],[53,57,60]],scale:[77,79,81,82,84,86,88,89],pat:[0,2,1,2,0,2,1,2],perc:2,mel:0.6},
 tensao:{dt:0.3,chords:[[57,60,64],[53,57,60],[50,53,57],[52,56,59]],scale:[69,71,72,74,76,77,80,81],pat:[0,1,2,1,0,1,2,1],perc:1,mel:0.25},
 tensao2:{dt:0.34,chords:[[48,51,55],[44,48,51],[46,50,53],[43,47,50]],scale:[60,62,63,65,67,68,71,72],pat:[0,1,2,1,0,1,2,1],perc:1,mel:0.2}};
const TEMAS={calmo:["calmo","guitarra","vira","noite"],campanha:["campanha","marcha"],tensao:["tensao","tensao2"]};
let step=0,nextT=0,curTema="calmo",curIdx=0,curSong="calmo",melSeed=7;
function mrand(){ melSeed=(melSeed*16807)%2147483647; return melSeed/2147483647; }
function schedule(){ const c=AU.ctx; if(!c||!AU.mus) return; if(!AU.on||c.state!=="running"){ nextT=c.currentTime+0.05; return; } let S=SONGS[curSong];
 while(nextT < c.currentTime+0.3){ const spb=S.pat.length, nb=S.chords.length, barAbs=Math.floor(step/spb);
  if(barAbs>=nb*3){ curIdx=(curIdx+1)%TEMAS[curTema].length; curSong=TEMAS[curTema][curIdx]; S=SONGS[curSong]; step=0; nextT+=0.6; continue; }
  const bar=barAbs%nb, s=step%spb, when=Math.max(0,nextT-c.currentTime); const ch=S.chords[bar];
  if(s===0||s===Math.floor(spb/2)) soft(mf(ch[0]-12),S.dt*(spb/2)*0.9,"triangle",0.09,when);
  pluck(mf(ch[S.pat[s]]+(s>=spb/2&&spb===8?12:0)),S.dt*2.6,0.045,when);
  if(s%2===0&&mrand()<S.mel){ const n=S.scale[Math.floor(mrand()*S.scale.length)]; soft(mf(n),S.dt*(mrand()<.3?3:1.6),"sine",0.035,when); }
  if(S.perc===2){ if(s===0||s===spb/2) kick(when,0.12); if(s===2||s===6) hat(when,0.05,0.08,2500); hat(when,0.018); }
  else if(S.perc===1){ if(s===0) kick(when,0.07); if(s%2) hat(when,0.01); }
  nextT+=S.dt; step++; } }
V.musica = function(on){ AU.mus=on; clearInterval(AU.musTimer); if(on){ const c=ctx(); if(!c) return; if(!AU.musBus){ AU.musBus=c.createGain(); AU.musBus.gain.value=0.8; AU.musBus.connect(AU.master); } nextT=c.currentTime+0.05; AU.musTimer=setInterval(schedule,100); } };
V.musicaTema = function(n){ if(!TEMAS[n]||n===curTema) return; curTema=n; curIdx=0; curSong=TEMAS[n][0]; step=0; };
V.musicaSeguinte = function(){ curIdx=(curIdx+1)%TEMAS[curTema].length; curSong=TEMAS[curTema][curIdx]; step=0; return curSong; };
/* ambiente: chuva, pássaros, grilos */
AU.amb=true; let rainSrc=null, rainGain=null;
V.ambiente = function(o){ if(!AU.on||!AU.amb){ if(rainGain) rainGain.gain.value=0; return; } const c=AU.ctx; if(!c||c.state!=="running") return;
 if(!rainGain){ const n=c.sampleRate*2, b=c.createBuffer(1,n,c.sampleRate), a=b.getChannelData(0); let l=0; for(let i=0;i<n;i++){ l=l*0.6+(Math.random()*2-1)*0.4; a[i]=l; } rainSrc=c.createBufferSource(); rainSrc.buffer=b; rainSrc.loop=true; const f=c.createBiquadFilter(); f.type="lowpass"; f.frequency.value=1800; rainGain=c.createGain(); rainGain.gain.value=0; rainSrc.connect(f); f.connect(rainGain); rainGain.connect(AU.master); rainSrc.start(); }
 rainGain.gain.setTargetAtTime(o.chuva?0.09:0,c.currentTime,0.8);
 if(!o.chuva&&!o.noite&&Math.random()<0.004){ const b=2400+Math.random()*1400; for(let k=0;k<2+Math.floor(Math.random()*3);k++) tone(b+Math.random()*300,0.06,"sine",0.025,k*0.09,b*1.3); }
 if(o.noite&&Math.random()<0.01){ for(let k=0;k<3;k++) tone(4200,0.03,"square",0.006,k*0.06); } };
V.vibrar = function(p){ try{ if(navigator.vibrate) navigator.vibrate(p); }catch(e){} };

/* ---------- Dados fixos do concelho ---------- */
/* População: INE, Censos 2021. Áreas: CAOP (DGT). Resultados 2025: SGMAI / imprensa regional. */
V.FREG = [
 {id:"spc",nome:"São Pedro de Castelões",curto:"Castelões",pop:6831,san:82,desc:"A freguesia mais populosa do concelho. Faz parte da cidade. Padarias, colchões e indústria ligeira."},
 {id:"vc",nome:"Vila Chã, Codal e Vila Cova de Perrinho",curto:"Vila Chã",pop:5348,san:90,desc:"União de freguesias com parte da cidade. Em Codal fica a Vicaima; em Vila Cova de Perrinho a zona industrial do Rossio."},
 {id:"mac",nome:"Macieira de Cambra",curto:"Macieira",pop:4390,san:86,desc:"Antiga sede do concelho de Cambra, até 1926. Faz parte da cidade."},
 {id:"roge",nome:"Roge",curto:"Roge",pop:1540,san:60,desc:"Moinhos de água no Caima e a aldeia de Trebilhadouro. Orago: Santa Isabel."},
 {id:"cep",nome:"Cepelos",curto:"Cepelos",pop:1157,san:55,desc:"Margem esquerda do rio Caima. Faz fronteira com Arouca. Freguesia alta."},
 {id:"junq",nome:"Junqueira",curto:"Junqueira",pop:834,san:50,desc:"Aldeias de encosta e a zona industrial da Calvela."},
 {id:"aroes",nome:"Arões",curto:"Arões",pop:1169,san:35,desc:"Freguesia de montanha, a maior do concelho. Cabrito da Gralheira e carne arouquesa."},
];
V.FI = {}; V.FREG.forEach((f,i)=>V.FI[f.id]=i);
V.URB = ["spc","vc","mac"]; V.RUR = ["roge","cep","junq","aroes"];
/* percentagem de pessoas com 65+ anos (INE 2021, onde publicado; restantes estimadas) */
V.IDOSOS = {spc:27,vc:27,mac:27.3,roge:30.3,cep:32.3,junq:36.5,aroes:43.4};
/* Partidos */
V.PART = {
 cds:{nome:"CDS-PP",cor:"#1f6fb8",ideo:4},
 psd:{nome:"PSD",cor:"#f28a2b",ideo:3.5},
 ps:{nome:"PS",cor:"#e0485a",ideo:2},
 ch:{nome:"Chega",cor:"#2b3a7a",ideo:5},
 cdu:{nome:"CDU",cor:"#b52a2a",ideo:0.5},
 il:{nome:"IL",cor:"#00aeef",ideo:4.2},
 be:{nome:"BE",cor:"#8a1538",ideo:1},
 livre:{nome:"Livre",cor:"#7ab648",ideo:1.5},
};
V.OPP = ["cds","psd","ps","ch","cdu"];
/* Resultados reais 2025 (%). Câmara Municipal e Juntas de Freguesia. */
V.R2025 = {
 camara:{cds:38.54,psd:36.55,ps:11.85,ch:9.49,cdu:0.9},
 am:{psd:37.69,cds:36.39,ps:11.92,ch:9.94},
 juntas:{
  aroes:{psd:50.37,cds:38.99,ch:6.93},
  cep:{psd:44.73,cds:36.42,ps:9.25,ch:6.21,cdu:0.59},
  junq:{psd:47.83,cds:44.27,ch:4.18},
  mac:{ps:48.28,psd:21.72,cds:16,ch:10.27},
  roge:{psd:54.39,cds:25.54,ch:16.04},
  spc:{cds:49.28,psd:30.22,ps:9.8,ch:7.14},
  vc:{cds:39.8,psd:34.24,ps:11.3,ch:10.53,cdu:1.11}
 },
 camara2021:{cds:58.19,ps:19.67,psd:14.05,be:1.45,ch:1.28}
};
V.IDEOS = [["esq","Esquerda",0.8],["cesq","Centro-esquerda",2],["centro","Centro",2.8],["cdir","Centro-direita",3.8],["dir","Direita",4.7],["indep","Independente, sem ideologia",2.8]];
/* posição dos partidos sobre temas, de -1 a 1 (usado nas votações da vereação e da Assembleia) */
V.STANCE = {
 cds:{empresa:.6,ambiente:-.2,social:.1,obra:.4,divida:-.5,"imp-":.8,"imp+":-.8,rural:.7,cultura:.2,seguranca:.4,privado:.4},
 psd:{empresa:.7,ambiente:-.1,social:.1,obra:.6,divida:-.3,"imp-":.6,"imp+":-.6,rural:.4,cultura:.2,seguranca:.3,privado:.5},
 ps:{empresa:.2,ambiente:.4,social:.8,obra:.3,divida:0,"imp-":-.2,"imp+":.2,rural:.1,cultura:.5,seguranca:0,privado:-.3},
 ch:{empresa:.3,ambiente:-.5,social:-.2,obra:.1,divida:-.7,"imp-":.9,"imp+":-.9,rural:.3,cultura:-.3,seguranca:.9,privado:.2},
 cdu:{empresa:-.4,ambiente:.5,social:.9,obra:.3,divida:.2,"imp-":-.4,"imp+":.3,rural:.3,cultura:.6,seguranca:-.2,privado:-.8},
};
})(window.V);
