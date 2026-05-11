import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import {
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIMS_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
  universalIdentifier: CLAIM_CONTACT_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'claim',
  label: 'Claim',
  type: FieldType.RELATION,
  icon: 'IconFileText',
  objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: CLAIMS_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'claimId',
  },
});
