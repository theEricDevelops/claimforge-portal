import { defineField, FieldType, RelationType } from 'twenty-sdk/define';
import { 
  COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  COVERAGES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  POLICY_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: POLICY_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'coverages',
  label: 'Coverages',
  type: FieldType.RELATION,
  objectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetObjectMetadataUniversalIdentifier: COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: COVERAGES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
