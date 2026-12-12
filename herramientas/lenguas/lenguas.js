// Arma un tablero con todas sus lenguas: node lenguas.js original.html dict.json base salida.html
// dict.json: { "<trozo original>": { "es": "...", "en": "...", "pt": "..." } }
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),walk=require(process.env.ACORN_WALK||'acorn-walk');
const [,,ORIG,DICT,BASE,SAL]=process.argv;
let html=fs.readFileSync(ORIG,'utf8');
const D=JSON.parse(fs.readFileSync(DICT,'utf8'));
const PH='\u0000';
const {trozosDe}=require('./trozos-lib.js');
const LENGUAS=['es','en','pt']; // 12 dic. 2026: todos los tableros con ES / EN / PT (Arley)
const otras=LENGUAS.filter(l=>l!==BASE);
// glosas paralelas: si la traducción repite una frase que ya está en la lengua meta del tablero, se deja vacía
const tok=t=>new Set((t.toLowerCase().replace(/<[^>]*>/g,' ').match(/[\p{L}]+/gu)||[]));
let META=[];
function repetida(v,M){const a=tok(v);if(a.size<2)return false;
  for(const b of M){if(a.size<4||b.size<4){if(a.size===b.size&&[...a].every(w=>b.has(w)))return true;continue}let k=0;for(const w of a)if(b.has(w))k++;const sa=a.size-k,sb=b.size-k;if(k>=3&&sa<=2&&sb<=3&&k/Math.min(a.size,b.size)>=0.7)return true}return false}
function aplicar(str,l,cuenta,herm){const tr=trozosDe(str);let s=str;
  for(let i=tr.length-1;i>=0;i--){const x=tr[i];const e=D[x.t];let v=e&&e[l];
    if(v===undefined||v===x.t)continue;
    if(l==="es"&&herm&&herm.length&&!x.t.includes(PH)&&repetida(v,herm)){if(process.env.VER)console.error("VACÍA:",x.t.slice(0,70),"|",v.slice(0,60));v="";cuenta.dup=(cuenta.dup||0)+1}
    if((x.t.split(PH).length)!==(v.split(PH).length)){console.error('PH distinto:',JSON.stringify(x.t),'->',JSON.stringify(v));continue}
    s=s.slice(0,x.a)+v+s.slice(x.b);cuenta.n++}
  return s}
const escS=(s,q)=>s.replace(/\\/g,'\\\\').replace(new RegExp(q,'g'),'\\'+q).replace(/\n/g,'\\n').replace(/\r/g,'\\r').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
const escT=s=>s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
function traducirCodigo(code,l,cuenta){const ast=acorn.parse(code,{ecmaVersion:'latest'});const reps=[];
  walk.fullAncestor(ast,(node,st,anc)=>{
    if(node.type==='Literal'&&typeof node.value==='string'){const par=anc[anc.length-2];let herm=null;
      const ok=e=>e&&e.type==='Literal'&&typeof e.value==='string'&&!(D[e.value]&&D[e.value].es);
      if(par&&par.type==='Property'&&par.value===node&&/^(en|pt|g|gl|tr|trad|glosa)$/.test(par.key.name||par.key.value)){const ob=anc[anc.length-3];if(ob&&ob.type==='ObjectExpression')herm=ob.properties.map(q=>q.value).filter(e=>e!==node&&ok(e)).map(e=>tok(e.value))}
      if(par&&par.type==='ArrayExpression')herm=par.elements.filter(e=>e&&e!==node&&e.type==='Literal'&&typeof e.value==='string'&&!(D[e.value]&&D[e.value].es)).map(e=>tok(e.value));
      const v=aplicar(node.value,l,cuenta,herm);if(v!==node.value){const q=code[node.start];reps.push([node.start,node.end,q+escS(v,q)+q])}}
    if(node.type==='TemplateLiteral'){const full=node.quasis.map(q=>q.value.cooked).join(PH);const v=aplicar(full,l,cuenta);
      if(v!==full){const parts=v.split(PH);node.quasis.forEach((q,i)=>{if(parts[i]!==q.value.cooked)reps.push([q.start,q.end,escT(parts[i])])})}}
  });
  reps.sort((a,b)=>b[0]-a[0]);let out=code;for(const [a,b,t] of reps)out=out.slice(0,a)+t+out.slice(b);
  acorn.parse(out,{ecmaVersion:'latest'});return out}
// el mapa viejo de consignas entra al diccionario (sin pisar lo que ya hay) y se quita
{const mm=html.match(/<script id="laConsignas">window\.LA_CONSIGNAS=([\s\S]*?);?<\/script>/);if(mm){try{const C=JSON.parse(mm[1]);for(const [k,v] of Object.entries(C.t||{}))for(const l in v)if(v[l]&&!(D[k]&&D[k][l]))(D[k]=D[k]||{})[l]=v[l]}catch(e){console.error('mapa viejo ilegible',e.message)}}}
html=html.replace(/<script id="laConsignas">[\s\S]*?<\/script>\n?/,'');
// el script principal: el inline más largo
const reS=/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;let m,mejor=null;
while((m=reS.exec(html)))if(!mejor||m[2].length>mejor[2].length)mejor={i:m.index,len:m[0].length,0:m[0],2:m[2]};
const code=mejor[2];
{const todos=[];const ast0=acorn.parse(code,{ecmaVersion:'latest'});
 walk.full(ast0,n=>{if(n.type==='Literal'&&typeof n.value==='string')for(const t of trozosDe(n.value))todos.push(t.t)});
 META=todos.filter(t=>!D[t]||!D[t].es).map(tok)}
const variantes={};const stats={};
for(const l of otras){const c={n:0};variantes[l]=traducirCodigo(code,l,c);stats[l]=c.n+(c.dup?' (glosas vacías '+c.dup+')':'')}
// textos del HTML estático y atributos
const body=html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'');
const est={};for(const l of otras){est[l]={};
  for(const x of trozosDe(body)){const e=D[x.t];if(e&&e[l]&&e[l]!==x.t)est[l][x.t]=e[l]}
  for(const a of body.matchAll(/\b(?:title|aria-label|placeholder|alt)="([^"]+)"/g)){const e=D[a[1]];if(e&&e[l]&&e[l]!==a[1])est[l][a[1]]=e[l]}}
const runner=fs.readFileSync(__dirname+'/runner.js','utf8');
const cfg={base:BASE,hay:LENGUAS,estatico:est};
let bloque=`<script type="text/plain" id="laMotor">${code}</script>\n`;
for(const l of otras)bloque+=`<script type="text/plain" id="laMotor-${l}">${variantes[l]}</script>\n`;
bloque+=`<script id="laLenguas">window.LA_LENGUAS=${JSON.stringify(cfg).replace(/<\//g,'<\\/')};\n${runner}</script>`;
for(const l of otras)if(/<\/script/i.test(variantes[l]))throw new Error('</script en variante');
html=html.slice(0,mejor.i)+bloque+html.slice(mejor.i+mejor.len);
fs.writeFileSync(SAL,html);console.log(SAL,JSON.stringify(stats),Object.fromEntries(otras.map(l=>[l,Object.keys(est[l]).length])));
