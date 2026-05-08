import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { PERSON_CONTACT_TYPE_FIELD_UNIVERSAL_IDENTIFIER } from "src/constants/universal-identifiers";

export default defineField({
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
