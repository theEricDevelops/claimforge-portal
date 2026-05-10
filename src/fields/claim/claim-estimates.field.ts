import { defineField, FieldType, RelationType } from "twenty-sdk/define";
import { 
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER, 
    ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER, 
    CLAIM_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    ESTIMATES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from "src/constants";

export default defineField({
    universalIdentifier: CLAIM_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'estimates',
    type: FieldType.RELATION,
    label: 'Estimates',
    description: 'All estimates for this claim',
    objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: ESTIMATES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    }
})
