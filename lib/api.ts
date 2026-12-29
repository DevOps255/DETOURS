export const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
export const fcfa = (n: number) => `${n.toLocaleString("fr-FR")} F CFA`;
export const srcImg = (img: string) =>
  !img ? "/img/place1.jpg" : img.startsWith("http") ? img : img.includes(".") ? `/img/${img}` : `/img/${img}.jpg`;

