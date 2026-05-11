import { defineField, FieldType, RelationType } from "twenty-sdk/define";
import { 
    POLICY_OBJECT_UNIVERSAL_IDENTIFIER, 
    POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER, 
    POLICY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    POLICY_PARTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: POLICY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'policyInsureds',
    type: FieldType.RELATION,
    label: 'Policy Insureds',
    description: 'All insured parties on this policy',
    icon: 'IconUsers',
    objectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: POLICY_PARTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    }
});