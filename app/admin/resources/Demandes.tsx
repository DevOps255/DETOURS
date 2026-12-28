import { Edit, SimpleForm, TextField, SelectInput } from "react-admin";

export const Suivi = () => (
  <Edit mutationMode="pessimistic" redirect="list"><SimpleForm>
    <TextField source="nom" /><TextField source="telephone" /><TextField source="message" />
    <SelectInput source="statut" choices={[{ id: "nouvelle", name: "Nouvelle" }, { id: "rappelee", name: "Rappelée" }, { id: "confirmee", name: "Confirmée" }, { id: "annulee", name: "Annulée" }]} />
  </SimpleForm></Edit>
);
