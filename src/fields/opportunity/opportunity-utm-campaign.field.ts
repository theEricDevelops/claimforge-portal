import { defineField, FieldType, STANDARD_OBJECT } from "twenty-sdk/define";
import { 
    OPPORTUNITY_UTM_CAMPAIGN_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: OPPORTUNITY_UTM_CAMPAIGN_FIELD_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
    name: 'utmCampaign',
    type: FieldType.TEXT,
    label: 'UTM Campaign',
    description: 'UTM Campaign tracking parameter',
    icon: 'IconLink',
});
