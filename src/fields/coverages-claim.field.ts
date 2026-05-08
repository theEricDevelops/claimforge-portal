import { defineField, FieldType, RelationType, OnDeleteAction} from 'twenty-sdk/define';
import {
    COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    COVERAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    CLAIM_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
    universalIdentifier: COVERAGES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'claim',
    type: FieldType.RELATION,
    label: 'Claim',
    description: 'The claim associated with this coverage',
    objectUniversalIdentifier: COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: CLAIM_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'claimId',
    }
})