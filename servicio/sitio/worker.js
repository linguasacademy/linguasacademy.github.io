/* Sitio en Cloudflare (Workers con archivos estáticos). Los archivos que existen se sirven directo y sin gastar
   peticiones; aquí solo llega lo que no es un archivo, y se responde como lo hacía GitHub Pages.
   No se usa Cloudflare Pages: quita «.html» de las direcciones, y los tableros y los enlaces de sala lo necesitan. */
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    const pedir = ruta => env.ASSETS.fetch(new Request(new URL(ruta, u), { method: req.method === 'HEAD' ? 'HEAD' : 'GET', headers: req.headers }));
    if (u.pathname.endsWith('/')) { const r = await pedir(u.pathname + 'index.html'); if (r.status !== 404) return r; }
    else if (!/\.[a-z0-9]+$/i.test(u.pathname)) {
      const r = await pedir(u.pathname + '.html'); if (r.status !== 404) return r;
      const c = await pedir(u.pathname + '/index.html');
      if (c.status !== 404) return Response.redirect(u.origin + u.pathname.replace(/^\/+/, '/') + '/' + u.search, 301);
    }
    const n = await pedir('/404.html');
    return new Response(n.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
};
