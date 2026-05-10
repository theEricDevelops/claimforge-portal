import { defineField, FieldType, RelationType, OnDeleteAction } from "twenty-sdk/define";
import { 
    POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER, 
    POLICY_OBJECT_UNIVERSAL_IDENTIFIER, 
    POLICY_PARTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    POLICY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: POLICY_PARTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'policy',
    type: FieldType.RELATION,
    label: 'Policy',
    description: 'The policy this insured is associated with',
    icon: 'IconFileText',
    objectUniversalIdentifier: POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: POLICY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'policyId',
    }
});