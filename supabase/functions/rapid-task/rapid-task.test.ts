// Baticom fermé (30/11/2026) : rapid-task ne lance plus d'appel Ringover, il répond 410 avec un message clair.
import { describe, it, expect, vi } from "vitest"

vi.stubGlobal("Deno", { serve: () => undefined })
const { reponseFermee, MESSAGE_FERME } = await import("./index.ts")

describe("rapid-task (Baticom fermé)", () => {
  it("tout appel reçoit 410 et le message « utilisez STC Bâtiment › Commercial », sans rien appeler", async () => {
    const f = vi.fn()
    vi.stubGlobal("fetch", f)
    const r = reponseFermee(new Request("https://x/functions/v1/rapid-task", { method: "POST", body: JSON.stringify({ to: "0612345678" }) }))
    expect(r.status).toBe(410)
    expect(await r.json()).toEqual({ error: "Baticom est fermé : utilisez STC Bâtiment › Commercial" })
    expect(MESSAGE_FERME).toBe("Baticom est fermé : utilisez STC Bâtiment › Commercial")
    expect(f).not.toHaveBeenCalled()
  })
  it("le pré-vol du navigateur passe (sinon l'écran afficherait une erreur réseau au lieu du message)", () => {
    const r = reponseFermee(new Request("https://x/functions/v1/rapid-task", { method: "OPTIONS" }))
    expect(r.status).toBe(200)
    expect(r.headers.get("Access-Control-Allow-Origin")).toBe("*")
  })
})
