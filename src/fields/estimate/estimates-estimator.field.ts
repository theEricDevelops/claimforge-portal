import { 
    defineField, 
    FieldType, 
    RelationType, 
    OnDeleteAction, 
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS
} from "twenty-sdk/define";
import { 
    ESTIMATOR_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    ESTIMATES_ESTIMATOR_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER
} from "src/constants";

export default defineField({
    universalIdentifier: ESTIMATES_ESTIMATOR_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'estimator',
    type: FieldType.RELATION,
    label: 'Estimator',
    description: 'Adjuster/estimator who wrote this estimate',
    objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
    relationTargetFieldMetadataUniversalIdentifier: ESTIMATOR_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'estimatorId',
    }
})
