// Ne sert que les adresses qui ne sont pas un fichier du site : tout le reste part directement, sans passer ici.
const INTROUVABLE = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page introuvable | Lioris</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.25rem;line-height:1.5"><h1 style="font-size:1.5rem">Cette page n’existe pas</h1><p>L’adresse est peut-être mal recopiée. <a href="/">Revenir à l’accueil</a></p></body></html>`;
export default {
  async fetch(requete, env) {
    const u = new URL(requete.url), lit = requete.method === 'GET' || requete.method === 'HEAD';
    if (lit && u.pathname === '/') return env.ASSETS.fetch(new Request(new URL('/index.html', u), requete));
    // /tarifs marchait chez GitHub comme /tarifs.html : on renvoie vers la vraie adresse.
    if (lit && /^\/[a-z0-9-]+$/.test(u.pathname) && (await env.ASSETS.fetch(new Request(new URL(`${u.pathname}.html`, u), { method: 'HEAD' }))).ok) {
      return Response.redirect(`${u.origin}${u.pathname}.html${u.search}`, 301);
    }
    return new Response(requete.method === 'HEAD' ? null : INTROUVABLE, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  },
};
