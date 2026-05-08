import { defineObject, FieldType } from 'twenty-sdk/define';

export const NAME_FIELD_UNIVERSAL_IDENTIFIER =
  '32ffb73e-9945-442a-956b-9896948f9f9f';

export default defineObject({
  universalIdentifier: 'e84b8087-ff64-4234-a963-663a68e6f356',
  nameSingular: 'estimate',
  namePlural: 'estimates',
  labelSingular: 'Estimate',
  labelPlural: 'Estimates',
  icon: 'IconBox',
  labelIdentifierFieldMetadataUniversalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      description: 'Name of the estimate',
      icon: 'IconAbc',
    },
  ],
});
