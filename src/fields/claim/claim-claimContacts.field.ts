import { defineField, FieldType, RelationType } from 'twenty-sdk/define';
import {
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIMS_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
  universalIdentifier: CLAIMS_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'claimContacts',
  label: 'Claim Contacts',
  description: 'Contacts related to this claim.',
  type: FieldType.RELATION,
  icon: 'IconUsers',
  objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: CLAIM_CONTACT_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
