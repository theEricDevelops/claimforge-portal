import { defineField, FieldType } from 'twenty-sdk/define';
import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import { 
  OPPORTUNITY_LEAD_TYPE_FIELD, 
  OPPORTUNITY_UTM_SOURCE_FIELD, 
  OPPORTUNITY_UTM_MEDIUM_FIELD, 
  OPPORTUNITY_UTM_CAMPAIGN_FIELD, 
  OPPORTUNITY_UTM_TERM_FIELD, 
  OPPORTUNITY_UTM_CONTENT_FIELD 
} from 'src/constants/universal-identifiers';

export const opportunitiesLeadTypeField = defineField({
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

export const opportunitiesUtmSourceField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_SOURCE_FIELD,
  name: 'utmSource',
  type: FieldType.TEXT,
  label: 'UTM Source',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

export const opportunitiesUtmMediumField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_MEDIUM_FIELD,
  name: 'utmMedium',
  type: FieldType.TEXT,
  label: 'UTM Medium',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

export const opportunitiesUtmCampaignField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_CAMPAIGN_FIELD,
  name: 'utmCampaign',
  type: FieldType.TEXT,
  label: 'UTM Campaign',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

export const opportunitiesUtmTermField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_TERM_FIELD,
  name: 'utmTerm',
  type: FieldType.TEXT,
  label: 'UTM Term',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

export const opportunitiesUtmContentField = defineField({
  universalIdentifier: OPPORTUNITY_UTM_CONTENT_FIELD,
  name: 'utmContent',
  type: FieldType.TEXT,
  label: 'UTM Content',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
});

export default opportunitiesLeadTypeField;