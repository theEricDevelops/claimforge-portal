import { 
    defineField, 
    FieldType, 
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, 
    RelationType, 
} from 'twenty-sdk/define';
import { 
    CARRIER_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    CLAIMS_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
    universalIdentifier: CARRIER_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'claims',
    type: FieldType.RELATION,
    label: 'Claims',
    icon: 'IconFileText',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
    relationTargetObjectMetadataUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: CLAIMS_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    },
});