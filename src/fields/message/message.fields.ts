import { 
  defineField, 
  FieldType, 
  RelationType, 
  OnDeleteAction, 
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS 
} from 'twenty-sdk/define';
import { 
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER, 
  CLAIM_MESSAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
  MESSAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from 'src/constants';

export default defineField({
  universalIdentifier: MESSAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'claim',
  type: FieldType.RELATION,
  label: 'Claim',
  icon: 'IconFileText',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.message.universalIdentifier,
  relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: CLAIM_MESSAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'claimId',
  },
});