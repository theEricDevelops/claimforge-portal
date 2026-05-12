import { defineView } from 'twenty-sdk/define';
import {
  PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
  PAYMENT_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  PAYMENT_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  export const PAYMENT_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: PAYMENT_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-payment',
  objectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: PAYMENT_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFER,
    fieldMetadataUniversalIdentifier: PAYMENT_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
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
