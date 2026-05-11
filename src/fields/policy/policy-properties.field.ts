import { defineField, FieldType, RelationType } from 'twenty-sdk/define';
import {
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_PROPERTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  PROPERTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
  universalIdentifier: POLICY_PROPERTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'properties',
  label: 'Properties',
  description: 'Properties associated with this policy',
  type: FieldType.RELATION,
  icon: 'IconHome',
  objectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PROPERTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
