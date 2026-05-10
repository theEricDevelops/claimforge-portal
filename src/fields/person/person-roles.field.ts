import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";
import { PERSON_ROLES_FIELD_UNIVERSAL_IDENTIFIER } from "src/constants";

export default defineField({
    universalIdentifier: PERSON_ROLES_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'personTypes',
    type: FieldType.MULTI_SELECT,
    label: 'Roles',
    description: 'Roles this person plays in the claims process',
    icon: 'IconUserCircle',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
    options: [
        { value: 'PUBLIC_ADJUSTER', label: 'Public Adjuster', position: 0, color: 'blue' },
        { value: 'CARRIER_ADJUSTER', label: 'Carrier Adjuster', position: 1, color: 'green' },
        { value: 'CARRIER_SUPERVISOR', label: 'Carrier Supervisor', position: 2, color: 'orange' },
        { value: 'ESTIMATOR', label: 'Estimator', position: 3, color: 'purple' },
        { value: 'MORTGAGE_CONTACT', label: 'Mortgage Contact', position: 4, color: 'yellow' },
        { value: 'CONTRACTOR', label: 'Contractor', position: 5, color: 'gray' },
        { value: 'APPRAISER_INSURED', label: 'Appraiser - Insured', position: 6, color: 'blue' },
        { value: 'APPRAISER_CARRIER', label: 'Appraiser - Carrier', position: 7, color: 'green' },
        { value: 'UMPIRE', label: 'Umpire', position: 8, color: 'orange' },
        { value: 'ATTORNEY', label: 'Attorney', position: 9, color: 'purple' },
        { value: 'OTHER', label: 'Other', position: 10, color: 'gray' },
    ],
});
