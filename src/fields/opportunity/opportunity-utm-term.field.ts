import { defineField, FieldType, STANDARD_OBJECT } from "twenty-sdk/define";
import { 
    OPPORTUNITY_UTM_TERM_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: OPPORTUNITY_UTM_TERM_FIELD_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
    name: 'utmTerm',
    type: FieldType.TEXT,
    label: 'UTM Term',
    description: 'UTM Term tracking parameter',
    icon: 'IconLink',
});
