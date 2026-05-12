import { defineView } from 'twenty-sdk/define';
import {
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_NAME_FIELD_UNIVERSAL_IDENTIFIER
} from 'src/constants';

export default defineView({
  universalIdentifier: CLAIM_CONTACT_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-claim-contact',
  objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: CLAIM_CONTACT_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: CLAIM_CONTACT_NAME_FIELD_UNIVERSAL_IDENTIFIER,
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
