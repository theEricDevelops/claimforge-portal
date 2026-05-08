import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import {
  CLAIMS_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: CLAIMS_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'policy',
  label: 'Policy',
  type: FieldType.RELATION,
  description: 'The policy covering this claim.',
  icon: 'IconShieldCheck',
  objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: POLICY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'policyId',
  },
});