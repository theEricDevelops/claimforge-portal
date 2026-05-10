import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { 
    PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    PAYEE_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    PAYMENTS_PAYEE_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from "src/constants";

export default defineField({
    universalIdentifier: PAYEE_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'paymentsAsPayee',
    type: FieldType.RELATION,
    label: 'Payments (Payee)',
    description: 'Payments received by this person',
    icon: 'IconCreditCard',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
    relationTargetObjectMetadataUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: PAYMENTS_PAYEE_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    },
});
