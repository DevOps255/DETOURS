"use client";
import { Admin, Datagrid, DataProvider, AuthProvider, List, NumberField, Resource, TextField, FunctionField } from "react-admin";
import { API } from "@/lib/api";
import { srcImg } from "@/components/cards";
import { EditDest, CreaDest } from "./resources/Destinations";
import { EditRes } from "./resources/Reservations";
import { NouveauDepart } from "./resources/Departs";
import { Suivi } from "./resources/Demandes";

async function appel(chemin: string, init: RequestInit = {}) {
  const r = await fetch(API + chemin, { ...init, headers: { "Content-Type": "application/json", "x-admin-token": sessionStorage.secret ?? "" } });
  if (!r.ok) throw Object.assign(new Error("Refusé"), { status: r.status });
  return r.json();
}
const chemin = (r: string) => {
  if (r === "demandes") return "/demandes";
  if (r === "destinations") return "/admin/destinations";
  return `/admin/${r}`;
};

const data = {
  getList: async (res: string, { pagination }: any) => {
    const tout = await appel(chemin(res));
    const { page, perPage } = pagination;
    let items = tout.map((d: any) => ({ ...d, id: d.id ?? d.slug }));
    if (res === "destinations") {
      items = items.map((d: any) => ({
        ...d,
        aVoir: (typeof d.aVoir === "string" ? JSON.parse(d.aVoir) : d.aVoir).map((v: string) => ({ value: v }))
      }));
    }
    return { data: items.slice((page - 1) * perPage, page * perPage), total: items.length };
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
} as unknown as DataProvider;

const auth: AuthProvider = {
  login: async ({ password }) => {
    const r = await fetch(API + "/admin/verif", { headers: { "x-admin-token": password } });
    if (!r.ok) throw new Error("Accès refusé");
    sessionStorage.secret = password;
  },
  logout: async () => { sessionStorage.removeItem("secret"); },
  checkAuth: async () => {
    if (!sessionStorage.secret) throw new Error();
    const r = await fetch(API + "/admin/verif", { headers: { "x-admin-token": sessionStorage.secret } });
    if (!r.ok) { sessionStorage.removeItem("secret"); throw new Error(); }
  },
  checkError: async (e) => { if (e.status === 401) throw e; },
};

const liste = (champs: string[], modifiable = true) => () => (
  <List>
    <Datagrid bulkActionButtons={false} rowClick={modifiable ? "edit" : false}>
      {champs.map((c) => {
        if (c === "img") return <FunctionField key={c} label="Image" render={(r: any) => <img src={srcImg(r.img)} alt="" style={{ width: 50, height: 30, objectFit: "cover", borderRadius: 4 }} />} />;
        return ["total", "acompte", "prix", "places", "libres", "jours"].includes(c) ? <NumberField key={c} source={c} /> : <TextField key={c} source={c} />;
      })}
    </Datagrid>
  </List>
);

export default function Panneau() {
  return (
    <div className="page">
      <Admin dataProvider={data} authProvider={auth} requireAuth>
        <Resource name="destinations" list={liste(["img", "id", "nom", "region", "prix", "jours"])} edit={EditDest} create={CreaDest} />
        <Resource name="reservations" list={liste(["id", "nom", "telephone", "destination", "date", "personnes", "total", "statut"])} edit={EditRes} />
        <Resource name="departs" options={{ label: "Départs" }} create={NouveauDepart} list={liste(["destination", "date", "places", "libres", "prix"])} />
        <Resource name="demandes" edit={Suivi} list={liste(["nom", "telephone", "destination", "date", "personnes", "statut"])} />
      </Admin>
    </div>
  );
}
