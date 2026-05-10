import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { 
    POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,  
    POLICY_PARTIES_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
    PERSON_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: POLICY_PARTIES_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'person',
    type: FieldType.RELATION,
    label: 'Person',
    description: 'The person who is insured on the policy',
    icon: 'IconUser',
    objectUniversalIdentifier: POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
    relationTargetFieldMetadataUniversalIdentifier: PERSON_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
        joinColumnName: 'personId',
    },
    isNullable: true,
});