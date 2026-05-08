import { defineObject, FieldType } from 'twenty-sdk/define';

export const NAME_FIELD_UNIVERSAL_IDENTIFIER =
  '7f6fc6da-2fb0-4854-bb60-c60e9de1e498';

export default defineObject({
  universalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
  nameSingular: 'lor',
  namePlural: 'lors',
  labelSingular: 'LOR',
  labelPlural: 'LORs',
  icon: 'IconBox',
  labelIdentifierFieldMetadataUniversalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      description: 'Name of the lor',
      icon: 'IconAbc',
    },
  ],
});
