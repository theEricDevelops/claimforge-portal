import { defineView } from 'twenty-sdk/define';
import { ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER, ESTIMATE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: 'd9b383ea-8c4e-4d68-a592-67de1a45b685',
  name: 'all-estimate',
  objectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
  icon: 'IconList',
  position: 0,
  fields: [
  {
    universalIdentifier: 'a1fd272b-ed6b-4efc-85fe-981ec8f3eb08',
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
