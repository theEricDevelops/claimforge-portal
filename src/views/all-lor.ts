import { defineView } from 'twenty-sdk/define';
import {
  LOR_OBJECT_UNIVERSAL_IDENTIFIER,
  LOR_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  LOR_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  LOR_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: LOR_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-lor',
  objectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: LOR_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: LOR_NAME_FIELD_UNIVERSAL_IDENTIFIER,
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
