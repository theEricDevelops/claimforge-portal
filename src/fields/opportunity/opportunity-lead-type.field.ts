import { defineField, FieldType, STANDARD_OBJECT } from "twenty-sdk/define";
import { 
    OPPORTUNITY_LEAD_TYPE_FIELD_UNIVERSAL_IDENTIFIER 
} from "src/constants";

export default defineField({
    universalIdentifier: OPPORTUNITY_LEAD_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
    name: 'leadType',
    type: FieldType.SELECT,
    label: 'Lead Type',
    description: 'Type of lead',
    icon: 'IconCategory',
    defaultValue: `'PUBLIC_ADJUSTING'`,
    options: [
        { value: "PUBLIC_ADJUSTING", label: 'Public Adjusting', position: 0, color: 'blue' },
        { value: "ESTIMATE", label: 'Estimate', position: 1, color: 'green' },
        { value: "APPRAISAL", label: 'Appraisal', position: 2, color: 'orange' },
        { value: "UMPIRE", label: 'Umpire', position: 3, color: 'purple' },
        { value: "OTHER", label: 'Other', position: 4, color: 'gray' },
    ],
});
