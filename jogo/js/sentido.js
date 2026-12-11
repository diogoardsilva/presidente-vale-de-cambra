/* Cada coisa na sua época: o Natal não aparece em abril, os incêndios são no verão, as cheias no inverno. */
(function(V){
"use strict";
const R=(a,b)=>{ const o=[]; for(let m=a;m!==b;m=(m+1)%12) o.push(m); o.push(b); return o; };
const REGRAS=[
 [/natal|consoada|pres[eé]pio|bolo-rei|mercadinho de natal|ilumina[cç][aã]o de natal/i,[10,11]],
 [/passagem de ano|r[eé]veillon|fim de ano/i,[11,0]],
 [/carnaval|corso/i,[1,2]],
 [/p[aá]scoa|folar|compasso|semana santa/i,[2,3]],
 [/santos populares|s[aã]o jo[aã]o|santo ant[oó]nio|sardinhada|marchas populares/i,[5,6]],
 [/inc[eê]ndio(s)? (florest|rural|na serra|no mato)|fogo (na serra|florestal|no mato)|[eé]poca de inc[eê]ndios|fogo da serra|queimada/i,R(5,9)],
 [/onda de calor|calor extremo|\bseca\b|falta de [aá]gua para regar|rega das hortas/i,R(5,8)],
 [/neve|nev[aã]o|geada|gelo na estrada|estradas geladas/i,[11,0,1,2]],
 [/\bcheias?\b(?! de)|inunda[cç]|temporal|tempestade|enxurrada|chuva forte|transbord/i,R(9,3)],
 [/praia fluvial|piscina ao ar livre|banhistas|nadador-salvador|[eé]poca balnear/i,R(5,8)],
 [/in[ií]cio do ano letivo|regresso [aà]s aulas|ano letivo come[cç]a/i,[7,8,9]],
 [/exames nacionais/i,[5,6]],
 [/f[eé]rias escolares|campo de f[eé]rias|atl de ver[aã]o/i,[5,6,7]],
 [/vindima/i,[8,9]],
 [/magusto|castanhas|s[aã]o martinho/i,[9,10]],
 [/halloween|dia das bruxas/i,[9]],
 [/desfolhada|colheita do milho/i,[8,9]],
 [/or[cç]amento municipal para|aprova[cç][aã]o do or[cç]amento/i,[9,10,11]],
 [/arraial|romaria|procis|festa (de|do|da|em honra)|festas de ver[aã]o/i,R(4,9)],
 [/gripe|v[ií]rus respirat/i,R(10,2)],
 [/p[oó]len|alergias/i,R(2,5)],
 [/abertura da (época de )?ca[cç]a/i,[7,8,9]],
 [/[eé]poca de ca[cç]a|ca[cç]adores/i,R(7,0)],
 [/javali/i,R(7,1)],
 [/limpeza (de|dos) terrenos|faixas de gest[aã]o de combust/i,R(1,5)],
 [/escuteiros acampam|acampamento de ver[aã]o/i,R(5,8)]
];
V.mesesDe=function(c){ if(c[8]&&c[8].length) return c[8]; const txt=(c[4]||"")+" "+(c[5]||""); for(const [re,ms] of REGRAS) if(re.test(txt)) return ms; return null; };
V.mesOK=function(c,m){ const ms=V.mesesDe(c); return !ms||ms.includes(m); };
V.textoOK=function(txt,m){ for(const [re,ms] of REGRAS) if(re.test(txt)) return ms.includes(m); return true; };
})(window.V);
