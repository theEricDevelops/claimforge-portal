import { defineView } from 'twenty-sdk/define';
import {
  POL_OBJECT_UNIVERSAL_IDENTIFIER,
  POL_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  POL_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  POL_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: POL_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-pol',
  objectUniversalIdentifier: POL_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: POL_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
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
