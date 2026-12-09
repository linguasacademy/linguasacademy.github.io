/* Lengua del tablero (8 dic. 2026, pedido de Arley): el tablero trae su motor en cada lengua
   (#laMotor = la original, #laMotor-<l> = traducido). Se elige con el selector de la barra
   (assets/tablero-ajustes.js), que guarda la lengua en sessionStorage y recarga; en la sala en
   vivo el estudiante sigue la del profe. Aquí se traducen los textos fijos y se arranca el motor. */
(function () {
  var C = window.LA_LENGUAS, D = document;
  var nom = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  var l = null;
  try { l = new URLSearchParams(location.search).get('lengua') || sessionStorage.getItem('la-consignas:' + nom); } catch (e) {}
  if (C.hay.indexOf(l) < 0) l = C.base;
  window.LA_LENGUA = l;
  var m = l === C.base ? null : C.estatico[l];
  if (m) {
    var w = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT, null), n, t, lista = [];
    while ((n = w.nextNode())) lista.push(n);
    lista.forEach(function (n) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE') return;
      t = n.nodeValue.trim();
      if (t && m[t]) n.nodeValue = n.nodeValue.replace(t, m[t]);
    });
    D.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(function (el) {
      ['title', 'aria-label', 'placeholder', 'alt'].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && m[v]) el.setAttribute(a, m[v]);
      });
    });
  }
  var codigo = D.getElementById(l === C.base ? 'laMotor' : 'laMotor-' + l).textContent;
  (0, eval)(codigo);
})();
