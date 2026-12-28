export const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
export const fcfa = (n: number) => `${n.toLocaleString("fr-FR")} F CFA`;
