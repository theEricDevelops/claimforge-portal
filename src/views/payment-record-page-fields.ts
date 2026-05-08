import {
  defineView,
  generateDefaultFieldUniversalIdentifier,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '6c065981-825f-414b-9a04-a0c6818cc238',
  name: 'payment-record-page-fields',
  objectUniversalIdentifier: 'd7f3da43-3cae-43e0-aeab-c55a1dfd56f1',
  type: 'FIELDS_WIDGET',
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: 'c0df48dc-c40a-47ed-bee2-18ad3d3119c2',
    fieldMetadataUniversalIdentifier: '5eb6bb5f-97f7-42a0-884d-d1eeba43f0e9',
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '88176556-a423-4707-a04d-a9148684027b',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'd7f3da43-3cae-43e0-aeab-c55a1dfd56f1',
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '71308553-7f2a-49c3-a267-4e7b5c990e0d',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'd7f3da43-3cae-43e0-aeab-c55a1dfd56f1',
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'c499bcb0-a2e9-4c85-80f3-747bc89ad79d',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'd7f3da43-3cae-43e0-aeab-c55a1dfd56f1',
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '1b62876d-3f80-4173-8e8a-43cc7b7ce6ab',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'd7f3da43-3cae-43e0-aeab-c55a1dfd56f1',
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
