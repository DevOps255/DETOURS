import { Create, Edit, SimpleForm, TextInput, NumberInput, ArrayInput, SimpleFormIterator, required } from "react-admin";

const PointsInteret = () => (
  <ArrayInput source="aVoir" label="Points d'interet">
    <SimpleFormIterator>
      <TextInput source="value" label="Point" validate={required()} />
    </SimpleFormIterator>
  </ArrayInput>
);

export const EditDest = () => (
  <Edit redirect="list">
    <SimpleForm>
      <TextInput source="id" label="Slug (URL)" disabled />
      <TextInput source="nom" validate={required()} />
      <TextInput source="region" validate={required()} />
      <TextInput source="img" label="Image" validate={required()} />
      <TextInput source="resume" multiline validate={required()} />
      <NumberInput source="prix" validate={required()} />
      <NumberInput source="jours" validate={required()} />
      <PointsInteret />
    </SimpleForm>
  </Edit>
);

export const CreaDest = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="id" label="Slug" validate={required()} />
      <TextInput source="nom" validate={required()} />
      <TextInput source="region" validate={required()} />
      <TextInput source="img" label="Image" validate={required()} />
      <TextInput source="resume" multiline validate={required()} />
      <NumberInput source="prix" validate={required()} />
      <NumberInput source="jours" validate={required()} />
      <PointsInteret />
    </SimpleForm>
  </Create>
);
