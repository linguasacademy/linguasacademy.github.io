// Lista los trozos que siguen en otra lengua en la variante l de un tablero armado
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn'),walk=require(process.env.ACORN_WALK||'acorn-walk');
const {trozosDe}=require('./trozos-lib.js');const L=require('./lengua.js');
const [,,F,l]=process.argv;const html=fs.readFileSync(F,'utf8');
const cfg=JSON.parse(html.match(/window\.LA_LENGUAS=(\{.*?\});\n/)[1]);
const id=l===cfg.base?'laMotor':'laMotor-'+l;
const code=html.match(new RegExp('<script type="text/plain" id="'+id+'">([\\s\\S]*?)</script>'))[1];
const out=new Set();const ast=acorn.parse(code,{ecmaVersion:'latest'});
walk.full(ast,n=>{if(n.type==='Literal'&&typeof n.value==='string')for(const t of trozosDe(n.value))out.add(t.t);
 if(n.type==='TemplateLiteral')for(const t of trozosDe(n.quasis.map(q=>q.value.cooked).join('\u0000')))out.add(t.t)});
const body=html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'');
const est=cfg.estatico[l]||{};
for(const t of trozosDe(body))out.add(est[t.t]||t.t);
for(const a of body.matchAll(/\b(?:title|aria-label|placeholder|alt)="([^"]+)"/g))out.add(est[a[1]]||a[1]);
for(const t of out){const g=L(t);if(g&&g!==l)console.log(g+'\t'+JSON.stringify(t).slice(0,160))}
