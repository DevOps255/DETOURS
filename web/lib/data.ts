import { API } from "./api";

export const SITE = "Détours";
export type Destination = { id: string; slug: string; nom: string; region: string; img: string; resume: string; aVoir: string[]; prix: number; jours: number };

export const getDestinations = async (): Promise<Destination[]> => {
  try {
    const r = await fetch(API + "/destinations", { next: { revalidate: 60 } });
    if (!r.ok) return [];
    const raw = await r.json();
    return raw.map((d: any) => ({
      ...d,
      slug: d.id, // Use ID as slug for compatibility
      aVoir: typeof d.aVoir === "string" ? JSON.parse(d.aVoir) : d.aVoir
    }));
  } catch (e) {
    console.error("Error loading destinations", e);
    return [];
  }
};
