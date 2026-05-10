import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { 
    PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    PAYMENTS_PAYER_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    PAYER_COMPANY_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER
} from "src/constants";

export default defineField({
    universalIdentifier: PAYER_COMPANY_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'paymentsAsPayer',
    type: FieldType.RELATION,
    label: 'Payments (Payer)',
    description: 'Payments made by this company',
    icon: 'IconCreditCard',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
    relationTargetObjectMetadataUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: PAYMENTS_PAYER_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    },
});
