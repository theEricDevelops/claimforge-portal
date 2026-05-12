import { defineView } from 'twenty-sdk/define';
import {
  ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
  ESTIMATE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  ESTIMATE_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  ESTIMATE_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: ESTIMATE_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-estimate',
  objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: ESTIMATE_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: ESTIMATE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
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
