// Steg 1 · Hämta data med fetch. Funktionen är async: den ger tillbaka ett Promise.
// UPPGIFT:
//   - const svar = await fetch("/prylar.json", { signal });
//   - är svar.ok false? kasta: throw new Error(`Kunde inte hämta prylar (${svar.status})`)
//   - annars: return (await svar.json()) as Pryl[];
// (fetch kastar inte fel för 404/500, därför måste du kolla svar.ok själv.)
import type { Pryl } from "../types.ts";

export async function hamtaPrylar(signal?: AbortSignal): Promise<Pryl[]> {
  const svar = await fetch("/prylar.json", { signal });
  if (!svar.ok) {
    throw new Error(`Kunde inte hämta prylar (${svar.status})`);
  } else {
    return (await svar.json()) as Pryl[];
  }
}
