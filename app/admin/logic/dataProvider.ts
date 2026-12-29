import { DataProvider, HttpError } from "react-admin";
import { API } from "@/lib/api";

async function appel(chemin: string, init: RequestInit = {}) {
  const r = await fetch(API + chemin, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "x-admin-token": sessionStorage.secret ?? ""
    }
  });
  if (!r.ok) {
    const msg = r.status === 401 || r.status === 403 ? "Session expirée ou code secret invalide" : "Erreur serveur";
    throw new HttpError(msg, r.status);
  }
  return r.json();
}

const getPath = (res: string) => {
  if (res === "demandes") return "/demandes";
  if (res === "destinations") return "/admin/destinations";
  return `/admin/${res}`;
};

const parseAVoir = (raw: unknown): { value: string }[] => {
  if (Array.isArray(raw)) {
    return raw.map((v: any) => (typeof v === "object" && v !== null ? { value: String(v.value ?? "") } : { value: String(v) }));
  }
  if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map((v: any) => ({ value: String(v?.value ?? v) })) : [];
    } catch {
      return [];
    }
  }
  return [];
};

export const dataProvider: DataProvider = {
  getList: async (res: string, { pagination, filter }: any) => {
    let all = await appel(getPath(res));

    // Basic client-side filtering for search
    if (filter.q) {
      const q = filter.q.toLowerCase();
      all = all.filter((x: any) =>
        Object.values(x).some(v => String(v).toLowerCase().includes(q))
      );
    }
    if (filter.statut) {
      all = all.filter((x: any) => x.statut === filter.statut);
    }

    const { page, perPage } = pagination;
    let items = all.map((d: any) => ({ ...d, id: d.id ?? d.slug }));

    if (res === "destinations") {
      items = items.map((d: any) => ({
        ...d,
        aVoir: parseAVoir(d.aVoir)
      }));
    }

    return {
      data: items.slice((page - 1) * perPage, page * perPage),
      total: items.length
    };
  },
  getOne: async (res: string, { id }: any) => {
    const all = await appel(getPath(res));
    const item = all.find((x: any) => String(x.id ?? x.slug) === String(id));
    if (!item) throw new HttpError("Not found", 404);
    const d = { ...item, id: item.id ?? item.slug };
    if (res === "destinations") {
      d.aVoir = parseAVoir(d.aVoir);
    }
    return { data: d };
  },
  update: async (res: string, { id, data }: any) => {
    const payload = { ...data };
    if (res === "destinations") {
      payload.aVoir = Array.isArray(payload.aVoir)
        ? JSON.stringify(payload.aVoir.map((v: any) => v?.value ?? v))
        : (typeof payload.aVoir === "string" ? payload.aVoir : "[]");
    }
    const result = await appel(`${getPath(res)}/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
    const normalized = { ...data, ...result, id: result.id ?? result.slug ?? id };
    if (res === "destinations") {
      normalized.aVoir = parseAVoir(normalized.aVoir);
    }
    return { data: normalized };
  },
  create: async (res: string, p: any) => {
    const payload = { ...p.data };
    if (res === "destinations") {
      payload.aVoir = Array.isArray(payload.aVoir)
        ? JSON.stringify(payload.aVoir.map((v: any) => v?.value ?? v))
        : (typeof payload.aVoir === "string" ? payload.aVoir : "[]");
    }
    const result = await appel(getPath(res), { method: "POST", body: JSON.stringify(payload) });
    const normalized = { ...result, id: result.id ?? result.slug };
    if (res === "destinations") {
      normalized.aVoir = parseAVoir(normalized.aVoir);
    }
    return { data: normalized };
  },
  delete: async (res: string, { id }: any) => {
    await appel(`${getPath(res)}/${id}`, { method: "DELETE" });
    return { data: { id } };
  }
} as any;
