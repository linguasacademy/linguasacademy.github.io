/* Lo que comparten todas las partes de la extensión. */
'use strict';
var LA = {
  SITIO: 'https://linguasacademy.github.io',
  INICIO: { profe: 'panel.html#inicio', estudiante: 'estudiantes.html?perfil=1' },
  /* Una clase solo puede ser un tablero del sitio con su sala: con esto se arma el enlace que abre la extensión */
  clase(c) {
    if (!c || typeof c !== 'object') return null;
    const tablero = String(c.tablero || ''), sala = String(c.sala || '');
    if (!/^[a-z0-9-]{1,80}$/.test(tablero) || !/^[0-9a-zA-Z]{8,24}$/.test(sala)) return null;
    return { tablero, sala, texto: String(c.texto || '').replace(/\s+/g, ' ').trim().slice(0, 200) };
  },
  enlace: c => LA.SITIO + '/' + c.tablero + '.html?sala=' + c.sala
};
