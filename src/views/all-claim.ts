import { defineView, ViewType, ViewSortDirection } from 'twenty-sdk/define';
import {
  CLAIM_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_NUMBER_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_DATE_OF_LOSS_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_DATE_OF_LOSS_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_STATUS_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  CLAIM_INDEX_DATE_OF_LOSS_SORT_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineView({
  universalIdentifier: CLAIM_INDEX_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'all-claim',
  objectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconAlertCircle',
  position: 0,
  fields: [
  {
    universalIdentifier: CLAIM_NAME_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
    fieldMetadataUniversalIdentifier: CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER,
    position: 0,
    isVisible: true,
    size: 200,
  },
    {
      universalIdentifier: CLAIM_NUMBER_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CLAIM_NUMBER_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: CLAIM_DATE_OF_LOSS_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CLAIM_DATE_OF_LOSS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: CLAIM_STATUS_VIEW_FIELD_UNIVERSAL_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CLAIM_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 120,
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
  sorts: [
    {
      universalIdentifier: CLAIM_INDEX_DATE_OF_LOSS_SORT_UNIVERSAL_IDENTIFIER,
      fieldMetadataUniversalIdentifier: CLAIM_DATE_OF_LOSS_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.DESC,
    },
  ],
});
