"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";

const LIENS = [["/", "Accueil"], ["/destinations", "Destinations"], ["/a-propos", "À propos"], ["/contact", "Contact"]];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    try { setDark(localStorage.theme === "dark"); } catch {}
    const f = () => setScroll(window.scrollY > 80);
    addEventListener("scroll", f);
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.classList.toggle("dark-theme", dark); }, [dark]);
  const theme = () => { setDark(!dark); try { localStorage.theme = dark ? "light" : "dark"; } catch {} };
  return (
    <header className={`header ${scroll || path !== "/" ? "scroll-header" : ""}`}>
      <nav className="nav container">
        <Link href="/" className="nav__logo">{SITE}</Link>
        <div className={`nav__menu ${open ? "show-menu" : ""}`}>
          <ul className="nav__list">
            {LIENS.map(([h, t]) => (
              <li key={h}><Link href={h} onClick={() => setOpen(false)} className={`nav__link ${path === h ? "active-link" : ""}`}>{t}</Link></li>
            ))}
          </ul>
          <div className="nav__dark">
            <span className="change-theme-name">Mode sombre</span>
            <button className="change-theme" onClick={theme} aria-label="Changer de thème"><i className={dark ? "ri-sun-line" : "ri-moon-line"} /></button>
          </div>
          <i className="ri-close-line nav__close" onClick={() => setOpen(false)} />
        </div>
        <button className="nav__toggle" style={{ background: "none", border: 0 }} onClick={() => setOpen(true)} aria-label="Ouvrir le menu"><i className="ri-function-line" /></button>
      </nav>
    </header>
  );
}
