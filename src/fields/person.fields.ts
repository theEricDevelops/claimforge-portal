import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { POLICY_OBJECT_UNIVERSAL_IDENTIFIER, AGENT_POLICIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, POLICIES_AGENT_RELATION_FIELD_UNIVERSAL_IDENTIFIER } from "src/constants/universal-identifiers";

export const PERSON_CONTACT_TYPE_FIELD_UNIVERSAL_IDENTIFIER = '7e5860ca-c408-48b8-b4e1-ac26d4d452fe';
export const PERSON_LICENSE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER = '96d61c64-a48c-4586-86c1-172c348cff4b';

const personContactTypeField = defineField({
  universalIdentifier: PERSON_CONTACT_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'contactType',
  type: FieldType.SELECT,
  label: 'Contact Type',
  icon: 'IconUser',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  options: [
    { value: 'INDIVIDUAL', label: 'Individual', position: 0, color: 'blue' },
    { value: 'BUSINESS_CONTACT', label: 'Business Contact', position: 1, color: 'green' },
  ],
});

const personLicenseNumberField = defineField({
  universalIdentifier: PERSON_LICENSE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'licenseNumber',
  type: FieldType.TEXT,
  label: 'License Number',
  icon: 'IconId',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
});

const agentPoliciesRelationField = defineField({
  universalIdentifier: AGENT_POLICIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'policiesAsAgent',
  type: FieldType.RELATION,
  label: 'Policies (Agent)',
  icon: 'IconShieldCheck',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetObjectMetadataUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: POLICIES_AGENT_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});

export default [personContactTypeField, personLicenseNumberField, agentPoliciesRelationField];