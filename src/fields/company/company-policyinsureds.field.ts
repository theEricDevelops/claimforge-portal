import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import {  
    POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER, 
    COMPANY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    POLICY_PARTIES_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: COMPANY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'policyInsureds',
    type: FieldType.RELATION,
    label: 'Policy Insureds',
    description: 'All policy insured records for this company',
    icon: 'IconUsers',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
    relationTargetObjectMetadataUniversalIdentifier: POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: POLICY_PARTIES_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    }
});