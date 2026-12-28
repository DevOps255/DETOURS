"use client";
import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getDestinations, Destination } from "@/lib/data";
import { API } from "@/lib/api";
export function Formulaire() {
  const d = useSearchParams().get("d") ?? "";
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [destination, setDestination] = useState(d);
  const [etat, setEtat] = useState("");
  const [envoi, setEnvoi] = useState(false);
  useEffect(() => {
    getDestinations().then((ds) => {
      setDestinations(ds);
      setDestination((prev) => prev || ds[0]?.slug || "");
    });
  }, []);
  useEffect(() => { if (d) setDestination(d); }, [d]);
  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(Array.from(new FormData(form) as unknown as Iterable<[string, string]>));
    setEnvoi(true);
    try {
      const r = await fetch(`${API}/demandes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, personnes: Number(v.personnes) }) });
      if (!r.ok) throw new Error();
      form.reset();
      setEtat("Demande envoyée. Nous vous rappellerons au numéro indiqué.");
    } catch {
      setEtat("La demande n’est pas partie. Vérifiez les champs et votre connexion, puis réessayez.");
    }
    setEnvoi(false);
  }
  return (
    <form className="form" onSubmit={envoyer}>
      <label>Nom complet<input name="nom" required minLength={2} autoComplete="name" /></label>
      <label>Téléphone (avec l’indicatif)<input name="telephone" type="tel" required pattern="\+?[0-9 ]{8,20}" autoComplete="tel" /></label>
      <label>Destination<select name="destination" value={destination} onChange={(e) => setDestination(e.target.value)}>{destinations.map((x) => <option key={x.slug} value={x.slug}>{x.nom}</option>)}</select></label>
      <label>Date de départ<input name="date" type="date" required /></label>
      <label>Nombre de personnes<input name="personnes" type="number" min={1} max={60} defaultValue={1} required /></label>
      <label>Précisions<textarea name="message" rows={3} maxLength={1000} /></label>
      <button className="button" disabled={envoi}>{envoi ? "Envoi…" : "Envoyer la demande"}</button>
      <p role="status">{etat}</p>
    </form>
  );
}
