import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import {
  CLAIM_MESSAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  MESSAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: CLAIM_MESSAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'messages',
  label: 'Messages',
  type: FieldType.RELATION,
  description: 'Messages related to this claim.',
  icon: 'IconMessageCircle',
  objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.message.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: MESSAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});