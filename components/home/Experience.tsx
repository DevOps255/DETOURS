"use client";
import { useEffect, useState } from "react";
import { getDestinations, Destination } from "@/lib/data";

export const Experience = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  useEffect(() => { getDestinations().then(setDestinations); }, []);
  const regions = Array.from(new Set(destinations.map((d) => d.region)));

  return (
    <section className="experience section">
      <h2 className="section__title">Un voyage préparé <br /> avec vous</h2>
      <div className="experience__container container grid">
        <div className="experience__content grid">
          {[[destinations.length, "Destinations"], [regions.length, "Zones"], [60, "Voyageurs maximum"]].map(([n, t]) => <div key={t} className="experience__data"><h2 className="experience__number">{n}</h2><span className="experience__description">{t}</span></div>)}
        </div>
        <div className="experience__img grid">
          <div className="experience__overlay"><img src="/img/experience1.jpg" alt="" className="experience__img-one" /></div>
          <div className="experience__overlay"><img src="/img/experience2.jpg" alt="" className="experience__img-two" /></div>
        </div>
      </div>
    </section>
  );
};
