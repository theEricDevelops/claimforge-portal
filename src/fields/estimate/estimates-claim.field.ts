import { defineField, FieldType, RelationType, OnDeleteAction } from "twenty-sdk/define";
import { 
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER, ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    ESTIMATES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: ESTIMATES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'claim',
    type: FieldType.RELATION,
    label: 'Claim',
    description: 'The claim associated with this estimate (nullable for standalone estimates)',
    objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: CLAIM_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'claimId',
    }
})
