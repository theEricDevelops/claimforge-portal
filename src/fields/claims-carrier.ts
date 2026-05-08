import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import {
    CLAIMS_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    CARRIER_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
    universalIdentifier: CLAIMS_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'carrier',
    type: FieldType.RELATION,
    label: 'Carrier',
    icon: 'IconBuilding',
    objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
    relationTargetFieldMetadataUniversalIdentifier: CARRIER_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'carrierId',
    
    },
});