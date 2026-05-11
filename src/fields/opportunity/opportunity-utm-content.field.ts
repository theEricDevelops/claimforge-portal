import { defineField, FieldType, STANDARD_OBJECT } from "twenty-sdk/define";
import { 
    OPPORTUNITY_UTM_CONTENT_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: OPPORTUNITY_UTM_CONTENT_FIELD_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
    name: 'utmContent',
    type: FieldType.TEXT,
    label: 'UTM Content',
    description: 'UTM Content tracking parameter',
    icon: 'IconLink',
});
