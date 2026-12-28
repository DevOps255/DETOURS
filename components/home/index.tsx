"use client";
import { useEffect } from "react";
import { Discover } from "./Discover";
import { Experience } from "./Experience";
import { Video } from "./Video";
import { Subscribe } from "./Subscribe";
import { Sponsors } from "./Sponsors";

export { Infos } from "./Infos";

export const Haut = () => {
  useEffect(() => {
    import("scrollreveal").then(({ default: ScrollReveal }) =>
      ScrollReveal({ distance: "60px", duration: 2800 }).reveal(".home__data, .home__social-link, .home__info, .discover__container, .about__data, .about__img-overlay, .experience__data, .experience__overlay, .place__card", { origin: "top", interval: 100 }));
  }, []);

  return (<>
    <Discover />
    <Experience />
    <Video />
  </>);
};

export const Fin = () => (<>
  <Subscribe />
  <Sponsors />
</>);

export const Blocs = ({ fin }: { fin?: boolean }) => (fin ? <Fin /> : <Haut />);
