import Link from "next/link";
import { Destination } from "@/lib/data";
import { fcfa } from "@/lib/api";
export const srcImg = (img: string) => !img ? "/img/place1.jpg" : img.startsWith("http") ? img : (img.includes(".") ? `/img/${img}` : `/img/${img}.jpg`);

export const Cards = ({ items }: { items: Destination[] }) => (
  <div className="place__container container grid">
    {items.map((d) => (
      <Link key={d.slug} href={`/destinations/${d.slug}`} className="place__card">
        <img src={srcImg(d.img)} alt="" className="place__img" />
        <div className="place__content"><span className="place__rating"><i className="ri-calendar-line place__rating-icon" /><span className="place__rating-number">{d.jours} j</span></span>
          <div className="place__data"><h3 className="place__title">{d.nom}</h3><span className="place__subtitle">{d.region}</span><span className="place__price">{fcfa(d.prix)}</span></div>
        </div>
        <span className="button button--flex place__button"><i className="ri-arrow-right-line" /></span>
      </Link>
    ))}
  </div>
);
