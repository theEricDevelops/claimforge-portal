import {
  defineView,
  generateDefaultFieldUniversalIdentifier,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '64705572-190e-4385-9a28-8f500717c8d1',
  name: 'estimate-record-page-fields',
  objectUniversalIdentifier: 'e84b8087-ff64-4234-a963-663a68e6f356',
  type: 'FIELDS_WIDGET',
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: 'd9367e19-8381-4a55-b0fa-67f79b3217be',
    fieldMetadataUniversalIdentifier: '32ffb73e-9945-442a-956b-9896948f9f9f',
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'd5490a38-0a5b-461a-b12c-fc332f6c933d',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'e84b8087-ff64-4234-a963-663a68e6f356',
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'd7c88f19-46e3-44c6-9819-8c73fff6043c',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'e84b8087-ff64-4234-a963-663a68e6f356',
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'ea036e11-a3ca-4fa8-8c39-b81d7edd0f0c',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'e84b8087-ff64-4234-a963-663a68e6f356',
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'c1ba9d65-3e83-4527-8f15-ab3ff2dcf634',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: 'e84b8087-ff64-4234-a963-663a68e6f356',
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
