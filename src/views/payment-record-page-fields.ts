import {
  defineView,
  ViewType,
  generateDefaultFieldUniversalIdentifier,
} from 'twenty-sdk/define';
import {
  PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
  PAYMENT_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  PAYMENT_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  PAYMENT_NUMBER_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  PAYMENT_CREATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  PAYMENT_UPDATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  PAYMENT_CREATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  PAYMENT_UPDATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: PAYMENT_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'payment-record-page-fields',
  objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: PAYMENT_NUMBER_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: PAYMENT_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: PAYMENT_CREATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: PAYMENT_UPDATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: PAYMENT_CREATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: PAYMENT_UPDATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'updatedBy',
    }),
    position: 4,
    isVisible: true,
    size: 200,
  },
  ],
  // filters: [
  //   {
  //     universalIdentifier: '...',
  //     fieldMetadataUniversalIdentifier: '...',
  //     operand: 'Contains',
  //     value: '',
  //   },
  // ],
  // sorts: [
  //   {
  //     universalIdentifier: '...',
  //     fieldMetadataUniversalIdentifier: '...',
  //     direction: 'DESC',
  //   },
  // ],
});
