import { defineField, FieldType, RelationType, OnDeleteAction} from "twenty-sdk/define";
import { 
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIMS_PROPERTY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    PROPERTY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
} from "src/constants";

export default defineField({
  universalIdentifier: CLAIMS_PROPERTY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'claimProperty',
  label: 'Property',
  type: FieldType.RELATION,
  description: 'The property damaged in this claim.',
  icon: 'IconHouse',
  objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: PROPERTY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PROPERTY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'propertyId',
  },
});