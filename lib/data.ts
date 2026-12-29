import { API } from "./api";

export const SITE = "Détours";
export type Destination = { id: string; slug: string; nom: string; region: string; img: string; resume: string; aVoir: string[]; prix: number; jours: number };

export const getDestinations = async (): Promise<Destination[]> => {
  try {
    const isServer = typeof window === "undefined";
    const options: RequestInit = isServer ? { cache: "no-store" } : {};
    const r = await fetch(API + "/destinations", options);
    if (!r.ok) return [];
    const raw = await r.json();
    return raw.map((d: any) => ({
      ...d,
      slug: d.id,
      aVoir: typeof d.aVoir === "string" ? JSON.parse(d.aVoir) : d.aVoir,
    }));
  } catch (e) {
    return [];
  }
};



