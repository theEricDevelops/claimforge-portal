import {
  defineView,
  ViewType,
  generateDefaultFieldUniversalIdentifier,
} from 'twenty-sdk/define';
import {
  LOR_OBJECT_UNIVERSAL_IDENTIFIER,
  LOR_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  LOR_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  LOR_NAME_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  LOR_CREATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  LOR_UPDATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  LOR_CREATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  LOR_UPDATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: LOR_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'lor-record-page-fields',
  objectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: LOR_NAME_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: LOR_NAME_FIELD_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: LOR_CREATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: LOR_UPDATED_AT_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: LOR_CREATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: LOR_UPDATED_BY_RECORD_PAGE_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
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
