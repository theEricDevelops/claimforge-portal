import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import {  
    POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER, 
    PERSON_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    POLICY_PARTIES_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: PERSON_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'policyInsureds',
    type: FieldType.RELATION,
    label: 'Policy Insureds',
    description: 'All policy insured records for this person',
    icon: 'IconUsers',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
    relationTargetObjectMetadataUniversalIdentifier: POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: POLICY_PARTIES_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    }
});