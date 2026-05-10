import { defineView } from 'twenty-sdk/define';
import { POL_NAME_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants';

export default defineView({
  universalIdentifier: 'ba71e44f-6892-4601-8593-20617b2265a2',
  name: 'all-pol',
  objectUniversalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: 'eebfdedb-f776-4e5d-afb9-b9b7dd52f1c7',
    fieldMetadataUniversalIdentifier: POL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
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
