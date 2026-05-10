import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { 
    PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    PAYMENTS_PAYEE_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    PAYEE_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: PAYMENTS_PAYEE_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'payee',
    type: FieldType.RELATION,
    label: 'Payee',
    description: 'Who received the payment (nullable)',
    icon: 'IconUser',
    objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
    relationTargetFieldMetadataUniversalIdentifier: PAYEE_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'payeeId',
    },
});
