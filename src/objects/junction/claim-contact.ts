import { defineObject, FieldType } from 'twenty-sdk/define';
import {
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineObject({
  universalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'claimContact',
  namePlural: 'claimContacts',
  labelSingular: 'Claim Contact',
  labelPlural: 'Claim Contacts',
  icon: 'IconBox',
  labelIdentifierFieldMetadataUniversalIdentifier: CLAIM_CONTACT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: CLAIM_CONTACT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Claim Contact ID',
      description: 'Internal identifier of the Claim Contact record.',
      icon: 'IconAbc',
    },
  ],
});
