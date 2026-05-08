import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import {
  COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  COVERAGES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  POLICY_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: COVERAGES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'policy',
  label: 'Policy',
  type: FieldType.RELATION,
  objectUniversalIdentifier: COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: POLICY_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'policyId',
  },
});
