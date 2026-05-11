import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT } from 'twenty-sdk/define';
import {
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  COMPANY_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
  universalIdentifier: CLAIM_CONTACT_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'company',
  label: 'Company',
  type: FieldType.RELATION,
  icon: 'IconBuilding',
  objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.company.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: COMPANY_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'companyId',
  },
});
