import { POLICY_PROPERTY_ADDRESS_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import {
  defineView,
  generateDefaultFieldUniversalIdentifier,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'd8ae5c10-17f9-409f-983d-c2487feb0850',
  name: 'policy-record-page-fields',
  objectUniversalIdentifier: 'fee66fdc-7c77-4318-a0ba-be08109677c3',
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: '0c8a1b9e-5c3d-4c9b-9f8c-1a2b3c4d5e6f',
    fieldMetadataUniversalIdentifier: POLICY_PROPERTY_ADDRESS_FIELD_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '5c9848f6-0ca6-4e62-8b63-50013b413806',
    fieldMetadataUniversalIdentifier: 'b110195c-2d80-4d5c-a29c-415e1a489dc6',
    position: 1,
    isVisible: false,
    size: 200,
  },
  {
    universalIdentifier: 'a594d3b6-cfe1-4f05-bf3d-7f99a2c8e4aa',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fee66fdc-7c77-4318-a0ba-be08109677c3',
      fieldName: 'createdAt',
    }),
    position: 2,
    isVisible: false,
    size: 200,
  },
  {
    universalIdentifier: '5327ed94-e6aa-49a4-8aca-d5c47ab1cfed',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fee66fdc-7c77-4318-a0ba-be08109677c3',
      fieldName: 'updatedAt',
    }),
    position: 3,
    isVisible: false,
    size: 200,
  },
  {
    universalIdentifier: '77f9337c-febc-4fb6-9cd2-c02ad9bcdf4f',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fee66fdc-7c77-4318-a0ba-be08109677c3',
      fieldName: 'createdBy',
    }),
    position: 4,
    isVisible: false,
    size: 200,
  },
  {
    universalIdentifier: 'e8c4c1be-4f45-45e3-8026-99d0377dde2a',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fee66fdc-7c77-4318-a0ba-be08109677c3',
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
