import {
  defineView,
  generateDefaultFieldUniversalIdentifier,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '66c1e43b-27e2-4f84-bf00-a9096fe6e1de',
  name: 'claim-record-page-fields',
  objectUniversalIdentifier: 'fd4aacf6-b812-42b3-8ec3-4f0813e626e1',
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: 'ea4a6ac8-bcf2-4ebd-86aa-5426c1f9b40e',
    fieldMetadataUniversalIdentifier: '4655422c-d167-43f2-83c3-2e082c5fccc2',
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '773b6232-b050-4474-9efb-7feec3d079e8',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fd4aacf6-b812-42b3-8ec3-4f0813e626e1',
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '693f2a75-d075-4130-b0f6-d2b6b6683e77',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fd4aacf6-b812-42b3-8ec3-4f0813e626e1',
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'f39534dc-38ab-4b5e-861c-c15e1f1e92a9',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fd4aacf6-b812-42b3-8ec3-4f0813e626e1',
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '401f4d37-e790-462c-a2e3-47c60c466281',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'fd4aacf6-b812-42b3-8ec3-4f0813e626e1',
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
