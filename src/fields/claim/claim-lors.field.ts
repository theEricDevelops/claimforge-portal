import { defineField, FieldType, RelationType } from "twenty-sdk/define";
import { 
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER, 
    LOR_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_LORS_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    LORS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: CLAIM_LORS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'lors',
    type: FieldType.RELATION,
    label: 'LORs',
    description: 'All LORs for this claim',
    icon: 'IconFileText',
    objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: LORS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    },
});
