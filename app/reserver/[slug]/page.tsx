"use client";
import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { API, fcfa } from "@/lib/api";

export default function Reserver() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const [departs, setDeparts] = useState<{ id: number; date: string; prix: number; libres: number }[]>();
  const [erreur, setErreur] = useState("");
  useEffect(() => {
    fetch(`${API}/departs?destination=${slug}`).then((r) => r.json()).then(setDeparts).catch(() => setErreur("Serveur injoignable."));
  }, [slug]);
  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    try {
      const r = await fetch(`${API}/reservations`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ departId: Number(f.get("depart")), nom: f.get("nom"), telephone: f.get("telephone"), personnes: Number(f.get("personnes")) }) });
      const data = await r.json();
      if (!r.ok) return setErreur(r.status === 409 ? "Il ne reste plus assez de places." : "Réservation refusée. Vérifiez les champs.");
      router.push(`/reservation/${data.id}`);
    } catch { setErreur("Serveur injoignable."); }
  }
  return (
    <section className="section page container">
      <h1 className="section__title">Réserver</h1>
      <form className="form" onSubmit={envoyer}>
        <label>Départ<select name="depart" required>{departs?.map((d) => <option key={d.id} value={d.id} disabled={!d.libres}>{d.date}, {fcfa(d.prix)}, {d.libres} places</option>)}</select></label>
        <label>Nom complet<input name="nom" required minLength={2} /></label>
        <label>Téléphone<input name="telephone" type="tel" required pattern="\+?[0-9 ]{8,20}" /></label>
        <label>Personnes<input name="personnes" type="number" min={1} max={12} defaultValue={1} required /></label>
        <button className="button" disabled={!departs?.length}>Bloquer mes places 15 minutes</button>
        <p role="alert">{erreur}</p>
      </form>
    </section>
  );
}
