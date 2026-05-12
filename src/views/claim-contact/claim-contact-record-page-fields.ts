import {
  defineView,
  generateDefaultFieldUniversalIdentifier,
  ViewType,
} from 'twenty-sdk/define';
import {
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_FIELD_VIEW_NAME_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_FIELD_VIEW_NAME_FIELD_METADATA_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_FIELD_VIEW_CREATED_AT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_FIELD_VIEW_UPDATED_AT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_FIELD_VIEW_CREATED_BY_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_FIELD_VIEW_UPDATED_BY_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: CLAIM_CONTACT_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'claim-contact-record-page-fields',
  objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: CLAIM_CONTACT_FIELD_VIEW_NAME_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: CLAIM_CONTACT_FIELD_VIEW_NAME_FIELD_METADATA_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: CLAIM_CONTACT_FIELD_VIEW_CREATED_AT_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: CLAIM_CONTACT_FIELD_VIEW_UPDATED_AT_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: CLAIM_CONTACT_FIELD_VIEW_CREATED_BY_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: CLAIM_CONTACT_FIELD_VIEW_UPDATED_BY_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'updatedBy',
    }),
    position: 4,
    isVisible: true,
    size: 200,
  },
  ],
});
