import {
  COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
  COVERAGE_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  COVERAGE_ID_FIELD_UNIVERSAL_IDENTIFIER,
  COVERAGE_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: COVERAGE_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'coverage',
  objectUniversalIdentifier: COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
    {
      universalIdentifier: COVERAGE_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
      fieldMetadataUniversalIdentifier: COVERAGE_ID_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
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
