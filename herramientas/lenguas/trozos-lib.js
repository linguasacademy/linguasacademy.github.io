function trozosDe(str){ // devuelve [{a,b,t}] posiciones en str (sin etiquetas)
  const res=[];let i=0;const n=str.length;let dentro=false;let ini=0;
  // si el texto empieza dentro de una etiqueta (template partido), detectarlo: hay '>' antes de cualquier '<'
  const pl=str.indexOf('<'),pg=str.indexOf('>');
  if(pg>=0&&(pl<0||pg<pl)&&/^[^<>]*?(["'][^<>]*|[a-z-]+=)?["']?\s*\/?>/.test(str.slice(0,pg+1))&&/=|"|\/>|^\s*>/.test(str.slice(0,pg+1))){i=pg+1;ini=i}
  for(;i<n;i++){const c=str[i];
    if(!dentro&&c==='<'&&/[a-zA-Z\/!]/.test(str[i+1]||'')){if(i>ini)res.push([ini,i]);dentro=true;continue}
    if(dentro&&c==='>'){dentro=false;ini=i+1;continue}}
  if(!dentro&&n>ini)res.push([ini,n]);
  return res.map(([a,b])=>{let s=str.slice(a,b);const l=s.length-s.trimStart().length,r=s.length-s.trimEnd().length;return{a:a+l,b:b-r,t:s.trim()}}).filter(x=>x.t&&util(x.t));
}
function util(t){const s=t.replace(/\u0000/g,' ');
  if(!/\p{L}{2}/u.test(s))return false;
  if(/^https?:/.test(s))return false;
  if(/^[a-z0-9_\-.#:\[\]=>~*+(),'" ]+$/.test(s)&&!/ [a-z]+ [a-z]+/.test(s)&&!/^[a-z]+ [a-z]+$/.test(s))return false; // selectores, claves
  if(/^var\(--/.test(s)||/^[\w-]+:\s*[^ ]+;/.test(s))return false;
  if(/[{};]\s*$/.test(s)&&/[:;{]/.test(s)&&!/[áéíóúñ¿¡]/i.test(s))return false; // css
  return true}
const PH='\u0000';module.exports={trozosDe,util};
