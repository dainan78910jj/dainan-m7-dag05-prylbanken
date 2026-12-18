// Steg 2b · Felläge.
// UPPGIFT: Returnera <div role="alert"> med
//   - <p> som visar meddelande
//   - <Button onClick={onForsokIgen}>Försök igen</Button>   (importera Button från ./Button.tsx)

import Button from "./Button";

type FelmeddelandeProps = {
  meddelande: string;
  onForsokIgen: () => void;
};

export default function Felmeddelande({
  meddelande,
  onForsokIgen,
}: FelmeddelandeProps) {
  return (
    <div role="alert">
      <p>{meddelande}</p>
      <Button onClick={onForsokIgen}>Försök igen</Button>
    </div>
  );
}
