import { defineField, FieldType, RelationType } from "twenty-sdk/define";
import { 
    ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
    ESTIMATOR_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    ESTIMATES_ESTIMATOR_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from "src/constants";
import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";

export default defineField({
    universalIdentifier: ESTIMATOR_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'estimates',
    type: FieldType.RELATION,
    label: 'Estimates',
    description: 'All estimates written by this estimator',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
    relationTargetObjectMetadataUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: ESTIMATES_ESTIMATOR_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    }
})
