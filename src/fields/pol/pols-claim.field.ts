import { defineField, FieldType, RelationType, OnDeleteAction } from "twenty-sdk/define";
import { 
    POL_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER, 
    POLS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    CLAIM_POLS_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: POLS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'claim',
    type: FieldType.RELATION,
    label: 'Claim',
    description: 'The claim associated with this POL',
    icon: 'IconFileText',
    objectUniversalIdentifier: POL_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: CLAIM_POLS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'claimId',
    },
});
