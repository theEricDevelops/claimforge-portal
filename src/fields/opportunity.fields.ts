import { defineField, FieldType } from 'twenty-sdk/define';
import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

export const OPPORTUNITY_LEAD_TYPE_FIELD = '4562e752-ca88-4459-8d59-e6fa22fdadf3';
export const OPPORTUNITY_UTM_SOURCE_FIELD = '4f1ed662-91ab-472a-93f5-df8bded90ec0';
export const OPPORTUNITY_UTM_MEDIUM_FIELD = '4bb7c6b3-6e61-49f1-93e7-52b39c0906b8';
export const OPPORTUNITY_UTM_CAMPAIGN_FIELD = '683a7fef-b63b-4b5b-baf7-f39b4b8d29e7';
export const OPPORTUNITY_UTM_TERM_FIELD = '993c3288-d07e-4dfe-bedb-e5b7f8e64a04';
export const OPPORTUNITY_UTM_CONTENT_FIELD = 'f80a2271-0a52-4616-8f81-58127bf40ed9';

const opportunitiesLeadTypeField = defineField({
  universalIdentifier: OPPORTUNITY_LEAD_TYPE_FIELD,
  name: 'leadType',
  type: FieldType.SELECT,
  label: 'Lead Type',
  icon: 'IconActivity',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  options: [
    { value: 'PUBLIC_ADJUSTING', label: 'Public Adjusting', position: 0, color: 'blue' },
    { value: 'ESTIMATE', label: 'Estimate', position: 1, color: 'green' },
    { value: 'APPRAISAL', label: 'Appraisal', position: 2, color: 'orange' },
    { value: 'UMPIRE', label: 'Umpire', position: 3, color: 'purple' },
    { value: 'OTHER', label: 'Other', position: 4, color: 'gray' },
  ],
});

const opportunitiesUtmSourceField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_SOURCE_FIELD,
  name: 'utmSource',
  type: FieldType.TEXT,
  label: 'UTM Source',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

const opportunitiesUtmMediumField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_MEDIUM_FIELD,
  name: 'utmMedium',
  type: FieldType.TEXT,
  label: 'UTM Medium',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

const opportunitiesUtmCampaignField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_CAMPAIGN_FIELD,
  name: 'utmCampaign',
  type: FieldType.TEXT,
  label: 'UTM Campaign',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

const opportunitiesUtmTermField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_TERM_FIELD,
  name: 'utmTerm',
  type: FieldType.TEXT,
  label: 'UTM Term',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

const opportunitiesUtmContentField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_CONTENT_FIELD,
  name: 'utmContent',
  type: FieldType.TEXT,
  label: 'UTM Content',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

export default [
  opportunitiesLeadTypeField,
  opportunitiesUtmSourceField,
  opportunitiesUtmMediumField,
  opportunitiesUtmCampaignField,
  opportunitiesUtmTermField,
  opportunitiesUtmContentField,
];