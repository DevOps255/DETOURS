"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { API, fcfa } from "@/lib/api";
const OPERATEURS = [["mixx", "Mixx by Yas"], ["flooz", "Flooz"]];

export default function Suivi() {
  const { id } = useParams<{ id: string }>();
  const [r, setR] = useState<any>();
  const [operateur, setOperateur] = useState("mixx");
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    fetch(`${API}/reservations/${id}`).then(async (x) => (x.ok ? setR(await x.json()) : setErreur("Réservation introuvable."))).catch(() => setErreur("Serveur injoignable."));
  }, [id]);
  async function payer() {
    try {
      const x = await fetch(`${API}/reservations/${id}/paiement`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ operateur }) });
      if (x.ok) setR(await x.json()); else setErreur("Le paiement n’a pas abouti.");
    } catch { setErreur("Serveur injoignable."); }
  }

  return (
    <section className="section page container prose">
      <h1 className="section__title">{r?.statut === "payee" ? "Votre reçu" : "Votre réservation"}</h1>
      {r && <>
        <p>Référence : <b>{r.id}</b><br />{r.nom}, {r.personnes} pers.<br />{r.destination}, le {r.date}<br />Total : {fcfa(r.total)}<br />Acompte (30 %) : <b>{fcfa(r.acompte)}</b></p>
        {r.statut === "en_attente" && <div className="form">
          <p>Paiement de démonstration : aucun argent n’est prélevé.</p>
          {OPERATEURS.map(([v, nom]) => (
            <label key={v} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <input type="radio" name="op" checked={operateur === v} onChange={() => setOperateur(v)} />
              <img src={`/paiement/${v}.png`} alt={nom} style={{ height: 48 }} />
            </label>
          ))}
          <button className="button" onClick={payer}>Payer l’acompte</button>
        </div>}
        {r.statut === "payée" && <><p>Acompte reçu. Gardez la référence.</p><button className="button" onClick={() => print()}>Imprimer</button></>}
        {r.statut === "expirée" && <p>Le délai de 15 minutes est passé. Recommencez la réservation.</p>}
      </>}
      <p role="alert">{erreur}</p>
    </section>
  );
}
