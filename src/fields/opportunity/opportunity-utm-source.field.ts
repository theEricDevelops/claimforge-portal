import { defineField, FieldType, STANDARD_OBJECT } from "twenty-sdk/define";
import { 
    OPPORTUNITY_UTM_SOURCE_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: OPPORTUNITY_UTM_SOURCE_FIELD_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
    name: 'utmSource',
    type: FieldType.TEXT,
    label: 'UTM Source',
    description: 'UTM Source tracking parameter',
    icon: 'IconLink',
});
