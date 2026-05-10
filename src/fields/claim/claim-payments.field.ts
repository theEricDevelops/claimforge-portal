import { defineField, FieldType, RelationType } from "twenty-sdk/define";
import { 
    CLAIM_OBJECT_UNIVERSAL_IDENTIFIER, 
    PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    CLAIM_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    PAYMENTS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: CLAIM_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'payments',
    type: FieldType.RELATION,
    label: 'Payments',
    description: 'All payments for this claim',
    icon: 'IconCreditCard',
    objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: PAYMENTS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    },
});
