import { Edit, SimpleForm, TextInput, SelectInput, required } from "react-admin";

export const EditRes = () => (
  <Edit redirect="list"><SimpleForm>
    <TextInput source="nom" validate={required()} />
    <TextInput source="telephone" validate={required()} />
    <SelectInput source="statut" choices={[{ id: "en_attente", name: "En attente" }, { id: "payee", name: "Payée" }, { id: "expiree", name: "Expirée" }]} />
  </SimpleForm></Edit>
);
