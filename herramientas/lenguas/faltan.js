// Lista los textos de un tablero que todavía no tienen traducción a la lengua l en el diccionario.
// Uso: node faltan.js tablero.html diccionario.json es   -> una línea por texto (¤ = hueco de ${...})
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),walk=require(process.env.ACORN_WALK||'acorn-walk');
const {trozosDe}=require('./trozos-lib.js');const L=require('./lengua.js');
const [,,F,DIC,l]=process.argv;const html=fs.readFileSync(F,'utf8');const D=fs.existsSync(DIC)?JSON.parse(fs.readFileSync(DIC,'utf8')):{};
const vistos=new Set();const sal=t=>{if(vistos.has(t))return;vistos.add(t);if(D[t]&&D[t][l]!==undefined)return;const g=L(t);if(!g||g===l)return;if(/^[#.@]|^[a-z]+\/$|^(Escape|Enter|Arrow\w+|NFD|use strict)$/.test(t))return;console.log(t.replace(/\u0000/g,'¤'))};
const reS=/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;let m;
while((m=reS.exec(html))){if(/type="text\/plain"/.test(m[1])||/LA_CONSIGNAS|LA_LENGUAS/.test(m[2].slice(0,40)))continue;let ast;try{ast=acorn.parse(m[2],{ecmaVersion:'latest'})}catch(e){continue}
 walk.full(ast,n=>{if(n.type==='Literal'&&typeof n.value==='string')for(const t of trozosDe(n.value))sal(t.t);if(n.type==='TemplateLiteral')for(const t of trozosDe(n.quasis.map(q=>q.value.cooked).join('\u0000')))sal(t.t)})}
const body=html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'');
for(const t of trozosDe(body))sal(t.t);for(const a of body.matchAll(/\b(?:title|aria-label|placeholder|alt)="([^"]+)"/g))sal(a[1]);
