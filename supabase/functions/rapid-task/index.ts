// BATICOM EST FERMÉ (30/11/2026) — l'ancien relais « Ringover » (slug déployé : rapid-task) ne lance plus aucun appel.
//
// Depuis la bascule, le Commercial vit dans STC Bâtiment (stcbatiment.com › Commercial) et appelle Ringover par ses
// propres fonctions. Un onglet de l'ancienne appli resté ouvert pouvait encore lancer un appel par ici (30/11, 11:21) :
// cette fonction répond désormais 410 avec un message clair, sans rien demander à Ringover ni lire la base.
// L'ancienne version (click-to-call, appels en cours, détail d'un appel) est dans l'historique du dépôt.

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
}

export const MESSAGE_FERME = "Baticom est fermé : utilisez STC Bâtiment › Commercial"

export function reponseFermee(req: Request): Response {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors })
  return new Response(JSON.stringify({ error: MESSAGE_FERME }), {
    status: 410,
    headers: { ...cors, "Content-Type": "application/json" },
  })
}

Deno.serve(reponseFermee)
