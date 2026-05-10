import {
  defineView,
  ViewType,
  generateDefaultFieldUniversalIdentifier,
} from 'twenty-sdk/define';
import { POL_NAME_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants';

export default defineView({
  universalIdentifier: '1143d2e6-3248-4d9e-8cc5-c40c2eb4abe6',
  name: 'pol-record-page-fields',
  objectUniversalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: 'b3edec71-bacd-46da-a665-c3020b1566ff',
    fieldMetadataUniversalIdentifier: POL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'edaa3e52-17b3-43ac-b672-41392ab2d775',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'da909a5d-6d83-47f7-a369-5df825697bc6',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '4303ffb8-a955-420c-9264-b8eeae4f51c6',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '4fdd8eb3-b472-4134-9f0e-f00f19d72b36',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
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
