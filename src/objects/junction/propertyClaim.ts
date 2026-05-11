import { defineObject, FieldType } from "twenty-sdk/define";
import { 
    PROPERTY_CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    PROPERTY_CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER,
} from "src/constants";

export default defineObject({
    universalIdentifier: PROPERTY_CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    nameSingular: 'propertyClaim',
    namePlural: 'propertyClaims',
    labelSingular: 'Property Claim',
    labelPlural: 'Property Claims',
    icon: 'IconBox',
    labelIdentifierFieldMetadataUniversalIdentifier: PROPERTY_CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER,
    fields: [
        {
            universalIdentifier: PROPERTY_CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER,
            type: FieldType.TEXT,
            name: 'propertyClaimID',
            label: 'Property Claim ID',
            description: 'Internal identifier of the property claim.',
            icon: 'IconAbc',
        },
    ],
});
