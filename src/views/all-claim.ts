import { defineView } from 'twenty-sdk/define';
import {
  CLAIM_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_NAME_VIEW_FIELD,
  CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: CLAIM_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-claim',
  objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: CLAIM_NAME_VIEW_FIELD,
    fieldMetadataUniversalIdentifier: CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER,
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
