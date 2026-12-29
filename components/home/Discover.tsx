"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Swiper from "swiper";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { getDestinations, Destination } from "@/lib/data";
import { srcImg } from "@/lib/api";

export const Discover = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  useEffect(() => {
    getDestinations().then(setDestinations);
    const swiper = new Swiper(".discover__container", { modules: [EffectCoverflow], effect: "coverflow", grabCursor: true, centeredSlides: true, slidesPerView: "auto", loop: true, spaceBetween: 32, coverflowEffect: { rotate: 0 } });
    return () => swiper.destroy();
  }, []);

  return (
    <section className="discover section">
      <h2 className="section__title">Les lieux à découvrir</h2>
      <div className="discover__container container swiper"><div className="swiper-wrapper">
        {destinations.slice(0, 4).map((d) => (
          <Link key={d.slug} href={`/destinations/${d.slug}`} className="discover__card swiper-slide">
            <img src={srcImg(d.img)} alt={d.nom} className="discover__img" />
            <div className="discover__data"><h2 className="discover__title">{d.nom}</h2><span className="discover__description">{d.region}</span></div>
          </Link>
        ))}
      </div></div>
    </section>
  );
};


