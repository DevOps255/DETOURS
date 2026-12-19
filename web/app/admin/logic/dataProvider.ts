import { DataProvider } from "react-admin";
import { API } from "@/lib/api";

async function appel(chemin: string, init: RequestInit = {}) {
  const r = await fetch(API + chemin, { 
    ...init, 
    headers: { 
      "Content-Type": "application/json", 
      "x-admin-token": sessionStorage.secret ?? "" 
    } 
  });
  if (!r.ok) throw Object.assign(new Error("Refusé"), { status: r.status });
  return r.json();
}

const chemin = (r: string) => {
  if (r === "demandes") return "/demandes";
  if (r === "destinations") return "/admin/destinations";
  return `/admin/${r}`;
};

export const dataProvider: DataProvider = {
  getList: async (res: string, { pagination, filter }: any) => {
    let tout = await appel(chemin(res));
    
    // Filtrage basique côté client pour la recherche
    if (filter.q) {
      const q = filter.q.toLowerCase();
      tout = tout.filter((x: any) => 
        Object.values(x).some(v => String(v).toLowerCase().includes(q))
      );
    }
    if (filter.statut) {
      tout = tout.filter((x: any) => x.statut === filter.statut);
    }

    const { page, perPage } = pagination;
    let items = tout.map((d: any) => ({ ...d, id: d.id ?? d.slug }));
    
    if (res === "destinations") {
      items = items.map((d: any) => ({
        ...d,
        aVoir: (typeof d.aVoir === "string" ? JSON.parse(d.aVoir) : d.aVoir).map((v: string) => ({ value: v }))
      }));
    }
    
    return { 
      data: items.slice((page - 1) * perPage, page * perPage), 
      total: items.length 
    };
  },
  getOne: async (res: string, { id }: any) => {
    const tout = await appel(chemin(res));
    const item = tout.find((x: any) => String(x.id ?? x.slug) === String(id));
    const d = { ...item, id: item.id ?? item.slug };
    if (res === "destinations" && d.aVoir) {
      d.aVoir = (typeof d.aVoir === "string" ? JSON.parse(d.aVoir) : d.aVoir).map((v: string) => ({ value: v }));
    }
    return { data: d };
  },
  update: async (res: string, { id, data }: any) => {
    const payload = { ...data };
    if (res === "destinations" && Array.isArray(payload.aVoir)) {
      payload.aVoir = JSON.stringify(payload.aVoir.map((v: any) => v.value ?? v));
    }
    await appel(`${chemin(res)}/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
    return { data };
  },
  create: async (res: string, p: any) => {
    const payload = { ...p.data };
    if (res === "destinations" && Array.isArray(payload.aVoir)) {
      payload.aVoir = JSON.stringify(payload.aVoir.map((v: any) => v.value ?? v));
    }
    const result = await appel(chemin(res), { method: "POST", body: JSON.stringify(payload) });
    return { data: { ...result, id: result.id ?? result.slug } };
  },
  delete: async (res: string, { id }: any) => {
    await appel(`${chemin(res)}/${id}`, { method: "DELETE" });
    return { data: { id } };
  }
} as any;
