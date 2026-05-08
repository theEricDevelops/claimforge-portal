import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { POLICY_OBJECT_UNIVERSAL_IDENTIFIER, AGENT_POLICIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, POLICIES_AGENT_RELATION_FIELD_UNIVERSAL_IDENTIFIER } from "src/constants/universal-identifiers";

export default defineField({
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
