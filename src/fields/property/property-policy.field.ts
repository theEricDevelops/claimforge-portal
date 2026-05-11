import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import {
  PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  PROPERTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  POLICY_PROPERTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
  universalIdentifier: PROPERTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'policy',
  label: 'Policy',
  description: 'The policy that covers this property',
  type: FieldType.RELATION,
  icon: 'IconFileText',
  objectUniversalIdentifier: PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: POLICY_PROPERTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'policyId',
  },
});
