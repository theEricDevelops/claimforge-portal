import {
  defineView,
  generateDefaultFieldUniversalIdentifier,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '5ca2ddf1-15bd-4687-9f73-1767db02d650',
  name: 'claim-contact-record-page-fields',
  objectUniversalIdentifier: '45e3a15e-7792-49c0-b511-adeaa9ecf120',
  type: ViewType.FIELDS_WIDGET,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: '72441d35-182c-4f4f-8fb7-77f47b125c76',
    fieldMetadataUniversalIdentifier: 'b407f83f-fe30-47cc-be4d-9f877d119fc1',
    position: 0,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'afdefc7f-cbd9-41a8-a5d5-85bf83004dc2',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '45e3a15e-7792-49c0-b511-adeaa9ecf120',
      fieldName: 'createdAt',
    }),
    position: 1,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '680c239a-5987-4bb0-99aa-1eea435305dd',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '45e3a15e-7792-49c0-b511-adeaa9ecf120',
      fieldName: 'updatedAt',
    }),
    position: 2,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: '6ec50571-a294-4aa8-9999-eb091fee8130',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '45e3a15e-7792-49c0-b511-adeaa9ecf120',
      fieldName: 'createdBy',
    }),
    position: 3,
    isVisible: true,
    size: 200,
  },
  {
    universalIdentifier: 'd9a6614c-94fc-45b8-bf60-be9b48e3a1da',
    fieldMetadataUniversalIdentifier: generateDefaultFieldUniversalIdentifier({
      objectUniversalIdentifier: '45e3a15e-7792-49c0-b511-adeaa9ecf120',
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
