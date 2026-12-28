import Link from "next/link";
import { Blocs, Infos } from "@/components/home";
import { Cards } from "@/components/cards";
import { getDestinations } from "@/lib/data";
export default async function Home() {
  const destinations = await getDestinations();
  return (<>
    <section className="home">
      <img src="/img/home1.jpg" alt="" className="home__img" />
      <div className="home__container container grid"><div className="home__data">
        <span className="home__data-subtitle">De Lomé à la Kara</span>
        <h1 className="home__data-title">Voyagez au Togo, <br /><b>à votre rythme</b></h1>
        <Link href="/destinations" className="button">Voir les destinations</Link>
      </div><Infos /></div>
    </section>
    <section className="about section"><div className="about__container container grid">
      <div className="about__data">
        <h2 className="section__title about__title">Vous choisissez, nous organisons</h2>
        <p className="about__description">Dites-nous où aller, quand et à combien. Nous vous répondons avec un programme et un prix avant tout engagement.</p>
        <Link href="/contact" className="button">Demander un devis</Link>
      </div>
      <div className="about__img">
        <div className="about__img-overlay"><img src="/img/about1.jpg" alt="" className="about__img-one" /></div>
        <div className="about__img-overlay"><img src="/img/about2.jpg" alt="" className="about__img-two" /></div>
      </div>
    </div></section>
    <Blocs />
    <section className="place section"><h2 className="section__title">Choisissez votre destination</h2><Cards items={destinations.slice(0, 5)} /></section>
    <Blocs fin />
  </>);
}
