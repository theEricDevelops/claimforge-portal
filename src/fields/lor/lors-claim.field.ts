import { defineField, FieldType, RelationType, OnDeleteAction } from "twenty-sdk/define";
import { 
    LOR_OBJECT_UNIVERSAL_IDENTIFIER,
    LORS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_LORS_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: LORS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'claim',
    type: FieldType.RELATION,
    label: 'Claim',
    description: 'The claim associated with this LOR (one LOR → one claim)',
    icon: 'IconFileText',
    objectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: CLAIM_LORS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'claimId',
    },
});
