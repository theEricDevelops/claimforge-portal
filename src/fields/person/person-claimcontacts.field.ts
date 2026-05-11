import { defineField, RelationType, FieldType, STANDARD_OBJECT } from 'twenty-sdk/define';
import {
    CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
    PERSON_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    CLAIM_CONTACT_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineField({
    universalIdentifier: PERSON_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'claimContacts',
    label: 'Claim Contacts',
    type: FieldType.RELATION,
    icon: 'IconUsers',
    objectUniversalIdentifier: STANDARD_OBJECT.person.universalIdentifier,
    relationTargetObjectMetadataUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: CLAIM_CONTACT_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
    },
});