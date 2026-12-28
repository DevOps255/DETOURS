"use client";
import { FormEvent, useState } from "react";
import { API } from "@/lib/api";

export const Subscribe = () => {
  const [etat, setEtat] = useState("");
  async function abonner(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;
    try {
      const r = await fetch(`${API}/abonnes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      setEtat(r.ok ? "Inscription enregistrée." : "Vérifiez l’adresse e-mail.");
    } catch { setEtat("Serveur injoignable. Réessayez."); }
  }
  return (
    <section className="subscribe section"><div className="subscribe__bg"><div className="subscribe__container container">
      <h2 className="section__title subscribe__title">Recevez nos départs</h2>
      <p className="subscribe__description">Les prochaines dates, par e-mail.</p>
      <form className="subscribe__form" onSubmit={abonner}><input name="email" type="email" required placeholder="Votre e-mail" className="subscribe__input" /><button className="button">S’inscrire</button></form>
      <p className="subscribe__description" role="status">{etat}</p>
    </div></div></section>
  );
};
