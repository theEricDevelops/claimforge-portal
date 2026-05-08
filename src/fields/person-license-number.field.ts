import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { PERSON_LICENSE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER } from "src/constants/universal-identifiers";

export default defineField({
  universalIdentifier: PERSON_LICENSE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'licenseNumber',
  type: FieldType.TEXT,
  label: 'License Number',
  icon: 'IconId',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
});
