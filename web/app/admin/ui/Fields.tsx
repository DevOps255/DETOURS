import { ChipField, Filter, SelectInput, TextInput, useRecordContext } from "react-admin";

export const StatutField = ({ source }: { source: string }) => {
  const record = useRecordContext();
  const val = record ? record[source] : "";
  let color = "#666";
  if (["payee", "confirmee"].includes(val)) color = "#2e7d32";
  if (["en_attente", "nouvelle"].includes(val)) color = "#ed6c02";
  if (["expiree", "annulee"].includes(val)) color = "#d32f2f";
  
  return <ChipField source={source} style={{ backgroundColor: color, color: "white", fontWeight: "bold" }} />;
};

export const FiltresComun = (props: any) => (
  <Filter {...props}>
    <TextInput label="Recherche" source="q" alwaysOn />
    <SelectInput source="statut" choices={[
      { id: "nouvelle", name: "Nouvelle" },
      { id: "payee", name: "Payée" },
      { id: "en_attente", name: "En attente" },
      { id: "rappelee", name: "Rappelée" },
      { id: "confirmee", name: "Confirmée" },
      { id: "annulee", name: "Annulée" },
      { id: "expiree", name: "Expirée" },
    ]} />
  </Filter>
);
