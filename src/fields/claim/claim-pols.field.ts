import { defineField, FieldType, RelationType } from "twenty-sdk/define";
import { 
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER, 
    POL_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_POLS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    POLS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
} from "src/constants";

export default defineField({
    universalIdentifier: CLAIM_POLS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'pols',
    type: FieldType.RELATION,
    label: 'POLs',
    description: 'All POLs for this claim',
    icon: 'IconFileText',
    objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: POL_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: POLS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    },
});
