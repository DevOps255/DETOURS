import { Suspense } from "react";
import { Formulaire } from "./form";
export default function Page() {
  return <section className="section page container"><h1 className="section__title">Demander un devis</h1><Suspense><Formulaire /></Suspense></section>;
}
