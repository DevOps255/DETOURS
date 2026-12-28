"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getDestinations, Destination } from "@/lib/data";

export const Infos = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  useEffect(() => { getDestinations().then(setDestinations); }, []);
  return (<>
    <div className="home__social">
      {[["facebook-box", "facebook"], ["instagram", "instagram"], ["twitter", "twitter"]].map(([i, s]) => <a key={s} href={`https://www.${s}.com/`} className="home__social-link" aria-label={s}><i className={`ri-${i}-fill`} /></a>)}
    </div>
    <div className="home__info">
      <div><span className="home__info-title">{destinations.length} destinations à visiter</span><Link href="/destinations" className="button button--flex button--link home__info-button">Voir <i className="ri-arrow-right-line" /></Link></div>
      <div className="home__info-overlay"><img src="/img/home2.jpg" alt="" className="home__info-img" /></div>
    </div>
  </>);
};
