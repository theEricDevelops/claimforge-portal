import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '00a0deaa-d7a6-45ee-916c-f0428188c5c8',
  name: 'all-payment',
  objectUniversalIdentifier: 'd7f3da43-3cae-43e0-aeab-c55a1dfd56f1',
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: 'f78a566c-19f0-424e-92d3-15e6a0f1f2fe',
    fieldMetadataUniversalIdentifier: '5eb6bb5f-97f7-42a0-884d-d1eeba43f0e9',
    position: 0,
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
