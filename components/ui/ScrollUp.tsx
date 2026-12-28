"use client";
import { useEffect, useState } from "react";

export function ScrollUp() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const f = () => setVisible(window.scrollY >= 200);
    addEventListener("scroll", f);
    return () => removeEventListener("scroll", f);
  }, []);
  return <a href="#" className={`scrollup ${visible ? "show-scroll" : ""}`} aria-label="Haut de page"><i className="ri-arrow-up-line scrollup__icon" /></a>;
}
