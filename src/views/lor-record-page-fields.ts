import {
  defineView,
  ViewType,
  generateDefaultFieldUniversalIdentifier,
} from 'twenty-sdk/define';
import { LOR_NAME_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants';

export default defineView({
  universalIdentifier: 'f89c35b2-3575-4573-8db9-f016ed1b9b7a',
  name: 'lor-record-page-fields',
  objectUniversalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: '7abfbe46-2773-4e7a-a2fa-44ee07be7740',
    fieldMetadataUniversalIdentifier: LOR_NAME_FIELD_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'dd6d85a8-91e9-4ce8-af86-8510111d44c1',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'd58d1b2f-70c3-4097-a85b-b93684fdf6f9',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '3f68314d-a26a-4e80-b82b-f5170e3c5617',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'd1c05cc0-c5a8-4bff-9aa6-b6712cea3961',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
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
