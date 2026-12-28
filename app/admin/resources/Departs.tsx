import { Create, SimpleForm, SelectInput, DateInput, NumberInput, required } from "react-admin";
import { useEffect, useState } from "react";
import { API } from "@/lib/api";

export const NouveauDepart = () => {
  const [destinations, setDestinations] = useState<{ id: string, name: string }[]>([]);
  useEffect(() => { fetch(API + "/destinations").then(r => r.json()).then(ds => setDestinations(ds.map((d: any) => ({ id: d.id, name: d.nom })))); }, []);
  return (
    <Create redirect="list"><SimpleForm>
      <SelectInput source="destination" validate={required()} choices={destinations} />
      <DateInput source="date" validate={required()} />
      <NumberInput source="places" validate={required()} />
      <NumberInput source="prix" validate={required()} />
    </SimpleForm></Create>
  );
};
