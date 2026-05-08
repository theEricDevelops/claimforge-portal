import { defineField, FieldType, RelationType } from 'twenty-sdk/define';
import {
  POLICY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIMS_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: POLICY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'claims',
  label: 'Claims',
  type: FieldType.RELATION,
  icon: 'IconList',
  objectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: CLAIMS_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});