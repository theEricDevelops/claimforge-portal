import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import { COMPANY_TYPE_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: COMPANY_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'companyType',
  type: FieldType.SELECT,
  label: 'Company Type',
  icon: 'IconBuilding',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  options: [
    { value: 'INSURANCE_CARRIER', label: 'Insurance Carrier', position: 0, color: 'blue' },
    { value: 'TPA', label: 'TPA', position: 1, color: 'green' },
    { value: 'CONTRACTOR', label: 'Contractor', position: 2, color: 'orange' },
    { value: 'LAW_FIRM', label: 'Law Firm', position: 3, color: 'purple' },
    { value: 'PROPERTY_OWNER', label: 'Property Owner', position: 4, color: 'yellow' },
    { value: 'MORTGAGE_COMPANY', label: 'Mortgage Company', position: 5, color: 'gray' },
    { value: 'OTHER', label: 'Other', position: 6, color: 'gray' },
  ],
});