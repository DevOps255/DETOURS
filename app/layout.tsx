import "./globals.css";
import Link from "next/link";
import { Header, ScrollUp } from "@/components/ui";
import { SITE, getDestinations } from "@/lib/data";
export const metadata = { title: `${SITE}, voyages au Togo`, icons: "/img/favicon.png" };
export default async function Layout({ children }: { children: React.ReactNode }) {
  const destinations = await getDestinations();
  return (
    <html lang="fr">
      <head><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/remixicon@2.5.0/fonts/remixicon.css" /></head>
      <body>
        <Header />
        <main className="main">{children}</main>
        <footer className="footer section">
          <div className="footer__container container grid">
            <div className="footer__content grid">
              <div className="footer__data">
                <h3 className="footer__title">{SITE}</h3>
                <p className="footer__description">Vous choisissez la destination, <br />nous préparons le voyage.</p>
              </div>
              <div className="footer__data">
                <h3 className="footer__subtitle">Découvrir</h3>
                <ul>
                  <li className="footer__item"><Link className="footer__link" href="/destinations">Toutes les destinations</Link></li>
                  {destinations.slice(0, 3).map((d) => (
                    <li key={d.slug} className="footer__item"><Link className="footer__link" href={`/destinations/${d.slug}`}>{d.nom}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="footer__data"><h3 className="footer__subtitle">Agence</h3><ul><li className="footer__item"><Link className="footer__link" href="/a-propos">À propos</Link></li><li className="footer__item"><Link className="footer__link" href="/contact">Contact</Link></li></ul></div>
              <div className="footer__data"><h3 className="footer__subtitle">Aide</h3><ul><li className="footer__item"><Link className="footer__link" href="/contact">Demander un devis</Link></li><li className="footer__item"><Link className="footer__link" href="/a-propos">Comment ça se passe</Link></li></ul></div>
            </div>
            <div className="footer__rights"><p className="footer__copy">© {new Date().getFullYear()} {SITE}</p></div>
          </div>
        </footer>
        <ScrollUp />
      </body>
    </html>
  );
}
