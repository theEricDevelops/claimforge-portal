import { 
  COVERAGE_ID_FIELD_UNIVERSAL_IDENTIFIER,
  COVERAGE_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER 
} from 'src/constants/universal-identifiers';
import { defineView } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: COVERAGE_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'coverage',
  objectUniversalIdentifier: COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
    {
      universalIdentifier: 'ba9532a4-2ea7-4d68-97ef-5261fc69a28f',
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
