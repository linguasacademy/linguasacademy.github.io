// Extrae las consignas (instr, para, pasos, TXT) del script de un tablero original.
const fs=require('fs');
const src=fs.readFileSync(process.argv[2],'utf8');
function lit(s,i){ // parse JS string literal at s[i]
  const q=s[i];let j=i+1,out='';
  while(j<s.length){const c=s[j];
    if(c==='\\'){const n=s[j+1];
      const map={n:'\n',t:'\t','\\':'\\',"'":"'",'"':'"','`':'`'};
      if(n==='u'){out+=String.fromCharCode(parseInt(s.substr(j+2,4),16));j+=6;continue}
      out+=(n in map)?map[n]:n;j+=2;continue}
    if(c===q)return [out,j+1];
    if(q==='`'&&c==='$'&&s[j+1]==='{')return null;
    out+=c;j++}
  return null}
const res=new Set();
const re=/\b(instr|para|pasos)\s*:\s*/g;let m;
while((m=re.exec(src))){let i=re.lastIndex;const k=m[1];
  if(k==='pasos'){if(src[i]!=='[')continue;i++;
    while(true){while(/\s/.test(src[i]))i++;if(src[i]===']')break;
      if(!/['"`]/.test(src[i]))break;const r=lit(src,i);if(!r)break;res.add(r[0]);i=r[1];
      while(/\s/.test(src[i]))i++;if(src[i]===',')i++;}
  } else { if(!/['"`]/.test(src[i]))continue;const r=lit(src,i);if(r&&r[0].trim())res.add(r[0]);}
}
const t=src.match(/const TXT=\{([\s\S]*?)\};/);
if(t){const re2=/\w+\s*:\s*/g;let x;while((x=re2.exec(t[1]))){const i=re2.lastIndex;if(/['"`]/.test(t[1][i])){const r=lit(t[1],i);if(r)res.add(r[0])}}}
// tableros hechos con herramientas/plantilla-tablero.html: <p class="consigna">…</p>
for(const m of src.matchAll(/<p class="consigna"[^>]*>([\s\S]*?)<\/p>/g))if(m[1].trim())res.add(m[1].trim());
const MOM=(src.match(/const MOM=\{[^\n]*/)||[''])[0];
console.log(JSON.stringify({consignas:[...res],mom:MOM},null,1));
