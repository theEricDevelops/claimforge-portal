import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT } from 'twenty-sdk/define';
import {
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  PERSON_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
  universalIdentifier: CLAIM_CONTACT_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'person',
  label: 'Person',
  type: FieldType.RELATION,
  icon: 'IconUser',
  objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: PERSON_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'personId',
  },
});
