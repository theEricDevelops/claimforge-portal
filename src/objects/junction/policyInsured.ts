import { defineObject, FieldType } from 'twenty-sdk/define';
import { 
  POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_PARTY_PARTY_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineObject({
  universalIdentifier: POLICY_PARTY_OBJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'policyInsured',
  namePlural: 'policyInsureds',
  labelSingular: 'Policy Insured',
  labelPlural: 'Policy Insureds',
  icon: 'IconUser',
  labelIdentifierFieldMetadataUniversalIdentifier: POLICY_PARTY_PARTY_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: POLICY_PARTY_PARTY_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
      name: 'insuredType',
      label: 'Insured Type',
      type: FieldType.SELECT,
      description: 'The type of insured on the policy',
      icon: 'IconCategory',
      defaultValue: `'NAMED_INSURED'`,
      options: [
        { value: "NAMED_INSURED", label: 'Named Insured', position: 0, color: 'blue' },
        { value: "ADDITIONAL_INSURED", label: 'Additional Insured', position: 1, color: 'green' },
        { value: "MORTGAGEE", label: 'Mortgagee', position: 2, color: 'orange' },
        { value: "LOSS_PAYEE", label: 'Loss Payee', position: 3, color: 'purple' },
      ],
    },
  ],
});