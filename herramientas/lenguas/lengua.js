const EN=new Set('the and you your tap read is are to of it what write say with this that in on for a an my me i we they he she his her their be not no yes do does did can will one two three again check hint next done start play open choose find look listen answer tell ask word words sentence sentences turn teacher player wins win round score correct wrong try well great good nice almost'.split(' '));
const ES=new Set('el la los las de del que y en un una es son tu tus mi mis yo se su sus por para con no sí lo le les al como qué cómo cuál dónde está están muy más pero me te nos ya hay hoy ayer porque cuando'.split(' '));
const PT=new Set('você o os as do da dos das não sim é em um uma seu sua para com que no na nos nas ao à isso este esta também mais já hoje ontem porque quando toque leia escreva diga profe'.split(' '));
function lengua(t){const w=t.toLowerCase().replace(/\u0000/g,' ').match(/[\p{L}']+/gu)||[];let e=0,s=0,p=0;for(const x of w){if(EN.has(x))e++;if(ES.has(x))s++;if(PT.has(x))p++}
  if(/[ãõç]|ção|você/.test(t.toLowerCase()))p+=2;if(/[ñ¿¡]|ción/.test(t.toLowerCase()))s+=2;
  const m=Math.max(e,s,p);if(!m)return '?';return e===m&&e>s?'en':p===m&&p>s?'pt':s===m?'es':'?'}
module.exports=lengua;
