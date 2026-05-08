import { defineField, FieldType, RelationType } from "twenty-sdk/define";
import {
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    COVERAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from "src/constants/universal-identifiers";

export default defineField({
    universalIdentifier: CLAIM_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: "coverages",
    label: "Coverages",
    description: "All coverages included in this claim",
    type: FieldType.RELATION,
    objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: COVERAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    }
});