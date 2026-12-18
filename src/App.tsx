// Steg 3 · Data från ett API. useEffect kör kod EFTER att komponenten ritats: här startar vi hämtningen.
// Just nu använder appen fortfarande den lokala listan. Byt till hämtning:
// UPPGIFT:
//   - const [hamtning, setHamtning] = useState<Hamtning>({ status: "laddar" });
//   - const [forsok, setForsok] = useState(0);
//   - useEffect(() => { ... }, [forsok]):
//       const controller = new AbortController();
//       hamtaPrylar(controller.signal).then(prylar => setHamtning({ status: "klar", prylar })).catch(...)
//       i catch: ignorera AbortError (err instanceof DOMException && err.name === "AbortError"), annars setHamtning({ status: "fel", meddelande })
//       return () => controller.abort();   // städfunktion
//   - status "laddar": visa <Laddar />    status "fel": visa <Felmeddelande ... onForsokIgen={forsokIgen} />
//   - status "klar": visa filter, antal och prylar som idag (men från hamtning.prylar)
//   - forsokIgen: setHamtning({ status: "laddar" }) och setForsok(forsok + 1)
import { useState } from "react";
import Layout from "./components/Layout.tsx";
import Prylar from "./components/Prylar.tsx";
import Filter from "./components/Filter.tsx";
import Card from "./components/Card.tsx";
// import { prylar } from "./data/prylar.ts";
import { toggleFavorit } from "./utils/favoriter.ts";
import { filtreraPrylar, tomtFilter } from "./utils/filter.ts";
import type { Filter as FilterTyp } from "./types.ts";
import { useEffect } from "react";
import { hamtaPrylar } from "./api/prylar.ts";
import type { Hamtning } from "./types.ts";
import Laddar from "./components/Laddar.tsx";
import Felmeddelande from "./components/Felmeddelande.tsx";

export default function App() {
  const [favoriter, setFavoriter] = useState<number[]>([]);
  const [filter, setFilter] = useState<FilterTyp>(tomtFilter);

  const [hamtning, setHamtning] = useState<Hamtning>({ status: "laddar" });
  const [forsok, setForsok] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    hamtaPrylar(controller.signal)
      .then((prylarArray) => {
        setHamtning({ status: "klar", prylar: prylarArray });
      })
      .catch((e: Error) => {
        if (e instanceof DOMException && e.name === "AbortError") {
          return;
        } else {
          setHamtning({ status: "fel", meddelande: e.message });
        }
      });
    return () => controller.abort();
  }, [forsok]);

  function forsokIgen() {
    setHamtning({ status: "laddar" });
    setForsok(forsok + 1);
  }

  let element = <p>Page not loaded successfully!</p>;

  if (hamtning.status === "klar") {
    const synliga = filtreraPrylar(hamtning.prylar, filter);
    element =
      synliga.length === 0 ? (
        <p>Inga prylar matchar dina filter.</p>
      ) : (
        <div>
          <p className="antal" aria-live="polite">
            Visar {synliga.length} av {hamtning.prylar.length} prylar
          </p>
          <Prylar
            prylar={synliga}
            favoriter={favoriter}
            onToggleFavorit={hanteraToggle}
          />
        </div>
      );
  } else if (hamtning.status === "laddar") {
    element = <Laddar />;
  } else {
    element = (
      <Felmeddelande
        meddelande={hamtning.meddelande}
        onForsokIgen={forsokIgen}
      />
    );
  }

  function hanteraToggle(id: number) {
    setFavoriter(toggleFavorit(favoriter, id));
  }

  return (
    <Layout antalFavoriter={favoriter.length}>
      <Filter filter={filter} onChange={setFilter} />

      {element}
      <Card rubrik="Så funkar det">
        <ol>
          <li>Hitta en pryl hos en granne.</li>
          <li>Tryck på Låna.</li>
          <li>Hämta, använd och lämna tillbaka.</li>
        </ol>
      </Card>
    </Layout>
  );
}
