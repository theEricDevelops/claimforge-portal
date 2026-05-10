import { defineView } from 'twenty-sdk/define';
import { LOR_NAME_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants';

export default defineView({
  universalIdentifier: '55cb56c9-76ff-4ed1-9a96-2137ccc7bdca',
  name: 'all-lor',
  objectUniversalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: '891ae99a-6543-427f-a8c2-f09f99d53489',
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
