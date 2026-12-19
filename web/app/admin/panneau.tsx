"use client";
import { Admin, Datagrid, List, NumberField, Resource, TextField, FunctionField } from "react-admin";
import { srcImg } from "@/components/cards";
import { EditDest, CreaDest } from "./resources/Destinations";
import { EditRes } from "./resources/Reservations";
import { NouveauDepart } from "./resources/Departs";
import { Suivi } from "./resources/Demandes";
import { dataProvider } from "./logic/dataProvider";
import { authProvider } from "./logic/authProvider";
import { StatutField, FiltresComun } from "./ui/Fields";

const BaseList = ({ champs, filters, modifiable = true }: any) => (
  <List filters={filters}>
    <Datagrid bulkActionButtons={false} rowClick={modifiable ? "edit" : false}>
      {champs.map((c: string) => {
        if (c === "img") return <FunctionField key={c} label="Image" render={(r: any) => <img src={srcImg(r.img)} alt="" style={{ width: 50, height: 30, objectFit: "cover", borderRadius: 4 }} />} />;
        if (c === "statut") return <StatutField key={c} source="statut" />;
        return ["total", "acompte", "prix", "places", "libres", "jours", "personnes"].includes(c) 
          ? <NumberField key={c} source={c} /> 
          : <TextField key={c} source={c} />;
      })}
    </Datagrid>
  </List>
);

export default function Panneau() {
  return (
    <div className="page">
      <Admin dataProvider={dataProvider} authProvider={authProvider} requireAuth>
        <Resource 
          name="destinations" 
          list={(p) => <BaseList {...p} champs={["img", "id", "nom", "region", "prix", "jours"]} />} 
          edit={EditDest} 
          create={CreaDest} 
        />
        <Resource 
          name="reservations" 
          list={(p) => <BaseList {...p} filters={<FiltresComun />} champs={["id", "nom", "telephone", "destination", "date", "personnes", "total", "statut"]} />} 
          edit={EditRes} 
        />
        <Resource 
          name="departs" 
          options={{ label: "Départs" }} 
          list={(p) => <BaseList {...p} champs={["destination", "date", "places", "libres", "prix"]} />} 
          create={NouveauDepart} 
        />
        <Resource 
          name="demandes" 
          list={(p) => <BaseList {...p} filters={<FiltresComun />} champs={["nom", "telephone", "destination", "date", "personnes", "statut"]} />} 
          edit={Suivi} 
        />
      </Admin>
    </div>
  );
}
