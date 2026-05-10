import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { 
    PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    PAYMENTS_PAYER_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    PAYER_COMPANY_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER
} from "src/constants";

export default defineField({
    universalIdentifier: PAYMENTS_PAYER_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'payerCompany',
    type: FieldType.RELATION,
    label: 'Payer Company',
    description: 'Company that made the payment (typically the carrier)',
    icon: 'IconBuilding',
    objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
    relationTargetFieldMetadataUniversalIdentifier: PAYER_COMPANY_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'payerCompanyId',
    },
});
