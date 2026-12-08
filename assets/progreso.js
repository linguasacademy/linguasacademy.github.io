/* =====================================================================
   progreso.js · Lingua's Academy
   Cálculos del panel «Mi progreso» del estudiante (estudiantes.html, perfil.js).
   Funciones puras: reciben lo que ya leyó perfil.js (agenda, tareas, catálogo y
   datos de práctica) y no tocan Firebase ni la página. Nada se inventa: todo sale
   de las clases, las tareas y sus entregas, el catálogo y practica/datos/*.js.
   ===================================================================== */
(function () {
  'use strict';

  var EN_CURSO = 2 * 3600 * 1000;   /* una clase que empezó hace menos de 2 h todavía es la próxima */
  var DOMINA = 80;                 /* % de una tarea desde el que sus frases cuentan como dominadas */

  function nombreDe(archivo) { return String(archivo || '').replace(/\.html$/, ''); }
  function indice(catalogo) {
    var r = {};
    (catalogo || []).forEach(function (c) { r[nombreDe(c.archivo)] = c; });
    return r;
  }
  function pct(a, b) { return b > 0 ? Math.round(100 * a / b) : null; }
  function entregadas(tareas) {
    return (tareas || []).filter(function (t) { return t && t.entregada; });
  }
  /* Tableros vistos: clases hechas (las más recientes primero) y tareas entregadas, sin repetir */
  function vistos(agenda, tareas) {
    var l = [];
    (agenda || []).filter(function (c) { return c && c.hecha; })
      .sort(function (a, b) { return (b.inicio || 0) - (a.inicio || 0); })
      .map(function (c) { return c.tablero; })
      .concat(entregadas(tareas).map(function (t) { return t.tablero; }))
      .forEach(function (n) { if (n && l.indexOf(n) < 0) l.push(n); });
    return l;
  }
  /* El valor con más votos; empate → el último en orden (el nivel más alto) */
  function masVisto(cuenta) {
    var mejor = null;
    Object.keys(cuenta).sort().forEach(function (k) { if (mejor === null || cuenta[k] >= cuenta[mejor]) mejor = k; });
    return mejor;
  }

  /* Cuadro de cifras, tareas, tableros por nivel, siguiente tema y próxima clase */
  function calcular(o) {
    var agenda = o.agenda || [], tareas = o.tareas || [], cat = indice(o.catalogo), ahora = o.ahora || Date.now();
    var hechas = agenda.filter(function (c) { return c && c.hecha; });
    var vs = vistos(agenda, tareas);
    var ent = entregadas(tareas);
    var a = 0, b = 0;
    ent.forEach(function (t) { if (t.total > 0) { a += +t.aciertos || 0; b += +t.total; } });

    var conCat = vs.filter(function (n) { return cat[n]; });
    var idiomas = {};
    conCat.forEach(function (n) { idiomas[cat[n].idioma] = (idiomas[cat[n].idioma] || 0) + 1; });
    var idioma = masVisto(idiomas);
    var porNivel = {}, niveles = {};
    conCat.filter(function (n) { return cat[n].idioma === idioma; }).forEach(function (n) {
      var nv = cat[n].nivel;
      niveles[nv] = (niveles[nv] || 0) + 1;
      if (!porNivel[nv]) porNivel[nv] = { vistos: [], total: 0 };
      porNivel[nv].vistos.push(n);
    });
    Object.keys(porNivel).forEach(function (nv) {
      porNivel[nv].vistos.sort();
      porNivel[nv].total = (o.catalogo || []).filter(function (c) { return c.idioma === idioma && c.nivel === nv; }).length;
    });
    var orden = {};
    Object.keys(porNivel).sort().forEach(function (k) { orden[k] = porNivel[k]; });
    var nivel = masVisto(niveles), siguiente = null;
    /* del mismo público que lo que ya vio (adultos o niños) */
    var publicos = {};
    conCat.forEach(function (n) { if (cat[n].publico) publicos[cat[n].publico] = (publicos[cat[n].publico] || 0) + 1; });
    var publico = masVisto(publicos);
    if (nivel) {
      (o.catalogo || []).some(function (c) {
        var n = nombreDe(c.archivo);
        if (c.idioma === idioma && c.nivel === nivel && vs.indexOf(n) < 0 && (!publico || !c.publico || c.publico === publico)) { siguiente = n; return true; }
        return false;
      });
    }
    var proxima = agenda.filter(function (c) { return c && !c.hecha && (c.inicio || 0) >= ahora - EN_CURSO; })
      .sort(function (x, y) { return x.inicio - y.inicio; })[0] || null;

    return {
      cifras: { clases: hechas.length, temas: vs.length, tareasHechas: ent.length, tareasTotal: tareas.length, aciertos: pct(a, b) },
      porHacer: tareas.filter(function (t) { return t && !t.entregada; }),
      hechas: ent.slice().sort(function (x, y) { return (y.fecha || 0) - (x.fecha || 0); }),
      vistos: vs,
      vistosPorNivel: orden,
      siguiente: siguiente,
      proxima: proxima
    };
  }

  /* Frases de repaso de los tableros vistos («lo que ya manejas»), primero las dominadas */
  function manejas(vs, practica, tareas, catalogo) {
    var cat = indice(catalogo), mejor = {};
    entregadas(tareas).forEach(function (t) {
      var p = pct(+t.aciertos || 0, +t.total || 0);
      if (p !== null && (mejor[t.tablero] == null || p > mejor[t.tablero])) mejor[t.tablero] = p;
    });
    var l = [];
    (vs || []).forEach(function (n) {
      var d = practica && practica[n];
      if (!d || !Array.isArray(d.repaso)) return;
      var lengua = (cat[n] && cat[n].idioma) || 'es';
      var dominada = mejor[n] != null && mejor[n] >= DOMINA;
      d.repaso.forEach(function (r) {
        var f = r && (typeof r === 'string' ? r : (r[lengua] || r.es));
        if (f) l.push({ frase: f, tablero: n, dominada: dominada });
      });
    });
    return l.filter(function (x) { return x.dominada; }).concat(l.filter(function (x) { return !x.dominada; })).slice(0, 12);
  }

  /* «Para mejorar»: sus últimos 5 errores con la forma correcta y el tipo de ejercicio que más le cuesta */
  function mejorar(tareas) {
    var ent = entregadas(tareas).sort(function (x, y) { return (y.fecha || 0) - (x.fecha || 0); });
    var errores = [];
    ent.forEach(function (t) {
      (t.errores || []).forEach(function (e) {
        if (e && e.correcto) errores.push({ escrito: String(e.escrito || ''), correcto: String(e.correcto), tablero: t.tablero });
      });
    });
    var tipos = {};
    ent.forEach(function (t) {
      (t.ejercicios || []).forEach(function (x) {
        if (!x) return;
        var tot = +x.total || 0, ac = +x.aciertos || 0;
        if (tot <= 0 || ac > tot) return;
        var k = String(x.tipo || 'otro'), v = tipos[k] || (tipos[k] = { a: 0, b: 0 });
        v.a += ac; v.b += tot;
      });
    });
    var tipo = null;
    Object.keys(tipos).forEach(function (k) {
      var p = pct(tipos[k].a, tipos[k].b);
      if (p < DOMINA && (tipo === null || p < tipo.pct)) tipo = { tipo: k, pct: p };
    });
    return { errores: errores.slice(0, 5), tipo: tipo };
  }

  /* Puntaje de cada tarea entregada en el tiempo, para la gráfica */
  function serie(tareas) {
    return entregadas(tareas).filter(function (t) { return t.total > 0; })
      .sort(function (x, y) { return (x.fecha || 0) - (y.fecha || 0); })
      .map(function (t) { return { fecha: t.fecha || 0, pct: pct(+t.aciertos || 0, +t.total), tablero: t.tablero }; });
  }

  window.LA_PROGRESO = { calcular: calcular, manejas: manejas, mejorar: mejorar, serie: serie };
})();
