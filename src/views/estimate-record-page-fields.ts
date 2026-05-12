import {
  defineView,
  ViewType,
  generateDefaultFieldUniversalIdentifier,
} from 'twenty-sdk/define';
import {
  ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
  ESTIMATE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  ESTIMATE_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  ESTIMATE_NUMBER_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  ESTIMATE_CREATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  ESTIMATE_UPDATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  ESTIMATE_CREATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  ESTIMATE_UPDATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: ESTIMATE_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'estimate-record-page-fields',
  objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: ESTIMATE_NUMBER_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: ESTIMATE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: ESTIMATE_CREATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: ESTIMATE_UPDATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: ESTIMATE_CREATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: ESTIMATE_UPDATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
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
