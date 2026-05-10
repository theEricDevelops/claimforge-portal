import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { 
    POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER, 
    POLICY_PARTIES_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    COMPANY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: POLICY_PARTIES_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'company',
    type: FieldType.RELATION,
    label: 'Company',
    description: 'The company that is insured on the policy',
    icon: 'IconBuilding',
    objectUniversalIdentifier: POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
    relationTargetFieldMetadataUniversalIdentifier: COMPANY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'companyId',
    },
    isNullable: true,
});