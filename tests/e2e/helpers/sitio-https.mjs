/**
 * Sirve por HTTPS lo de rtdb-servidor.mjs, para probar la extensión con el origen de verdad: el navegador arranca con
 * --host-resolver-rules y cree estar en https://linguasacademy.github.io. www.gstatic.com entrega el SDK falso.
 *   node sitio-https.mjs <puerto base> <clave.pem> <cert.pem> <tablero.bin>   → «LISTO <puerto>»
 */
import https from 'node:https';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const [base, clave, cert, bin] = process.argv.slice(2);
const falso = fs.readFileSync(path.join(import.meta.dirname, 'firebase-falso.js'));
const srv = https.createServer({ key: fs.readFileSync(clave), cert: fs.readFileSync(cert) }, (req, res) => {
  const casa = (req.headers.host || '').split(':')[0];
  if (casa === 'www.gstatic.com') {
    res.writeHead(200, { 'content-type': 'text/javascript' });
    return res.end(/app-compat/.test(req.url) ? falso : '');
  }
  if (casa !== 'linguasacademy.github.io') { res.writeHead(404); return res.end(); }
  if (/^\/t\/[a-z0-9-]+\.bin/.test(req.url)) { res.writeHead(200, { 'content-type': 'application/octet-stream' }); return res.end(fs.readFileSync(bin)); }
  /* la página de instalación, como si la extensión ya estuviera en la tienda */
  if (req.url.startsWith('/extension.html')) {
    const h = fs.readFileSync(path.join(import.meta.dirname, '../../../extension.html'), 'utf8').replace(/const TIENDA = '[^']*'/, "const TIENDA = 'https://chromewebstore.google.com/detail/prueba'");
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return res.end(h);
  }
  const p = http.request({ host: '127.0.0.1', port: base, path: req.url, method: req.method, headers: req.headers }, r => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
  p.on('error', () => res.destroy());
  res.on('close', () => p.destroy());
  req.pipe(p);
});
srv.listen(0, '127.0.0.1', () => console.log('LISTO ' + srv.address().port));
