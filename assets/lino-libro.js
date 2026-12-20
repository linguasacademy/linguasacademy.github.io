/* lino-libro.js · el juego de Lino (aventura.js) dentro de los tableros «estilo libro» (dic. 2026)
   Da a aventura.js lo que antes le daba el motor viejo (sala en vivo, iconos, utilidades)
   usando lo que expone assets/libro.js en window.LIBRO_MOTOR.vivo.
   Uso en el tablero: <div class="lino" data-lino></div> y window.LINO = { …config de rAventura… }.
   Cargar DESPUÉS de libro.js. */
(function(){
const _M=()=>(window.LIBRO_MOTOR&&window.LIBRO_MOTOR.vivo)||null;
const _IC={"book-open": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "chevron-up": "<path d=\"m18 15-6-6-6 6\" />", "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /> <circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />", "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />"};
window.ic=(n,s=20)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${_IC[n]||''}</svg>`;
window.esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.semilla=()=>{};
})();
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const velo={get hidden(){const v=document.getElementById('velo');return !v||!v.classList.contains('ver')}};
const VIVO=new Proxy({},{get:(t,k)=>{const m=window.LIBRO_MOTOR&&window.LIBRO_MOTOR.vivo;return m?m.VIVO[k]:(k==='rol'?'solo':undefined)}});
const TAB=new Proxy({},{get:(t,k)=>{const m=window.LIBRO_MOTOR&&window.LIBRO_MOTOR.vivo;return m?m.TAB[k]:undefined}});
const cache={get:i=>{const m=window.LIBRO_MOTOR&&window.LIBRO_MOTOR.vivo;return m?m.DOB[i]:null}};
const claveActual=()=>{const c=window.LIBRO_MOTOR.vivo.clave();return{f:c.f,b:c.i}};
const enviar=(f,p)=>window.LIBRO_MOTOR.vivo.enviar(f,p);
const ruta=(el,root)=>window.LIBRO_MOTOR.vivo.ruta(el,root);

/* ==========================================================================
   La aventura de Lino v3 · juego de plataformas fluido (módulo reutilizable)
   Lino es el pájaro del logo de Lingua's Academy, dibujado con los trazos del logo.
   Es UNA parte del tablero (una pestaña de 3 a 5 minutos), no el tablero entero.
   El estudiante lo maneja con las teclas del computador (flechas o A D W, Espacio
   para saltar) o con botones táctiles. Movimiento continuo: aceleración, salto
   largo si mantienes la tecla, margen para saltar justo al borde.
   En el recorrido: burbujas con las palabras del tema (se guardan en «Tus
   palabras») y puertas que se abren con un reto. Lo que falla vuelve en el faro.
   Escenarios: bosque · playa · ciudad · nieve · atardecer · noche (cfg.tema).
   El recorrido se arma solo con el número de palabras y retos; cfg.semilla lo varía.
   Sala en vivo: quien maneja envía su posición unas 3 veces por segundo (campo
   oculto) y los sucesos (palabra, puerta, faro) van como clics de botones ocultos.
   Uso: {k:'juego',para:'…',pasos:[…],r:el=>rAventura(el,AVENTURA)}. Ver LEEME.md.
   ========================================================================== */
const AV_UI={
 es:{jugar:'Jugar',queHacer:'Qué hacer',comoGana:'Cómo se gana',mover:'Moverte',saltar:'Saltar',
  teclasMover:'Flechas o A y D',teclasSaltar:'Espacio, flecha arriba o W',salto:'Deja oprimida la tecla para saltar más alto',
  palabras:'Palabras',puertas:'Puertas',estrellas:'estrellas',album:'Tus palabras',
  puerta:(i,n)=>`Puerta ${i} de ${n}`,repaso:'Antes de encender el faro, recuerda',queHace:'¿Qué hace?',si:'¡Sí!',otraFoto:'Mira bien la foto: ¿qué hace este animal?',comprobar:'Comprobar',escribe:'Escribe aquí',
  tilde:'Ojo con la tilde: se escribe',casi:'Todavía no.',respuesta:'Se escribe así:',escribela:'Escríbela tú para abrir.',
  ordena:'Toca las palabras en orden.',borrar:'Borrar',ordenaMal:'Esa palabra va más adelante. ¿Cuál va ahora?',
  diProfe:'Responde en voz alta con una frase completa. Estas frases te ayudan.',diBien:'Lo dijo bien',diOtra:'Otra vez',diOtraFb:'Casi. Usa las ayudas y dilo otra vez.',
  teclaN:'o presiona el número',meta:'¡Lino encendió el faro!',primera:'Puertas abiertas a la primera',
  repetir:'Jugar otra vez',ahora:'Ahora tú',plaf:'¡Plaf! Lino vuelve a la última palabra.',encontraste:'Encontraste',extra:'Palabra escondida',
  trampa:'Esa no:',repite:'Dila en voz alta',profeDice:'Pregunta',profeEspera:'Espera',llevas:'Frases que encontraste',evitaste:(n,m)=>`Frases trampa que esquivaste: ${n} de ${m}`,tocaste:'Para recordar:',
  movil:'Usa los botones de abajo',aria:'Juego: mueve a Lino con las flechas y salta con Espacio.'},
 en:{jugar:'Play',queHacer:'What to do',comoGana:'How to win',mover:'Move',saltar:'Jump',
  teclasMover:'Arrow keys or A and D',teclasSaltar:'Space, up arrow or W',salto:'Hold the key to jump higher',
  palabras:'Words',puertas:'Gates',estrellas:'stars',album:'Your words',
  puerta:(i,n)=>`Gate ${i} of ${n}`,repaso:'Before lighting the lighthouse, remember',queHace:'What is it doing?',si:'Yes!',otraFoto:'Look at the photo again: what is this animal doing?',comprobar:'Check',escribe:'Write here',
  tilde:'Watch the accent: it is written',casi:'Not yet.',respuesta:'It is written like this:',escribela:'Write it yourself to open.',
  ordena:'Tap the words in order.',borrar:'Clear',ordenaMal:'That word comes later. Which one goes now?',
  diProfe:'Answer out loud with a full sentence. These sentences help you.',diBien:'Said it well',diOtra:'Again',diOtraFb:'Almost. Look at the help and say it again.',
  teclaN:'or press the number',meta:'Lino lit the lighthouse!',primera:'Gates opened the first time',
  repetir:'Play again',ahora:'Your turn',plaf:'Splash! Lino goes back to the last word.',encontraste:'You found',extra:'Hidden word',
  trampa:'Not that one:',repite:'Say it out loud',profeDice:'Ask',profeEspera:'Expect',llevas:'Sentences you found',evitaste:(n,m)=>`Trap sentences you avoided: ${n} of ${m}`,tocaste:'To remember:',
  movil:'Use the buttons below',aria:'Game: move Lino with the arrow keys and jump with Space.'},
 pt:{jugar:'Jogar',queHacer:'O que fazer',comoGana:'Como se ganha',mover:'Mover',saltar:'Pular',
  teclasMover:'Setas ou A e D',teclasSaltar:'Espaço, seta para cima ou W',salto:'Segure a tecla para pular mais alto',
  palabras:'Palavras',puertas:'Portas',estrellas:'estrelas',album:'Suas palavras',
  puerta:(i,n)=>`Porta ${i} de ${n}`,repaso:'Antes de acender o farol, lembre',queHace:'O que ele faz?',si:'Sim!',otraFoto:'Olhe bem a foto: o que esse animal faz?',comprobar:'Conferir',escribe:'Escreva aqui',
  tilde:'Atenção ao acento: se escreve',casi:'Ainda não.',respuesta:'Se escreve assim:',escribela:'Escreva você para abrir.',
  ordena:'Toque as palavras na ordem.',borrar:'Apagar',ordenaMal:'Essa palavra vem depois. Qual vem agora?',
  diProfe:'Responda ao seu professor em voz alta com uma frase completa. Ele está ouvindo.',diBien:'Falou bem',diOtra:'De novo',diOtraFb:'Quase. Use as ajudas e fale de novo.',
  teclaN:'ou aperte o número',meta:'O Lino acendeu o farol!',primera:'Portas abertas de primeira',
  repetir:'Jogar de novo',ahora:'Agora você',plaf:'Tchibum! O Lino volta.',encontraste:'Você achou',extra:'Palavra escondida',
  trampa:'Essa não:',repite:'Fale em voz alta',profeDice:'Pergunte',profeEspera:'Espere',llevas:'Frases que você encontrou',evitaste:(n,m)=>`Frases armadilha que você evitou: ${n} de ${m}`,tocaste:'Para lembrar:',
  movil:'Use os botões abaixo',aria:'Jogo: mova o Lino com as setas e pule com Espaço.'}};

/* Escenarios: colores y capas del fondo. Cambia cfg.tema en cada tablero para que no se repitan. */
const AV_TEMAS={
 bosque:{cielo:['#CFE8F5','#F3F0E7'],lejos:'#B9D3A0',medio:'#7FAF6E',cima:'#6BA35A',tierra:'#8A6A48',veta:'#7A5C3D',plat:'#9C7A52',agua:'#4F9BC9',puerta:'#7A5C3D',luz:'#D96C38',deco:'arboles'},
 playa:{cielo:['#9FD3F0','#FDF1D8'],lejos:'#5FA8D3',medio:'#3E8E6E',cima:'#F1DDAE',tierra:'#DDBF85',veta:'#CDAE73',plat:'#B98B57',agua:'#2B8CC4',puerta:'#8C6440',luz:'#D96C38',deco:'palmas'},
 ciudad:{cielo:['#DCE8F2','#F3F0E7'],lejos:'#BCC9D6',medio:'#8296AB',cima:'#CFC9BC',tierra:'#9A948A',veta:'#8A847A',plat:'#5F7488',agua:'#4F86B0',puerta:'#3F5163',luz:'#D96C38',deco:'edificios'},
 nieve:{cielo:['#D6E7F5','#F8FBFF'],lejos:'#C9DBEA',medio:'#5E8A7A',cima:'#FFFFFF',tierra:'#A9C0D3',veta:'#97AFC4',plat:'#7E9BB5',agua:'#6FB2DA',puerta:'#5E7C96',luz:'#D96C38',deco:'pinos'},
 atardecer:{cielo:['#F4A983','#FCE6C8'],lejos:'#E0A07A',medio:'#C27A52',cima:'#E3B07A',tierra:'#B9774A',veta:'#A5683F',plat:'#8E5A38',agua:'#3F86B5',puerta:'#7C4A2C',luz:'#1E3F2F',deco:'cactus'},
 noche:{cielo:['#1B2D4A','#34557E'],lejos:'#2A4870',medio:'#1E3F2F',cima:'#4E8A5C',tierra:'#2F4A3B',veta:'#283F33',plat:'#5A7A66',agua:'#2B6E9B',puerta:'#5A7A66',luz:'#C6D86B',deco:'estrellas'}};

/* Tramos del recorrido (12 filas). # suelo · = plataforma que se atraviesa desde abajo · ~ agua
   o palabra · * palabra escondida · G puerta · F faro · S salida */
const AV_TRAMOS={
 inicio:['..............','..............','..............','..............','..............','..............','..............','..............',
         '.S.....o....##','##############','##############','##############'],
 llano:['.........','.........','.........','.........','.........','.........','.........','....o....','.........','#########','#########','#########'],
 charco:['..........','..........','..........','..........','..........','..........','....o.....','..........','..........','###...####','###~~~####','###~~~####'],
 escalera:['...........','...........','...........','...........','...........','.....o.....','...........','....###....','..#######..','###########','###########','###########'],
 islas:['............','............','............','............','.......o....','......===...','............','..===.......','............','##........##','##~~~~~~~~##','##~~~~~~~~##'],
 cruceA:['............','............','............','............','......o.....','....=====...','............','.==.........','......x.....','############','############','############'],
 cruceB:['............','............','............','............','......x.....','....=====...','............','.==.........','......o.....','############','############','############'],
 parA:['.............','.............','.............','.............','.............','.............','.............','.............','...o.....x...','#############','#############','#############'],
 parB:['.............','.............','.............','.............','.............','.............','.............','.............','...x.....o...','#############','#############','#############'],
 balsa:['............','............','............','............','............','............','......o.....','............','............','##........##','##~~~~~~~~##','##~~~~~~~~##'],
 torre:['..........','......*...','..........','.....===..','..........','..===.....','..........','.....===..','..........','##########','##########','##########'],
 puerta:['......','......','......','......','......','......','......','......','...G..','######','######','######'],
 faro:['..........','..........','..........','..........','..........','..........','..........','..........','....F.....','##########','##########','##########']};

const LINO_P=(()=>{try{return{
 cabeza:new Path2D('M1000 690C1050 590 1130 540 1215 540c90 0 160 60 175 150v170H1000z'),
 cresta:new Path2D('M712 985C672 880 672 700 760 580 850 455 980 405 1110 405c170 0 290 95 315 235l-50 50c-20-90-85-145-165-145-90 0-160 55-210 145l-60 110-80 30z'),
 cresta2:new Path2D('M768 945C738 850 738 705 805 610c65-90 150-135 250-145-95 45-160 130-162 235v90l-40 40z'),
 pluma:new Path2D('M905 830C925 760 960 690 1010 620 1070 545 1140 517 1215 517c90 0 160 45 190 135'),
 cuerpo:new Path2D('M1405 690V860C1405 1100 1200 1272 990 1272C900 1272 820 1247 745 1197L895 997 1130 880C1255 905 1360 820 1375 690Z'),
 pico:new Path2D('M1425 640c75 10 130 60 135 125-50-15-100-5-125 75z'),
 pico2:new Path2D('M1432 742c50-8 95 0 128 23-50-15-100-5-125 75z'),
 pecho:new Path2D('M1405 670v190c0 240-205 412-415 412-90 0-170-25-245-75'),
 ala:new Path2D('M655 1100 885 845c55-60 200-70 260 15 55 80 45 190-30 260-110 105-300 120-460-20z')}}catch(e){return null}})();

function rAventura(root,cfg){
  const U=Object.assign({},AV_UI[cfg.ui||'es']||AV_UI.es,cfg.textos||{});
  const T_=AV_TEMAS[cfg.tema]||AV_TEMAS.bosque;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactil=matchMedia('(pointer: coarse)').matches;
  const norm=s=>String(s||'').toLowerCase().replace(/[¿?¡!.,;:«»"“”]/g,'').replace(/\s+/g,' ').trim();
  const sinT=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
  /* azar propio con semilla: el recorrido sale igual en las dos pantallas */
  let h=2166136261;for(const c of String(cfg.semilla||cfg.titulo||'lino'))h=Math.imul(h^c.charCodeAt(0),16777619);
  const rnd=()=>{h|=0;h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const baraja=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

  /* ---------------- recorrido ---------------- */
  const PAL=cfg.palabras,RET=cfg.retos.map(r=>({...r,ord:r.tipo==='elige'?baraja(r.opciones.length):r.tipo==='ordena'?(()=>{let o;do{o=baraja(r.piezas.length+(r.sobran||[]).length)}while(r.piezas.length>1&&o.every((x,i)=>x===i));return o})():null}));
  const NG=RET.length;
  const EXTRA=cfg.extra||null,TRA=cfg.trampas||[];
  function construir(){
    const sec=['inicio'],n=PAL.length,nG=NG,tipos=['llano','charco','escalera'];let nt=0;
    /* la puerta g va después de la palabra tras[g]: cada reto pregunta por algo ya visto */
    const tras=RET.map((r,g)=>r.tras!=null?r.tras:Math.min(n-1,Math.ceil((g+1)*n/Math.max(1,nG))-1));let prev='inicio';
    for(let i=0;i<n;i++){if(i>0){let t;if(nt<TRA.length&&i%2===0){t=rnd()<.5?'parA':'parB';nt++}else do{t=tipos[Math.floor(rnd()*tipos.length)]}while(t===prev);sec.push(t);prev=t}
      if(EXTRA&&i===Math.floor(n/2))sec.push('torre');
      tras.forEach(a=>{if(a===i)sec.push('puerta')})}
    sec.push('faro');
    const H=12,g_=Array.from({length:H},()=>[]);
    for(const s of sec)AV_TRAMOS[s].forEach((f,y)=>g_[y].push(...f));
    const W=g_[0].length,obj=[],puertas=[],balsas=[];let ini={x:1.5,y:9},faro=null,wi=0,ti=0;
    for(let x=0;x<W;x++)for(let y=0;y<H;y++){const c=g_[y][x];
      if(c==='o'){if(wi<PAL.length)obj.push({i:wi++,x:x+.5,y:y+.5});g_[y][x]='.'}
      else if(c==='x'){if(ti<TRA.length)obj.push({i:'t'+ti,t:ti++,x:x+.5,y:y+.5,trampa:true});g_[y][x]='.'}
      else if(c==='*'){if(EXTRA)obj.push({i:'x',x:x+.5,y:y+.5,extra:true});g_[y][x]='.'}
      else if(c==='G'){g_[y][x]='.'}
      else if(c==='S'){ini={x:x+.5,y:y+1};g_[y][x]='.'}
      else if(c==='F'){faro={x:x+.5,y:y+1};g_[y][x]='.'}}
    /* puertas en orden de izquierda a derecha */
    const cols=[];let off=0;for(const s of sec){if(s==='puerta')cols.push(off+3);if(s==='balsa')balsas.push({x0:off+2,x1:off+8,y:9,w:2,T:5});off+=AV_TRAMOS[s][0].length}
    cols.forEach((x,i)=>puertas.push({i,x,suelo:9}));
    return{W,H,g:g_,obj,puertas,ini,faro,balsas}}
  const M=construir();

  /* ---------------- estado (se cambia solo con clics, para la sala en vivo) ---------------- */
  const S={fase:'inicio',tomadas:new Set(),abiertas:new Set(),reto:null,int:0,fb:'',primera:0,fallos:[],rep:null,ri:0,orden:[],extra:false,trampas:new Set()};
  const P={x:M.ini.x,y:M.ini.y,vx:0,vy:0,f:1,suelo:true,coy:0,buf:0,cae:0};
  let chk={...M.ini};

  /* ---------------- DOM (estructura fija: las rutas de los botones no cambian) ---------------- */
  root.innerHTML=`<div class="av" data-fase="inicio" style="--av-luz:${T_.luz}">
   <div class="av-esc" tabindex="0" role="application" aria-label="${esc(U.aria)}">
    <canvas></canvas>
    <div class="av-hud"><span class="av-pill av-hp"></span><span class="av-pill av-hg"></span></div>
    <div class="av-nota" aria-live="polite"></div>
    <div class="av-ini"></div>
    <div class="av-reto" role="dialog" aria-live="polite"></div>
   </div>
   <div class="av-tactil"><div class="av-t" data-a="L" role="button" aria-label="Izquierda">${ic('chevron-left',30)}</div><div class="av-t" data-a="R" role="button" aria-label="Derecha">${ic('chevron-right',30)}</div><div class="av-t av-tj" data-a="U" role="button" aria-label="${esc(U.saltar)}">${ic('chevron-up',30)}<span>${esc(U.saltar)}</span></div></div>
   <div class="av-album"></div>
   <div class="av-ev" hidden>${PAL.map((_,i)=>`<button data-ev="w${i}"></button>`).join('')}<button data-ev="wx"></button>${TRA.map((_,i)=>`<button data-ev="t${i}"></button>`).join('')}${RET.map((_,i)=>`<button data-ev="g${i}"></button>`).join('')}<button data-ev="fin"></button><button data-ev="cae"></button><input class="av-pos" type="hidden" value=""></div>
  </div>`;
  const conImg=PAL.map((p,i)=>i).filter(i=>PAL[i].img),REC=[];
  baraja(conImg.length).slice(0,cfg.recuerda??3).forEach(k=>{const i=conImg[k],p=PAL[i],otros=baraja(PAL.length).filter(j=>j!==i).slice(0,2);
    const op=[{t:p.es,ok:true,fb:`${U.si} ${p.es}`},...otros.map(j=>({t:p.es.replace(/\S+\.$/,PAL[j].es.split(' ').pop()),fb:U.otraFoto}))];REC.push({tipo:'elige',rec:true,img:p.img.replace('w=160','w=480'),alt:'',preg:U.queHace,opciones:op,ord:baraja(3)})});
  RET.push(...REC);
  const wrap=$('.av',root),escE=$('.av-esc',root),cv=$('canvas',root),cx=cv.getContext('2d'),iniE=$('.av-ini',root),retoE=$('.av-reto',root),notaE=$('.av-nota',root),albE=$('.av-album',root),posE=$('.av-pos',root);

  /* ---------------- sala en vivo ---------------- */
  const paso_=f=>{const T=TAB[f];if(!T)return;semilla(f+'#'+T.n);T.n++};
  function envia(p){if(VIVO.rol==='solo')return false;const c=claveActual(),T=TAB[c.f],nodo=cache.get(c.b);if(!T||!T.listo||!nodo||!nodo.contains(root))return false;paso_(c.f);enviar(c.f,p);return true}
  function pulsa(b){if(!b||b.disabled)return;if(VIVO.rol!=='solo'){const c=claveActual(),nodo=cache.get(c.b);if(!nodo||!nodo.contains(b))return;const p=ruta(b,nodo);if(p==null)return;if(!envia('P:'+p))return}b.click()}
  const ev=k=>pulsa($(`[data-ev="${k}"]`,root));
  let miTecla=-1e9,ultEnvio=0,ultPos='';
  const piloto=()=>root._piloto!=null?root._piloto:VIVO.rol==='solo'||performance.now()-miTecla<2500;
  function enviaPos(forzar){if(VIVO.rol==='solo')return;const now=performance.now();if(!forzar&&now-ultEnvio<340)return;
    const v=`${P.x.toFixed(2)},${P.y.toFixed(2)},${P.vx.toFixed(1)},${P.vy.toFixed(1)},${P.f}`;if(v===ultPos)return;ultEnvio=now;ultPos=v;
    const c=claveActual(),nodo=cache.get(c.b);if(!nodo)return;const r=ruta(posE,nodo);if(r==null)return;posE.value=v;envia('I:'+r+'\u0001'+v)}
  let remoto=null;
  posE.addEventListener('input',()=>{if(piloto())return;const a=posE.value.split(',').map(Number);if(a.length<5||a.some(isNaN))return;remoto={x:a[0],y:a[1],vx:a[2],vy:a[3],f:a[4],t:performance.now()}});

  /* ---------------- sucesos (botones ocultos) ---------------- */
  $$('.av-ev button',root).forEach(b=>b.onclick=()=>{const k=b.dataset.ev;
    if(k[0]==='w'){const i=k==='wx'?'x':+k.slice(1);if(i==='x'){if(S.extra)return;S.extra=true;fx('chispa',objDe('x'));const e=EXTRA;nota(`<b>${U.extra}:</b> <span class="es">${e.es}</span>${e.gl?` <small>${e.gl}</small>`:''}`)}
      else{if(S.tomadas.has(i))return;S.tomadas.add(i);const o=objDe(i);fx('chispa',o);chk=firme(o.x);const p=PAL[i];nota(`${p.img?`<img src="${p.img}" alt="">`:''}<span class="es">${p.es}</span>${p.gl?` <small>${p.gl}</small>`:''}<em class="av-rep">${U.repite}</em>`,6000)}pintar()}
    else if(k[0]==='t'){const i=+k.slice(1);if(S.trampas.has(i))return;S.trampas.add(i);const o=objDe('t'+i),t=TRA[i];fx('trampa',o);
      nota(`<b>${U.trampa}</b> <span class="tachada">${t.es}</span> ${t.fb}`,4200);pintar()}
    else if(k[0]==='g'){const i=+k.slice(1);if(S.abiertas.has(i)||S.reto!=null)return;S.reto=i;S.int=0;S.fb='';S.orden=[];
      const g=M.puertas[i];P.x=Math.min(P.x,g.x-.36);P.vx=0;P.vy=0;P.y=g.suelo;P.suelo=true;remoto=null;K.L=K.R=K.U=false;pintar()}
    else if(k==='fin'){if(S.fase!=='juego')return;K.L=K.R=K.U=false;
      S.rep=S.fallos.concat(REC.map((_,k)=>NG+k));S.ri=0;S.int=0;S.fb='';S.orden=[];S.fase=S.rep.length?'repaso':'fin';pintar()}
    else if(k==='cae'){fx('plaf',{x:P.x,y:P.y});P.x=chk.x;P.y=chk.y;P.vx=P.vy=0;remoto=null;nota(U.plaf)}});
  const suelo=x=>{for(let y=0;y<M.H;y++)if(M.g[y][x]==='#')return y;return 9};
  /* punto de regreso siempre sobre tierra firme (nunca sobre un charco) */
  const firme=x=>{const c=Math.floor(x);for(let d=0;d<8;d++)for(const s of [-1,1]){const k=c+s*d;if(k<0||k>=M.W)continue;for(let y=0;y<M.H;y++){if(M.g[y][k]==='#'){if(y>0&&M.g[y-1][k]!=='#')return {x:k+.5,y};break}}}return {x:x,y:9}};
  const objDe=i=>M.obj.find(o=>o.i===i)||{x:P.x,y:P.y};
  const hecho=o=>o.extra?S.extra:o.trampa?S.trampas.has(o.t):S.tomadas.has(o.i);

  /* ---------------- retos ---------------- */
  const pista=t=>`<p class="av-fb mal">${ic('lightbulb',18)}<span>${t}</span></p>`;
  const bien=t=>`<p class="av-fb ok">${ic('check',18)}<span>${t}</span></p>`;
  const retoAct=()=>S.fase==='repaso'?RET[S.rep[S.ri]]:S.reto!=null?RET[S.reto]:null;
  function resolver(msg){
    if(S.fase==='repaso'){S.ri++;S.int=0;S.orden=[];S.fb='';if(S.ri>=S.rep.length)S.fase='fin';else nota(msg);pintar();return}
    const i=S.reto;if(S.int===0)S.primera++;else S.fallos.push(i);
    S.abiertas.add(i);abreT[i]=performance.now();S.reto=null;chk={x:M.puertas[i].x+1.5,y:M.puertas[i].suelo};nota(msg);pintar();
    setTimeout(()=>{if(root.isConnected)escE.focus({preventScroll:true})},0)}
  function fallo(t){S.int++;S.fb=pista(t);pintar();if(!reduce)retoE.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:220,easing:'ease-out'})}
  function cartaReto(){try{document.body.classList.toggle('vista-profe',VIVO.rol!=='alumno')}catch(e){}const r=retoAct();if(!r){retoE.innerHTML='';return}
    const etq=S.fase==='repaso'?`${U.repaso} · ${S.ri+1}/${S.rep.length}`:U.puerta(S.reto+1,NG);
    let cuerpo='';
    if(r.tipo==='elige')cuerpo=`<div class="av-ops">${r.ord.map((j,n)=>`<button class="av-op" data-j="${j}" data-tecla="${n+1}"><kbd>${n+1}</kbd><span>${r.opciones[j].t}</span></button>`).join('')}</div><p class="av-mini">${U.teclaN}</p>`;
    else if(r.tipo==='escribe')cuerpo=`<div class="av-esc-l"><input class="av-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(U.escribe)}" aria-label="${esc(U.escribe)}"><button class="av-comp">${esc(U.comprobar)}</button></div>`;
    else if(r.tipo==='ordena')cuerpo=`<p class="av-frase">${S.orden.map(j=>`<span>${r.piezas[j]}</span>`).join(' ')||'&nbsp;'}</p><div class="av-ops av-pz">${r.ord.map((j,n)=>`<button class="av-op" data-p="${j}" data-tecla="${n+1}" ${S.orden.includes(j)?'disabled':''}><kbd>${n+1}</kbd><span>${j<r.piezas.length?r.piezas[j]:r.sobran[j-r.piezas.length].t}</span></button>`).join('')}</div>`;
    else if(r.tipo==='di')cuerpo=`${r.profe?`<p class="av-profe solo-profe">${ic('message-circle',18)}<span>${U.profeDice}: <b>«${r.profe}»</b>${r.espera?`<br>${U.profeEspera}: ${r.espera}`:''}</span></p>`:''}<ul class="av-rutas">${r.rutas.map(t=>`<li>${t}</li>`).join('')}</ul><p class="av-mini">${U.diProfe}</p><div class="av-ops solo-profe"><button class="av-op av-si" data-tecla="1"><kbd>1</kbd><span>${U.diBien}</span></button><button class="av-op" data-di="otra" data-tecla="2"><kbd>2</kbd><span>${U.diOtra}</span></button></div>`;
    retoE.innerHTML=`<div class="av-card ${r.img?'con-img':''}">${r.img?`<figure><img src="${r.img}" alt="${esc(r.alt||'')}">${r.cred?`<figcaption>${r.cred}</figcaption>`:''}</figure>`:''}
      <div class="av-cb"><span class="av-etq">${etq}</span><h4>${r.preg}</h4>${cuerpo}${S.fb||''}</div></div>`;
    $$('.av-op[data-j]',retoE).forEach(b=>b.onclick=()=>{const o=r.opciones[+b.dataset.j];if(o.ok)resolver(o.fb||'');else{b.disabled=true;fallo(o.fb||U.casi)}});
    $$('.av-op[data-p]',retoE).forEach(b=>b.onclick=()=>{const j=+b.dataset.p,sig=S.orden.length;if(j>=r.piezas.length){fallo(r.sobran[j-r.piezas.length].fb);return}
      if(r.piezas[j]===r.piezas[sig]){S.orden.push(j);if(S.orden.length===r.piezas.length)resolver(r.fb||r.piezas.join(' '));else{S.fb='';pintar()}}
      else fallo((r.pistas&&r.pistas[sig])||U.ordenaMal)});
    const si=$('.av-si',retoE);if(si)si.onclick=()=>resolver(r.fb||'');
    const ot=$('[data-di="otra"]',retoE);if(ot)ot.onclick=()=>fallo(r.pista||U.diOtraFb);
    const cb=$('.av-comp',retoE);if(cb)cb.onclick=()=>{const inp=$('.av-in',retoE),nv=norm(inp.value);if(!nv)return;const ok=r.resp.map(norm);
      if(ok.includes(nv))resolver(r.fb||'');
      else{const k=ok.map(sinT).indexOf(sinT(nv));
        if(k>=0)resolver(`${U.tilde} <span class="es">${r.resp[k]}</span>. ${r.fb||''}`);
        else if(S.int>=1)fallo(`${U.respuesta} <span class="es">${r.resp[0]}</span>. ${U.escribela}`);
        else fallo(r.pista||U.casi)}};
    const inp=$('.av-in',retoE);if(inp)setTimeout(()=>{if(root.isConnected&&wrap.offsetParent)inp.focus({preventScroll:true})},0)}

  /* ---------------- pintar el panel (desde el estado) ---------------- */
  const keycap=(t,w)=>`<kbd class="av-k${w?' ancha':''}">${t}</kbd>`;
  function pintar(){
    wrap.dataset.fase=S.fase;wrap.classList.toggle('con-reto',!!retoAct());
    $('.av-hp',root).innerHTML=`${ic('book-open',16)}<span>${U.palabras}</span><b>${S.tomadas.size}/${PAL.length}</b>`;
    $('.av-hg',root).innerHTML=`${ic('key-round',16)}<span>${U.puertas}</span><b>${S.abiertas.size}/${NG}</b>`;
    if(S.fase==='inicio')iniE.innerHTML=`<div class="av-ic"><span class="av-etq">${esc(cfg.etiqueta||'')}</span><h3>${cfg.titulo}</h3>
      <dl><div><dt>${U.queHacer}</dt><dd>${cfg.hacer}</dd></div><div><dt>${U.comoGana}</dt><dd>${cfg.gana}</dd></div></dl>
      <div class="av-teclas"><span>${keycap(ic('chevron-left',16))}${keycap(ic('chevron-right',16))}<small>${U.mover}</small></span><span>${keycap('Espacio',1)}<small>${U.saltar}</small></span></div>
      <button class="av-jugar" data-tecla="Enter">${ic('play',18)} ${U.jugar}</button></div>`;
    else if(S.fase==='fin'){const est=Array.from({length:NG},(_,i)=>`<i class="${i<S.primera?'on':''}">${ic('star',18)}</i>`).join('');
      iniE.innerHTML=`<div class="av-ic av-fin"><h3>${U.meta}</h3><p class="av-st" aria-label="${S.primera} / ${NG} ${U.estrellas}">${est}<small>${U.primera}: ${S.primera}/${NG}</small></p>
      ${TRA.length?`<p class="av-tr">${U.evitaste(TRA.length-S.trampas.size,TRA.length)}</p>${S.trampas.size?`<div class="av-recuerda"><b>${U.tocaste}</b><ul>${[...S.trampas].map(i=>`<li><span class="tachada">${TRA[i].es}</span> ${TRA[i].fb}</li>`).join('')}</ul></div>`:''}`:''}
      ${cfg.final?`<div class="av-ahora"><b>${U.ahora}</b><p>${cfg.final}</p>${cfg.rutasFinal?`<ul class="av-rutas">${cfg.rutasFinal.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}</div>`:''}
      <button class="av-jugar av-otra">${ic('rotate-ccw',18)} ${U.repetir}</button></div>`}
    else iniE.innerHTML='';
    const j=$('.av-jugar:not(.av-otra)',iniE);if(j)j.onclick=()=>{S.fase='juego';pintar();escE.focus({preventScroll:true})};
    const o=$('.av-otra',iniE);if(o)o.onclick=()=>{S.fase='juego';S.tomadas.clear();S.abiertas.clear();S.reto=null;S.primera=0;S.fallos=[];S.extra=false;S.fb='';S.trampas.clear();
      for(const k in abreT)delete abreT[k];chk={...M.ini};Object.assign(P,{x:M.ini.x,y:M.ini.y,vx:0,vy:0,f:1});remoto=null;pintar();escE.focus({preventScroll:true})};
    cartaReto();
    albE.innerHTML=`<b>${ic('book-open',16)} ${U.album}</b>${PAL.map((p,i)=>S.tomadas.has(i)?`<span class="av-ch">${p.img?`<img src="${p.img}" alt="">`:''}<span class="es">${p.es}</span>${p.gl?`<small>${p.gl}</small>`:''}</span>`:`<span class="av-ch vacia" aria-hidden="true"></span>`).join('')}${EXTRA&&S.extra?`<span class="av-ch extra"><span class="es">${EXTRA.es}</span>${EXTRA.gl?`<small>${EXTRA.gl}</small>`:''}</span>`:''}`}
  let notaT=0;function nota(h,ms){notaE.innerHTML=`<span>${h}</span>`;notaE.classList.add('on');clearTimeout(notaT);notaT=setTimeout(()=>notaE.classList.remove('on'),ms||2600)}

  /* ---------------- teclado y botones táctiles ---------------- */
  const K={L:false,R:false,U:false},usado={mover:false,saltar:false};let saltoPedido=false;
  const TECLA={ArrowLeft:'L',a:'L',A:'L',ArrowRight:'R',d:'R',D:'R',ArrowUp:'U',w:'U',W:'U',' ':'U',ArrowDown:'-',s:'-',S:'-'};
  const visible=()=>root.isConnected&&wrap.offsetParent!==null&&velo.hidden;
  const pulsar=(a,on)=>{if(a==='-')return;if(on&&!K[a]){if(a==='U'){saltoPedido=true;usado.saltar=true}else usado.mover=true}K[a]=on;if(on)miTecla=performance.now()};
  window.addEventListener('keydown',e=>{
    if(!visible()||e.metaKey||e.ctrlKey||e.altKey)return;
    const enInput=/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if(enInput){if(e.key==='Enter'&&e.target.classList.contains('av-in')){e.preventDefault();pulsa($('.av-comp',retoE))}return}
    const a=TECLA[e.key];
    if(S.fase==='inicio'&&(a||e.key==='Enter')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)pulsa($('.av-jugar',iniE));return}
    if(a&&e.repeat&&root.isConnected&&(S.fase==='fin'||S.fase==='repaso'||retoAct())){e.preventDefault();e.stopImmediatePropagation();return}
    if(S.fase==='juego'&&S.reto==null&&a){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat||!K[a])pulsar(a,true);return}
    if(retoAct()&&!e.repeat){const b=$(`.av-op[data-tecla="${CSS.escape(e.key)}"]:not(:disabled)`,retoE);if(b){e.preventDefault();e.stopImmediatePropagation();pulsa(b);return}
      if(a){e.preventDefault();e.stopImmediatePropagation()}}},true);
  window.addEventListener('keyup',e=>{const a=TECLA[e.key];if(a&&a!=='-')K[a]=false},true);
  window.addEventListener('blur',()=>{K.L=K.R=K.U=false});
  $$('.av-t',root).forEach(b=>{const a=b.dataset.a;
    b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture&&b.setPointerCapture(e.pointerId);b.classList.add('on');if(S.fase==='inicio'){pulsa($('.av-jugar',iniE));return}if(S.fase==='juego'&&S.reto==null)pulsar(a,true)});
    const off=()=>{b.classList.remove('on');K[a]=false};b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off)});

  /* ---------------- física (paso fijo de 1/120 s) ---------------- */
  const HW=.32,HH=.82,VMAX=6.8,ACC_S=60,ACC_A=34,FR_S=48,FR_A=6,JV=12.2,G=40;
  const celda=(x,y)=>{if(x<0||x>=M.W)return '#';if(y<0)return '.';if(y>=M.H)return '~';return M.g[y][x]};
  const puertaCol=x=>M.puertas.find(p=>p.x===x&&!S.abiertas.has(p.i));
  const solido=(x,y)=>celda(x,y)==='#'||(y<9&&!!puertaCol(x));
  let tJ=0;const balsaX=(b,t)=>b.x0+(b.x1-b.x0)*(.5-.5*Math.cos(2*Math.PI*t/b.T));
  function fisica(dt,sim){const p=P;tJ+=dt;
    if(p.balsa!=null&&p.suelo){const b=M.balsas[p.balsa];p.x+=balsaX(b,tJ)-balsaX(b,tJ-dt)}
    const dir=(K.R?1:0)-(K.L?1:0);
    if(dir){const ac=p.suelo?ACC_S:ACC_A;if(Math.sign(p.vx)===-dir&&p.suelo){p.vx+=dir*FR_S*dt;if(!reduce&&Math.abs(p.vx)>3&&Math.random()<.3)polvo(p.x,p.y,-dir)}p.vx+=dir*ac*dt;p.f=dir}
    else{const fr=(p.suelo?FR_S:FR_A)*dt;p.vx=Math.abs(p.vx)<=fr?0:p.vx-Math.sign(p.vx)*fr}
    p.vx=Math.max(-VMAX,Math.min(VMAX,p.vx));
    p.coy=p.suelo?.1:p.coy-dt;if(saltoPedido){p.buf=.13;saltoPedido=false}else p.buf-=dt;
    if(p.buf>0&&p.coy>0){p.vy=-JV;p.buf=0;p.coy=0;p.suelo=false;est.sq=1.22;polvo(p.x,p.y,0,4)}
    const g=p.vy<0?(K.U?G*.55:G*1.5):G*1.12;p.vy=Math.min(17,p.vy+g*dt);
    /* eje x */
    p.x+=p.vx*dt;
    if(p.vx>0){const c=Math.floor(p.x+HW);for(let y=Math.floor(p.y-HH+.01);y<=Math.floor(p.y-.01);y++)if(solido(c,y)){p.x=c-HW-.001;p.vx=0;break}}
    else if(p.vx<0){const c=Math.floor(p.x-HW);for(let y=Math.floor(p.y-HH+.01);y<=Math.floor(p.y-.01);y++)if(solido(c,y)){p.x=c+1+HW+.001;p.vx=0;break}}
    /* eje y */
    const y0=p.y;p.y+=p.vy*dt;const antes=p.suelo;p.suelo=false;p.balsa=null;
    if(p.vy>=0)M.balsas.forEach((b,i)=>{const bx=balsaX(b,tJ);if(!p.suelo&&y0<=b.y+.02&&p.y>=b.y&&p.x+HW>bx+.08&&p.x-HW<bx+b.w-.08){p.y=b.y;p.vy=0;p.suelo=true;p.balsa=i}});
    if(!p.suelo)
    if(p.vy>=0){const fy=Math.floor(p.y);
      for(let x=Math.floor(p.x-HW+.02);x<=Math.floor(p.x+HW-.02);x++){const c=celda(x,fy);if(c==='#'||(c==='='&&y0<=fy+.001)){p.y=fy;if(!antes&&p.vy>6){est.sq=Math.max(.68,1-p.vy/40);polvo(p.x,p.y,0,Math.min(8,p.vy/2|0))}p.vy=0;p.suelo=true;break}}}
    else{const fy=Math.floor(p.y-HH);for(let x=Math.floor(p.x-HW+.02);x<=Math.floor(p.x+HW-.02);x++)if(solido(x,fy)){p.y=fy+1+HH;p.vy=0;break}}
    if(p.x<HW)p.x=HW;
    /* sucesos: solo quien maneja los manda */
    if(sim||!piloto())return;
    if(celda(Math.floor(p.x),Math.floor(p.y-.2))==='~'||p.y>M.H+1){if(!p.cae){p.cae=1;ev('cae')}return}else p.cae=0;
    const cxp=p.x,cyp=p.y-HH/2;
    for(const o of M.obj){if(hecho(o))continue;if(Math.hypot(o.x-cxp,o.y-cyp)<.74){ev(o.extra?'wx':o.trampa?'t'+o.t:'w'+o.i);break}}
    for(const g_ of M.puertas)if(!S.abiertas.has(g_.i)&&S.reto==null&&p.x+HW>=g_.x-.02&&p.x<g_.x&&p.y>g_.suelo-4){ev('g'+g_.i);break}
    if(M.faro&&p.x>=M.faro.x-.6&&S.fase==='juego'&&S.reto==null)ev('fin')}
  function seguir(dt){const r=remoto;if(!r)return;const age=Math.min(.4,(performance.now()-r.t)/1000);const tx=r.x+r.vx*age,ty=r.y+(r.vy<0?r.vy*age:0);
    const k=1-Math.exp(-dt*12);const ox=P.x;P.x+=(tx-P.x)*k;P.y+=(ty-P.y)*k;P.vx=Math.abs(tx-ox)>.002?(P.x-ox)/dt:0;P.vx=Math.max(-VMAX,Math.min(VMAX,P.vx));P.vy=r.vy;P.f=r.f;P.suelo=r.vy===0}

  /* ---------------- dibujo ---------------- */
  const est={sq:1,sqv:0,fase:0,ala:0},parts=[],abreT={},imgs={};let tiempo=0,dW=0,dH=0,dpr=1,TS=40,cam={x:0,y:3.5},camIni=false;
  function img(u){if(!u)return null;if(!imgs[u]){const i=new Image();i.decoding='async';i.src=u;imgs[u]=i}const i=imgs[u];return i.complete&&i.naturalWidth?i:null}
  function polvo(x,y,dir,n=3){if(reduce)return;for(let i=0;i<n;i++)parts.push({x:x+(Math.random()-.5)*.5,y:y-.05,vx:(dir||(Math.random()-.5))*1.6+(Math.random()-.5),vy:-Math.random()*1.4,v:.45,t:0,k:'polvo'})}
  function fx(k,o){if(k==='chispa'){if(reduce)return;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;parts.push({x:o.x,y:o.y,vx:Math.cos(a)*3.2,vy:Math.sin(a)*3.2,v:.55,t:0,k:'chispa'})}parts.push({x:o.x,y:o.y,v:.4,t:0,k:'aro'})}
    else if(k==='trampa'){if(reduce)return;for(let i=0;i<10;i++){const a=i/10*Math.PI*2;parts.push({x:o.x,y:o.y,vx:Math.cos(a)*2.4,vy:Math.sin(a)*2.4,v:.45,t:0,k:'gris'})}}
    else if(k==='plaf'){for(let i=0;i<10;i++)parts.push({x:o.x+(Math.random()-.5)*.6,y:Math.min(o.y,M.H-.8),vx:(Math.random()-.5)*3,vy:-2-Math.random()*4,v:.6,t:0,k:'gota'})}}
  function medir(){const w=escE.clientWidth;if(!w)return false;let cap=Math.max(260,innerHeight*.62);
    /* dentro del libro: usa el alto libre de la página */
    if(root.hasAttribute('data-lino')&&root.clientHeight){let n=escE;while(n.parentElement&&n.parentElement!==root)n=n.parentElement;const otros=[...root.children].filter(c=>c!==n).reduce((a,c)=>a+c.offsetHeight,0);const gap=parseFloat(getComputedStyle(root).rowGap)||0;cap=Math.max(260,root.clientHeight-otros-gap*(root.children.length-1)-(n.offsetHeight-escE.offsetHeight))}
    const h=Math.round(Math.min(w*(w<600?.95:9/16),cap));
    dpr=Math.min(2,devicePixelRatio||1);if(w!==dW||h!==dH){dW=w;dH=h;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.height=h+'px'}TS=dH/(w<600?7.5:8.5);return true}
  const rr=(x,y,w,h,r)=>{cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h)};
  const fuente=(px,peso=600)=>`${peso} ${px}px 'Schibsted Grotesk',system-ui,sans-serif`;
  function lino(px,py,s,f){
    cx.save();cx.translate(px,py);const sq=est.sq;cx.scale(f*s*(2-sq)/900,s*sq/900);cx.rotate(est.rot||0);cx.translate(-1108,-1272);
    if(LINO_P){cx.fillStyle='#FFFFFF';cx.beginPath();cx.ellipse(1150,860,300,330,0,0,7);cx.fill();
      cx.fillStyle='#EDB03B';cx.fill(LINO_P.cresta);cx.fillStyle='#FFFFFF';cx.fill(LINO_P.cresta2);cx.fill(LINO_P.cabeza);
      cx.strokeStyle='#C99325';cx.lineWidth=58;cx.lineCap='round';cx.stroke(LINO_P.pluma);
      cx.fillStyle='#2E8D73';cx.fill(LINO_P.cuerpo);cx.fillStyle='#E96940';cx.fill(LINO_P.pico);cx.fillStyle='#C85A3C';cx.fill(LINO_P.pico2);
      cx.strokeStyle='#1F4130';cx.stroke(LINO_P.pecho);
      cx.save();cx.translate(900,1000);cx.rotate(est.ala);cx.translate(-900,-1000);cx.fillStyle='#2E8D73';cx.fill(LINO_P.ala);cx.lineJoin='round';cx.stroke(LINO_P.ala);cx.restore();
      cx.fillStyle='#1F4130';cx.beginPath();cx.arc(1232,680,66,0,7);cx.fill();cx.fillStyle='#FFFFFF';cx.beginPath();cx.arc(1256,646,22,0,7);cx.fill();
      cx.strokeStyle='#E96940';cx.lineWidth=46;const pa=est.pata||0;cx.beginPath();cx.moveTo(1000,1250);cx.lineTo(1000+pa*70,1360);cx.moveTo(1140,1230);cx.lineTo(1140-pa*70,1360);cx.stroke()}
    cx.restore()}
  /* fondo quieto con profundidad: cielo, luz, tres capas con bruma y parallax (solo se mueve con la cámara) */
  const H_=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
  function bruma(y0,y1,col){const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,col+'00');g.addColorStop(1,col+'AA');cx.fillStyle=g;cx.fillRect(0,y0,dW,y1-y0)}
  function rep_(paso,off,f){const n=Math.ceil(dW/paso)+2,k0=Math.floor(off/paso)-1;for(let k=k0;k<k0+n+1;k++)f(k*paso-off,k)}
  function fondo(){const t=T_,d=t.deco,px=cam.x*TS,py=(cam.y-3.5)*TS;
    const g=cx.createLinearGradient(0,0,0,dH);g.addColorStop(0,t.cielo[0]);g.addColorStop(.75,t.cielo[1]);g.addColorStop(1,t.cielo[1]);cx.fillStyle=g;cx.fillRect(0,0,dW,dH);
    const sx=dW*.78-px*.02,sy=dH*.24-py*.05;
    if(d==='estrellas'){cx.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<70;i++){const x=((H_(i)*dW*1.5-px*.03)%dW+dW)%dW,y=H_(i+99)*dH*.55,r=H_(i+7)<.15?1.6:.9;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
      const gl=cx.createRadialGradient(sx,sy,0,sx,sy,TS*2.4);gl.addColorStop(0,'rgba(246,241,217,.35)');gl.addColorStop(1,'rgba(246,241,217,0)');cx.fillStyle=gl;cx.fillRect(sx-TS*3,sy-TS*3,TS*6,TS*6);
      cx.fillStyle='#F6F1D9';cx.beginPath();cx.arc(sx,sy,TS*.65,0,7);cx.fill();cx.fillStyle=t.cielo[0];cx.beginPath();cx.arc(sx+TS*.26,sy-TS*.12,TS*.56,0,7);cx.fill()}
    else{const gl=cx.createRadialGradient(sx,sy,0,sx,sy,TS*(d==='cactus'?4:3));gl.addColorStop(0,'rgba(255,240,200,.75)');gl.addColorStop(1,'rgba(255,240,200,0)');cx.fillStyle=gl;cx.fillRect(sx-TS*4,sy-TS*4,TS*8,TS*8);
      if(d!=='edificios'&&d!=='pinos'){cx.fillStyle=d==='cactus'?'#FFE2B0':'#FFEDBE';cx.beginPath();cx.arc(sx,sy,TS*(d==='cactus'?1.1:.7),0,7);cx.fill()}
      cx.fillStyle='rgba(255,255,255,.75)';rep_(TS*7,px*.06,(x,k)=>{if(H_(k)<.55)nube(x+H_(k+3)*TS*3,dH*(.1+.12*H_(k+5))-py*.05,TS*(1.4+H_(k+8)))})}
    const yl=dH*.56-py*.25,ym=dH*.7-py*.45,yc=dH*.8-py*.6;
    /* capa lejana */
    if(d==='palmas'){const gm=cx.createLinearGradient(0,yl,0,dH);gm.addColorStop(0,'#7CC0E4');gm.addColorStop(1,t.lejos);cx.fillStyle=gm;cx.fillRect(0,yl,dW,dH);
      cx.fillStyle='#6FA98F';rep_(TS*26,px*.12,(x,k)=>{cx.beginPath();cx.ellipse(x+TS*6,yl+1,TS*(2.5+H_(k)*2),TS*.55,0,Math.PI,0);cx.fill()});
      cx.fillStyle='rgba(255,255,255,.5)';rep_(TS*3,px*.2,(x,k)=>{cx.fillRect(x+H_(k)*TS,yl+TS*(.35+H_(k+1)*1.2),TS*(.4+H_(k+2)*.6),1.5)})}
    else if(d==='edificios'){edif(px*.15,yl+TS*.6,t.lejos,1.4,11);bruma(yl-TS*2,yl+TS*.6,t.cielo[1])}
    else{montes(px*.12,yl,TS*1.6,t.lejos,d==='pinos'||d==='arboles');bruma(yl-TS*1.2,yl+TS*.4,t.cielo[1])}
    /* capa media */
    if(d==='arboles'){colina(px*.3,ym,TS*.5,mezcla(t.medio,t.lejos));rep_(TS*1.9,px*.35,(x,k)=>arbol(x+H_(k)*TS*.6,ym+TS*.3,TS*(.7+H_(k+1)*.5),false,mezcla(t.medio,t.lejos)));bruma(ym-TS,ym+TS*.6,t.cielo[1])}
    else if(d==='pinos'){colina(px*.3,ym,TS*.5,'#E8F0F7');rep_(TS*1.6,px*.35,(x,k)=>arbol(x+H_(k)*TS*.5,ym+TS*.3,TS*(.6+H_(k+1)*.5),true,mezcla(t.medio,t.lejos)))}
    else if(d==='palmas'){}
    else if(d==='edificios'){edif(px*.35,ym+TS*.4,t.medio,2.1,23)}
    else if(d==='cactus'){mesas(px*.3,ym,t.medio)}
    else if(d==='estrellas'){colina(px*.3,ym,TS*.6,mezcla(t.medio,t.lejos))}
    /* capa cercana (detrás del suelo del juego) */
    if(d==='arboles')rep_(TS*3.4,px*.55,(x,k)=>{if(H_(k)<.7)arbol(x,yc+TS*.6,TS*(1.1+H_(k+2)*.4),false,t.medio)});
    else if(d==='pinos')rep_(TS*3,px*.55,(x,k)=>{if(H_(k)<.7)arbol(x,yc+TS*.6,TS*(1+H_(k+2)*.5),true,t.medio)});
    else if(d==='palmas')rep_(TS*4.6,px*.55,(x,k)=>{if(H_(k)<.75)palma(x,yc+TS*.7,TS*(1.2+H_(k+4)*.35),t.medio,H_(k+6)<.5?-1:1)});
    else if(d==='edificios')rep_(TS*3.2,px*.55,(x,k)=>{farola(x,yc+TS*.7);if(H_(k)<.6)arbol(x+TS*1.6,yc+TS*.7,TS*.8,false,'#6E8F6A')});
    else if(d==='cactus')rep_(TS*3.7,px*.55,(x,k)=>{if(H_(k)<.6)cacto(x,yc+TS*.7,TS*(.7+H_(k+1)*.3))});
    else if(d==='estrellas')rep_(TS*3,px*.55,(x,k)=>{if(H_(k)<.7)arbol(x,yc+TS*.6,TS*(1+H_(k+2)*.4),H_(k+5)<.5,'#173326')})}
  function mezcla(a,b){const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v*.55+B[i]*.45).toString(16).padStart(2,'0')).join('')}
  function montes(off,base,amp,col,nieve){rep_(TS*5,off,(x,k)=>{const h=amp*(.6+H_(k)*.8),w=TS*(2.6+H_(k+1)*1.6);cx.fillStyle=col;cx.beginPath();cx.moveTo(x-w,base+TS*.6);cx.quadraticCurveTo(x-w*.3,base-h*.6,x,base-h);cx.quadraticCurveTo(x+w*.3,base-h*.6,x+w,base+TS*.6);cx.fill();
      if(nieve&&H_(k+2)<.6){cx.fillStyle='rgba(255,255,255,.75)';cx.beginPath();cx.moveTo(x-w*.18,base-h*.72);cx.quadraticCurveTo(x,base-h*1.02,x+w*.18,base-h*.72);cx.quadraticCurveTo(x,base-h*.8,x-w*.18,base-h*.72);cx.fill()}})}
  function colina(off,base,amp,col){cx.fillStyle=col;cx.beginPath();cx.moveTo(0,dH);for(let x=0;x<=dW+8;x+=8){const w=(x+off)/(TS*3);cx.lineTo(x,base-amp*(.6*Math.sin(w)+.4*Math.sin(w*2.1+1)))}cx.lineTo(dW,dH);cx.fill()}
  function mesas(off,base,col){cx.fillStyle=col;rep_(TS*6,off,(x,k)=>{const h=TS*(.8+H_(k)*1.2),w=TS*(1.6+H_(k+1)*1.5);cx.beginPath();cx.moveTo(x-w*.75,base+TS);cx.lineTo(x-w*.55,base-h);cx.lineTo(x+w*.55,base-h);cx.lineTo(x+w*.75,base+TS);cx.fill()});bruma(base-TS*2,base+TS,T_.cielo[1])}
  function farola(x,b){cx.strokeStyle='#3F5163';cx.lineWidth=TS*.07;cx.lineCap='round';cx.beginPath();cx.moveTo(x,b);cx.lineTo(x,b-TS*1.6);cx.quadraticCurveTo(x,b-TS*1.8,x+TS*.3,b-TS*1.8);cx.stroke();cx.fillStyle='#FFE6A8';cx.beginPath();cx.arc(x+TS*.32,b-TS*1.72,TS*.09,0,7);cx.fill()}
  function nube(x,y,w){cx.beginPath();cx.ellipse(x,y,w*.5,w*.16,0,0,7);cx.ellipse(x-w*.16,y-w*.08,w*.2,w*.16,0,0,7);cx.ellipse(x+w*.1,y-w*.12,w*.24,w*.19,0,0,7);cx.fill()}
  function arbol(x,b,s,pino,col){cx.fillStyle=col;if(pino){cx.beginPath();cx.moveTo(x,b-s*2.2);cx.lineTo(x+s*.7,b);cx.lineTo(x-s*.7,b);cx.fill();if(T_.deco!=='pinos'){return}cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.moveTo(x,b-s*2.2);cx.lineTo(x+s*.25,b-s*1.45);cx.lineTo(x-s*.25,b-s*1.45);cx.fill()}
    else{cx.fillRect(x-s*.06,b-s*.8,s*.12,s*.8);cx.beginPath();cx.ellipse(x,b-s*1.2,s*.55,s*.7,0,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.12)';cx.beginPath();cx.ellipse(x-s*.18,b-s*1.45,s*.2,s*.25,0,0,7);cx.fill()}}
  /* palmera quieta (pedido de Arley: nada en el fondo se mueve solo) */
  function palma(x,b,s,col,lado){cx.strokeStyle='#A27B50';cx.lineWidth=s*.12;cx.lineCap='round';const tx=x+lado*s*.25,ty=b-s*2;cx.beginPath();cx.moveTo(x,b);cx.quadraticCurveTo(x+lado*s*.3,b-s*1.1,tx,ty);cx.stroke();
    cx.strokeStyle=col;cx.lineWidth=s*.16;for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.7;cx.beginPath();cx.moveTo(tx,ty);cx.quadraticCurveTo(tx+Math.cos(a)*s*.6,ty+Math.sin(a)*s*.6-s*.2,tx+Math.cos(a)*s*1.1,ty+Math.sin(a)*s*.6+s*.25);cx.stroke()}
    cx.fillStyle='#7A5C3D';cx.beginPath();cx.arc(tx-s*.06,ty+s*.1,s*.07,0,7);cx.arc(tx+s*.08,ty+s*.12,s*.07,0,7);cx.fill()}
  function cacto(x,b,s){cx.strokeStyle='#4E7A44';cx.lineCap='round';cx.lineWidth=s*.32;cx.beginPath();cx.moveTo(x,b);cx.lineTo(x,b-s*1.6);cx.moveTo(x,b-s*.7);cx.lineTo(x-s*.4,b-s*.8);cx.lineTo(x-s*.4,b-s*1.2);cx.moveTo(x,b-s*.9);cx.lineTo(x+s*.4,b-s*1);cx.lineTo(x+s*.4,b-s*1.35);cx.stroke()}
  function edif(off,base,col,esc_,sem){const w=TS*esc_*.9;rep_(w,off,(x,k)=>{const hh=TS*esc_*(.8+H_(k*sem)*1.4);cx.fillStyle=col;cx.fillRect(x,base-hh,w-4,dH);
      cx.fillStyle='rgba(255,255,255,.32)';for(let r=0;r<hh/(TS*.5)-1;r++)for(let c=0;c<2;c++)if(H_(k*31+r*7+c)<.66)cx.fillRect(x+w*.18+c*w*.38,base-hh+TS*.25+r*TS*.5,w*.2,TS*.22)})}
  /* adornos sobre el suelo, según el escenario (quietos) */
  function adorno(x,y,k){const d=T_.deco,h=H_(k);if(h>.42)return;const s=TS;cx.save();
    if(d==='arboles'){cx.fillStyle='#5C9449';for(let i=0;i<3;i++){cx.beginPath();cx.ellipse(x+s*(.3+i*.12),y-s*.06,s*.05,s*.14,(i-1)*.4,0,7);cx.fill()}if(h<.15){cx.fillStyle=h<.07?'#F3F0E7':'#D96C38';cx.beginPath();cx.arc(x+s*.7,y-s*.2,s*.07,0,7);cx.fill();cx.fillStyle='#EDB03B';cx.beginPath();cx.arc(x+s*.7,y-s*.2,s*.03,0,7);cx.fill()}}
    else if(d==='palmas'){if(h<.2){cx.fillStyle='#E98A6A';cx.translate(x+s*.5,y-s*.04);cx.beginPath();for(let i=0;i<10;i++){const r=i%2?s*.05:s*.13,a=i/10*Math.PI*2-Math.PI/2;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r*.6)}cx.fill()}else{cx.fillStyle='#F7EBD3';cx.beginPath();cx.ellipse(x+s*.5,y-s*.03,s*.1,s*.06,0,Math.PI,0);cx.fill()}}
    else if(d==='pinos'){cx.fillStyle='#FFFFFF';cx.beginPath();cx.ellipse(x+s*.5,y,s*.3,s*.12,0,Math.PI,0);cx.fill()}
    else if(d==='cactus'){cx.fillStyle='#A5683F';cx.beginPath();cx.ellipse(x+s*.5,y-s*.02,s*.12,s*.07,0,Math.PI,0);cx.fill()}
    else if(d==='estrellas'){cx.fillStyle='#E8E2CF';cx.fillRect(x+s*.48,y-s*.16,s*.05,s*.16);cx.fillStyle='#C6D86B';cx.beginPath();cx.ellipse(x+s*.5,y-s*.17,s*.12,s*.07,0,Math.PI,0);cx.fill()}
    else if(d==='edificios'&&h<.12){cx.fillStyle='#6B7B8A';cx.fillRect(x+s*.2,y-s*.28,s*.6,s*.06);cx.fillRect(x+s*.25,y-s*.22,s*.05,s*.22);cx.fillRect(x+s*.7,y-s*.22,s*.05,s*.22)}
    cx.restore()}
  function mundo(){const t=T_,x0=Math.max(0,Math.floor(cam.x)-1),x1=Math.min(M.W-1,Math.ceil(cam.x+dW/TS)+1),y0=Math.max(0,Math.floor(cam.y)),y1=Math.min(M.H-1,Math.ceil(cam.y+dH/TS));
    const X=x=>(x-cam.x)*TS,Y=y=>(y-cam.y)*TS;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=M.g[y][x];
      if(c==='#'){const arriba=celda(x,y-1)!=='#';cx.fillStyle=t.tierra;cx.fillRect(X(x)-.5,Y(y)-.5,TS+1,TS+1);
        if((x*7+y*3)%4===0){cx.fillStyle=t.veta;rr(X(x)+TS*.2,Y(y)+TS*.45,TS*.3,TS*.12,TS*.06);cx.fill()}
        if(arriba){const izq=celda(x-1,y)!=='#'||celda(x-1,y-1)==='#',der=celda(x+1,y)!=='#'||celda(x+1,y-1)==='#';cx.fillStyle=t.cima;rr(X(x)-(izq?0:.5),Y(y)-TS*.04,TS+(izq?0:.5)+(der?0:.5),TS*.3,[izq?TS*.12:0,der?TS*.12:0,TS*.08,TS*.08]);cx.fill();adorno(X(x),Y(y),x*13+y)}}
      else if(c==='='){cx.fillStyle=t.plat;rr(X(x)+(celda(x-1,y)==='='?-1:2),Y(y),TS+(celda(x-1,y)==='='?1:-2)+(celda(x+1,y)==='='?1:-2),TS*.32,celda(x-1,y)==='='&&celda(x+1,y)==='='?0:TS*.1);cx.fill();cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(X(x),Y(y)+2,TS,2)}
      else if(c==='~'){cx.fillStyle=t.agua;cx.beginPath();cx.moveTo(X(x),Y(y)+TS);for(let i=0;i<=8;i++){const xx=X(x)+i*TS/8;cx.lineTo(xx,Y(y)+TS*.25+Math.sin(tiempo*3+(x+i/8)*2)*TS*.05)}cx.lineTo(X(x)+TS,Y(y)+TS);cx.fill()}}
    /* puertas */
    for(const g of M.puertas){const x=X(g.x),b=Y(g.suelo);if(x<-TS*2||x>dW+TS*2)continue;
      const ab=abreT[g.i],k=ab?Math.min(1,(performance.now()-ab)/450):0,e=1-Math.pow(1-k,3);
      if(!S.abiertas.has(g.i)||k<1){cx.globalAlpha=1-e;const gr=cx.createLinearGradient(0,0,0,b);gr.addColorStop(0,'rgba(217,108,56,0)');gr.addColorStop(.55,T_.luz+'33');gr.addColorStop(1,T_.luz+'66');cx.fillStyle=gr;cx.fillRect(x+TS*.3,0,TS*.4,b);
        cx.strokeStyle=T_.luz;cx.lineWidth=2;for(let i=0;i<6;i++){const yy=b-((i*TS*.7)%(TS*4.2));cx.globalAlpha=(1-e)*.5;cx.beginPath();cx.moveTo(x+TS*.32,yy);cx.lineTo(x+TS*.68,yy);cx.stroke()}cx.globalAlpha=1}
      const sh=e*TS*3.2;cx.save();cx.beginPath();cx.rect(x-TS,0,TS*3,b);cx.clip();
      cx.fillStyle=T_.puerta;rr(x+TS*.12,b-TS*3.4+sh,TS*.2,TS*3.4,TS*.08);cx.fill();rr(x+TS*.68,b-TS*3.4+sh,TS*.2,TS*3.4,TS*.08);cx.fill();rr(x+TS*.02,b-TS*3.55+sh,TS*.96,TS*.24,TS*.1);cx.fill();
      if(!S.abiertas.has(g.i)){cx.fillStyle='#FFFFFF';cx.beginPath();cx.arc(x+TS*.5,b-TS*2.1,TS*.34,0,7);cx.fill();cx.strokeStyle=T_.luz;cx.lineWidth=3;cx.stroke();cx.font=fuente(Math.round(TS*.42),700);cx.fillStyle=T_.luz;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('?',x+TS*.5,b-TS*2.08)}
      cx.restore()}
    /* balsas que se mueven */
    for(const b of M.balsas){const x=X(balsaX(b,tJ)),y=Y(b.y),w=b.w*TS;cx.fillStyle='rgba(30,63,47,.18)';rr(x+3,y+TS*.12,w-6,TS*.3,TS*.1);cx.fill();
      cx.fillStyle=T_.plat;rr(x,y,w,TS*.34,TS*.12);cx.fill();cx.strokeStyle='rgba(0,0,0,.15)';cx.lineWidth=1.5;for(let i=1;i<4;i++){cx.beginPath();cx.moveTo(x+w*i/4,y+3);cx.lineTo(x+w*i/4,y+TS*.31);cx.stroke()}
      cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(x+4,y+2,w-8,2)}
    /* burbujas de palabras (y frases trampa, que se ven igual: hay que leer) */
    for(const o of M.obj){if(hecho(o))continue;const p=o.extra?EXTRA:o.trampa?TRA[o.t]:PAL[o.i],bob=reduce?0:Math.sin(tiempo*1.6+o.x)*.05;
      const x=X(o.x),y=Y(o.y+bob),r=TS*.42;if(x<-TS*2||x>dW+TS*2)continue;
      cx.fillStyle='rgba(30,63,47,.12)';cx.beginPath();cx.ellipse(x,y+r*1.35,r*.6,r*.14,0,0,7);cx.fill();
      cx.save();cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle='#FFFFFF';cx.fill();const im=img(p.img);if(im&&!o.extra){cx.clip();const s=Math.max(r*2/im.naturalWidth,r*2/im.naturalHeight);cx.drawImage(im,x-im.naturalWidth*s/2,y-im.naturalHeight*s/2,im.naturalWidth*s,im.naturalHeight*s)}cx.restore();
      cx.strokeStyle=o.extra?'#EDB03B':T_.luz;cx.lineWidth=Math.max(2,TS*.07);cx.beginPath();cx.arc(x,y,r,0,7);cx.stroke();
      if(o.extra){cx.font=fuente(Math.round(TS*.36),700);cx.fillStyle='#C99325';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('?',x,y+1)}else if(!im){cx.fillStyle=T_.luz+'33';cx.beginPath();cx.arc(x,y,r*.55,0,7);cx.fill()}
      const lab=o.extra?'':String(p.etiqueta||p.es).replace(/<[^>]+>/g,'');if(lab){cx.font=fuente(Math.round(Math.max(12,TS*.24)),600);const w=cx.measureText(lab).width+TS*.3;cx.fillStyle='rgba(255,255,255,.94)';rr(x-w/2,y-r-TS*.44,w,TS*.34,TS*.17);cx.fill();cx.fillStyle='#1E3F2F';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lab,x,y-r-TS*.27)}}
    /* faro */
    if(M.faro){const x=X(M.faro.x),b=Y(M.faro.y),w=TS*.9,hh=TS*3,on=S.fase==='fin'||S.fase==='repaso';
      if(on){const gr=cx.createRadialGradient(x,b-hh,0,x,b-hh,TS*3);gr.addColorStop(0,'rgba(255,230,140,.85)');gr.addColorStop(1,'rgba(255,230,140,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(x,b-hh,TS*3,0,7);cx.fill()}
      cx.fillStyle='#F3F0E7';cx.beginPath();cx.moveTo(x-w/2,b);cx.lineTo(x-w*.35,b-hh);cx.lineTo(x+w*.35,b-hh);cx.lineTo(x+w/2,b);cx.fill();
      cx.fillStyle='#D96C38';for(let i=0;i<3;i++){const y1=b-hh*(i*.33+.1),y2=y1-hh*.14,f=v=>w/2-(w*.15)*((b-v)/hh);cx.beginPath();cx.moveTo(x-f(y1),y1);cx.lineTo(x+f(y1),y1);cx.lineTo(x+f(y2),y2);cx.lineTo(x-f(y2),y2);cx.fill()}
      cx.fillStyle=on?'#FFE58A':'#7EBFE9';rr(x-w*.3,b-hh-TS*.55,w*.6,TS*.5,TS*.08);cx.fill();cx.fillStyle='#1E3F2F';cx.beginPath();cx.moveTo(x-w*.42,b-hh-TS*.55);cx.lineTo(x,b-hh-TS*.95);cx.lineTo(x+w*.42,b-hh-TS*.55);cx.fill()}
    /* guía de teclas al comienzo (se va cuando ya la usaste) */
    if(S.fase==='juego'&&!tactil){const a=X(M.ini.x+1.2),b=Y(M.ini.y-3.2);if(!usado.mover)teclas(a,b,['L','R'],U.mover);else if(!usado.saltar&&P.x<M.ini.x+12)teclas(X(Math.max(P.x,M.ini.x)+.5),Y(P.y-2.8),['Espacio'],U.saltar)}}
  function teclas(x,y,ks,txt){const s=TS*.52;cx.save();cx.globalAlpha=.6+.4*(reduce?1:Math.abs(Math.sin(tiempo*2)));let w=0;const ws=ks.map(k=>k.length>1?s*3:s);w=ws.reduce((a,b)=>a+b,0)+(ks.length-1)*6;let xx=x-w/2;
    ks.forEach((k,i)=>{cx.fillStyle='#FFFFFF';rr(xx,y,ws[i],s,8);cx.fill();cx.strokeStyle='rgba(30,63,47,.35)';cx.lineWidth=1.5;cx.stroke();cx.fillStyle='rgba(30,63,47,.18)';cx.fillRect(xx+4,y+s-3,ws[i]-8,2);
      cx.strokeStyle='#1E3F2F';cx.lineWidth=2.4;cx.lineCap='round';cx.lineJoin='round';
      if(k==='L'||k==='R'){const d=k==='L'?-1:1,mx=xx+ws[i]/2,my=y+s/2;cx.beginPath();cx.moveTo(mx-d*s*.1,my-s*.2);cx.lineTo(mx+d*s*.12,my);cx.lineTo(mx-d*s*.1,my+s*.2);cx.stroke()}
      else{cx.font=fuente(Math.round(s*.4),600);cx.fillStyle='#1E3F2F';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(k,xx+ws[i]/2,y+s/2)}xx+=ws[i]+6});
    cx.font=fuente(Math.round(Math.max(12,TS*.24)),600);cx.fillStyle='#1E3F2F';cx.textAlign='center';cx.textBaseline='top';cx.fillText(txt,x,y+s+6);cx.restore()}
  function particulas(dt){const X=x=>(x-cam.x)*TS,Y=y=>(y-cam.y)*TS;
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.t+=dt;if(q.t>q.v){parts.splice(i,1);continue}const k=q.t/q.v;
      if(q.k==='aro'){cx.strokeStyle=T_.luz;cx.globalAlpha=1-k;cx.lineWidth=3;cx.beginPath();cx.arc(X(q.x),Y(q.y),TS*(.45+k*.6),0,7);cx.stroke();cx.globalAlpha=1;continue}
      q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.k==='gota'?18:q.k==='polvo'?-1:2)*dt;
      cx.globalAlpha=1-k;cx.fillStyle=q.k==='chispa'?(i%2?'#EDB03B':T_.luz):q.k==='gota'?T_.agua:q.k==='gris'?'#8A948E':'rgba(255,255,255,.9)';cx.beginPath();cx.arc(X(q.x),Y(q.y),TS*(q.k==='polvo'?.09+k*.08:.07),0,7);cx.fill();cx.globalAlpha=1}}
  let ult=0,acum=0,pX=P.x,pY=P.y;
  function cuadro(t){
    if(!root.isConnected)return;requestAnimationFrame(cuadro);
    if(wrap.offsetParent===null||!medir()){ult=t;return}
    let dt=Math.min(.05,(t-(ult||t))/1000);ult=t;tiempo+=dt;
    const activo=S.fase==='juego'&&S.reto==null;
    const ahora=(Date.now()/1000)%100000;
    if(activo&&(piloto()||!remoto)){acum+=dt;tJ=ahora-acum}else tJ=ahora;
    let al=1;if(activo){if(piloto()||!remoto){while(acum>=1/120){pX=P.x;pY=P.y;fisica(1/120);acum-=1/120}al=Math.min(1,acum*120);if(piloto()&&(Math.abs(P.vx)>.05||Math.abs(P.vy)>.05||!P.suelo))enviaPos(false);else if(piloto())enviaPos(true)}else seguir(dt)}
    /* animación de Lino: resorte para aplastar y estirar */
    est.sqv+=((1-est.sq)*260-est.sqv*16)*dt;est.sq+=est.sqv*dt;if(reduce)est.sq=1;
    if(!P.suelo&&P.vy<-1)est.sq=Math.max(est.sq,1.06);
    est.fase+=Math.abs(P.vx)*dt*2.4;est.pata=P.suelo?Math.sin(est.fase*Math.PI)*Math.min(1,Math.abs(P.vx)/3):.6;
    est.ala=P.suelo?0:(reduce?-.3:Math.sin(tiempo*22)*.45-.2);est.rot=reduce?0:Math.max(-.12,Math.min(.12,P.vx*.012))*(P.f||1);
    /* cámara suave con mirada adelante */
    /* dibuja entre el paso de física anterior y el actual: sin tirones a 75, 120 o 144 Hz */
    if(Math.abs(P.x-pX)>1.5||Math.abs(P.y-pY)>1.5){pX=P.x;pY=P.y}const RX=pX+(P.x-pX)*al,RY=pY+(P.y-pY)*al;
    const vw=dW/TS,vh=dH/TS,tx=Math.max(0,Math.min(M.W-vw,RX-vw*.4+P.f*1.2)),ty=Math.max(0,Math.min(M.H-vh,RY-vh*.62));
    if(!camIni){cam.x=tx;cam.y=ty;camIni=true}const k=1-Math.exp(-dt*(reduce?20:5));cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*(1-Math.exp(-dt*3.5));
    cx.setTransform(dpr,0,0,dpr,0,0);fondo();mundo();
    const x=(RX-cam.x)*TS,y=(RY-cam.y)*TS;cx.fillStyle='rgba(30,63,47,.18)';cx.beginPath();cx.ellipse(x,(Math.floor(P.y+.001)>=M.H?y:y)+2,TS*.3*(P.suelo?1:.7),TS*.06,0,0,7);if(P.suelo)cx.fill();
    lino(x,y+TS*.1,TS*1.18,P.f||1);particulas(dt)}

  pintar();requestAnimationFrame(cuadro);
  /* para las pruebas: simula sin tocar el juego */
  const sim=(p0,k,n,salto,t0)=>{const gT=tJ;if(t0!=null)tJ=t0;const gP={...P},gK={...K},gE={...est},gS=saltoPedido,gPa=parts.length;Object.assign(P,p0);Object.assign(K,k);saltoPedido=!!salto;for(let i=0;i<n;i++)fisica(1/120,true);const r={...P};Object.assign(P,gP);Object.assign(K,gK);Object.assign(est,gE);saltoPedido=gS;parts.length=gPa;r.tJ=tJ;tJ=gT;return r};
  root._av={S,P,M,K,fisica,ev,pulsar,pintar,sim,solido,celda,tJ:()=>tJ,retoAct};
}

/* montar el juego en cada .lino[data-lino], al cargar y cada vez que la doble se reinicia */
(function(){
  const lng=()=>{try{return window.LIBRO_MOTOR.estado().l}catch(e){return 'es'}};
  const cfg=()=>typeof window.LINO==='function'?window.LINO(lng()):window.LINO;
  function montar(){document.querySelectorAll('[data-lino]').forEach(el=>{if(el._av||!el.isConnected)return;try{el._l=lng();rAventura(el,cfg())}catch(e){console.error('Lino',e)}})}
  /* al cambiar de lengua: si nadie ha empezado a jugar, se vuelve a montar en la lengua nueva */
  function relengua(){document.querySelectorAll('[data-lino]').forEach(el=>{if(!el._av||el._l===lng()||el._av.S.fase!=='inicio')return;const n=el.cloneNode(false);el.replaceWith(n)});montar()}
  document.addEventListener('libro:rehecha',()=>setTimeout(montar,0));
  document.addEventListener('libro:pintado',()=>setTimeout(relengua,0));
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar);else montar();
})();
