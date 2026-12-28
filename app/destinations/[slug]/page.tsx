import Link from "next/link";
import { notFound } from "next/navigation";
import { getDestinations } from "@/lib/data";
import { fcfa } from "@/lib/api";
import { srcImg } from "@/components/cards";
export const generateStaticParams = async () => (await getDestinations()).map(({ slug }) => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = (await getDestinations()).find((x) => x.slug === slug);
  if (!d) notFound();
  return (
    <article className="section page container prose">
      <h1 className="section__title">{d.nom}</h1>
      <img src={srcImg(d.img)} alt="" style={{ borderRadius: "1rem", marginBottom: "1rem" }} />
      <p>{d.resume}</p>
      <p><b>{fcfa(d.prix)}</b> par personne, {d.jours} jour(s).</p>
      <h2>À voir</h2>
      <ul>{d.aVoir.map((a) => <li key={a}>{a}</li>)}</ul>
      <Link className="button" href={`/reserver/${d.slug}`}>Réserver</Link>{" "}
      <Link className="button button--link" href={`/contact?d=${d.slug}`}>Demander un devis</Link>
    </article>
  );
}
