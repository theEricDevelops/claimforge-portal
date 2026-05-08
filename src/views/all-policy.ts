import { 
  POLICY_ID_FIELD_UNIVERSAL_IDENTIFIER, 
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: POLICY_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-policy',
  objectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: '0adc66a5-aaad-4c69-834d-a5c6731aef5b',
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
