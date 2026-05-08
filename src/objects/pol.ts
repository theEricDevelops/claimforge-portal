import { defineObject, FieldType } from 'twenty-sdk/define';

export const NAME_FIELD_UNIVERSAL_IDENTIFIER =
  '60831f6a-c299-4ef7-8810-ae203383fbe4';

export default defineObject({
  universalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
  nameSingular: 'pol',
  namePlural: 'pols',
  labelSingular: 'POL',
  labelPlural: 'POLs',
  icon: 'IconBox',
  labelIdentifierFieldMetadataUniversalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      description: 'Name of the pol',
      icon: 'IconAbc',
    },
  ],
});
