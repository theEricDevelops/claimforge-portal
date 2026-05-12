import {
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  POLICY_ID_FIELD_UNIVERSAL_IDENTIFIER,
  POLICY_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: POLICY_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-policy',
  objectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: POLICY_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: POLICY_ID_FIELD_UNIVERSAL_IDENTIFIER,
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
