import { defineField, FieldType, RelationType } from 'twenty-sdk/define';
import {
  PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  PROPERTY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIMS_PROPERTY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
  universalIdentifier: PROPERTY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'claims',
  label: 'Claims',
  description: 'The claims in which this property is the subject of loss.',
  type: FieldType.RELATION,
  icon: 'IconFileText',
  objectUniversalIdentifier: PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: CLAIMS_PROPERTY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
