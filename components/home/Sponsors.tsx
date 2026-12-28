"use client";
import { useEffect, useState } from "react";
import { getDestinations } from "@/lib/data";

export const Sponsors = () => {
  const [regions, setRegions] = useState<string[]>([]);
  useEffect(() => { getDestinations().then(ds => setRegions(Array.from(new Set(ds.map(d => d.region))))); }, []);

  return (
    <section className="sponsor section"><div className="sponsor__container container grid">
      {regions.map((r) => <div key={r} className="sponsor__content"><span className="section__title">{r}</span></div>)}
    </div></section>
  );
};
