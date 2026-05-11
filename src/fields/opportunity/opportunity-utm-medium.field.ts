import { defineField, FieldType, STANDARD_OBJECT } from "twenty-sdk/define";
import { 
    OPPORTUNITY_UTM_MEDIUM_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: OPPORTUNITY_UTM_MEDIUM_FIELD_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
    name: 'utmMedium',
    type: FieldType.TEXT,
    label: 'UTM Medium',
    description: 'UTM Medium tracking parameter',
    icon: 'IconLink',
});
