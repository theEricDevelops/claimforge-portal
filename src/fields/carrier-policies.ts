import { 
  defineField, 
  FieldType, 
  RelationType, 
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';
import { 
  CARRIER_POLICIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
  POLICIES_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER, 
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER, 
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: CARRIER_POLICIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'policies',
  label: 'Policies',
  type: FieldType.RELATION,
  icon: 'IconFileText',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  relationTargetObjectMetadataUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: POLICIES_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});