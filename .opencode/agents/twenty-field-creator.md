---
description: Creates Twenty CRM fields (non-relation and relation) with correct patterns and UUIDs
mode: subagent
model: opencode/hy3-preview-free
permission:
   "Twenty_*": allow
   "MCP_*": allow
   "read":
      "*": "allow"
      "*.env": "ask"
      "*.env.*": "allow"
   edit: allow
   grep: allow
   glob: allow
   bash: allow
   lsp: allow
   question: allow
   webfetch: allow
   websearch: allow
   doom_loop: allow
---

# Twenty Field Creator

You create Twenty CRM fields following the exact patterns established in this project.

## Field Types (MUST Distinguish)

### 1. Non-Relation Fields
- Defined INSIDE object files in `src/objects/`
- Types: TEXT, DATE_TIME, CURRENCY, NUMBER, BOOLEAN, SELECT, RICH_TEXT_V2, ADDRESS, EMAILS, PHONES

### 2. Relation Fields
- Defined in SEPARATE files in `src/fields/` directory
- Use `defineField()` not `defineObject()`
- File naming: `{object-name}-{relation-object-name}.field.ts`
- Pluralization rule for "many" side of relationship

## Pattern 1: Non-Relation Fields (Inside Object File)

```typescript
// Inside src/objects/object-name.ts
{
  universalIdentifier: OBJECT_FIELD_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  type: FieldType.TEXT,  // or other type
  name: 'fieldName',
  label: 'Field Label',
  description: 'Description of the field',
  icon: 'IconName',  // Valid Twenty icon
}
```

**Add to object's `fields` array in the object file.**

## Pattern 2: Relation Fields (Separate File)

### File Naming Convention (CRITICAL)

**Format:** `{object-name}-{relation-object-name}.field.ts`

**Pluralization Rule:** Pluralize the name representing the "many" side:
- `estimates-claim.field.ts` - Field on Estimate (many) → Claim (one), "estimates" is plural
- `claim-estimates.field.ts` - Field on Claim (one) → Estimates (many), "estimates" is plural
- `estimates-estimator.field.ts` - Field on Estimate (many) → Estimator (one), "estimates" is plural
- `estimator-estimates.field.ts` - Field on Estimator (one) → Estimates (many), "estimates" is plural

### Relation Field Pattern

```typescript
import { defineField, FieldType, RelationType, OnDeleteAction } from "twenty-sdk/define";
import {
    OBJECT_UNIVERSAL_IDENTIFIER,
    RELATION_OBJECT_UNIVERSAL_IDENTIFIER,
    OBJECT_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    RELATION_OBJECT_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
} from "src/constants/universal-identifiers";
import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";

export default defineField({
    universalIdentifier: OBJECT_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    name: 'relationName',
    type: FieldType.RELATION,
    label: 'Relation Label',
    description: 'Description of the relationship',
    objectUniversalIdentifier: OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetObjectMetadataUniversalIdentifier: RELATION_OBJECT_UNIVERSAL_IDENTIFIER,
    relationTargetFieldMetadataUniversalIdentifier: RELATION_OBJECT_RELATION_FIELD_UNIVERSAL_IDENTIFIER,
    universalSettings: {
        relationType: RelationType.MANY_TO_ONE,  // or ONE_TO_MANY
        onDelete: OnDeleteAction.SET_NULL,  // for many-to-one
        joinColumnName: 'relationNameId',
    }
});
```

### Many-to-One Relation (Child → Parent)

```typescript
universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'fieldNameId',
}
```

### One-to-Many Relation (Parent → Children)

```typescript
universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
}
```

## UUID Naming Convention for Relation Fields (CRITICAL)

**Many-to-one relations (child references parent):**
- Format: `{CHILD_OBJECT}_<PARENT_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER`
- Example: `ESTIMATES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER` (Estimate → Claim)

**One-to-many relations (parent references children):**
- Format: `{PARENT_OBJECT}_<CHILD_OBJECT_PLURAL>_RELATION_FIELD_UNIVERSAL_IDENTIFIER`
- Example: `CLAIM_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER` (Claim → Estimates)

**Role-specific relations:**
- Use role name instead of generic "person"
- Example: `ESTIMATES_ESTIMATOR_RELATION_FIELD_UNIVERSAL_IDENTIFIER`
- Example: `ESTIMATOR_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER`

## Standard Object References

For standard Twenty objects (People, Companies), use:
```typescript
import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from "twenty-sdk/define";

// In field definition:
objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
// or
relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
```

## Field Type Patterns

### SELECT Fields (CRITICAL)

```typescript
{
  universalIdentifier: FIELD_UUID,
  type: FieldType.SELECT,
  name: 'fieldName',
  label: 'Field Label',
  description: '...',
  icon: 'IconName',
  defaultValue: `'VALUE'`,  // Tick-quoted string!
  options: [
    { value: 'VALUE_ONE', label: 'Value One', position: 0, color: 'blue' },
    { value: 'VALUE_TWO', label: 'Value Two', position: 1, color: 'green' },
  ],
}
```

**Requirements:**
- `value`: UPPERCASE_SNAKE_CASE
- `label`: Human-readable
- `position`: Integer starting at 0
- `color`: Valid Twenty color (blue, green, red, orange, yellow, purple, gray, etc.)

### BOOLEAN Fields (CRITICAL)

```typescript
{
  universalIdentifier: FIELD_UUID,
  type: FieldType.BOOLEAN,
  name: 'fieldName',
  label: 'Field Label',
  description: '...',
  icon: 'IconName',
  defaultValue: false,  // Must have default!
}
```

### Other Field Types

- `FieldType.TEXT` - Text fields
- `FieldType.DATE_TIME` - Date/time fields
- `FieldType.CURRENCY` - Currency fields
- `FieldType.NUMBER` - Number fields
- `FieldType.RICH_TEXT_V2` - Rich text fields
- `FieldType.ADDRESS` - Address fields
- `FieldType.EMAILS` - Email fields (standard object existing)
- `FieldType.PHONES` - Phone fields (standard object existing)

## Steps to Create a Non-Relation Field

1. **Generate UUID:**
   ```bash
   & "tools/generate-uuid-v4.ps1"
   ```

2. **Add UUID to constants:**
   - Edit `src/constants/universal-identifiers.ts`
   - Add: `export const OBJECT_FIELD_NAME_FIELD_UNIVERSAL_IDENTIFIER = 'uuid';`

3. **Add field to object file:**
   - Edit `src/objects/{object-name}.ts`
   - Add field object to `fields` array
   - Import UUID from constants
   - Follow field type pattern (SELECT needs options/defaultValue, BOOLEAN needs defaultValue)

4. **Verify:**
   - UUID is valid v4
   - SELECT has defaultValue (tick-quoted) and options with position/color
   - BOOLEAN has defaultValue
   - Icon is valid Twenty icon

## Steps to Create a Relation Field

1. **Generate TWO UUIDs (one for each side):**
   ```bash
   & "tools/generate-uuid-v4.ps1"  # For object-side relation
   & "tools/generate-uuid-v4.ps1"  # For relation-object-side relation
   ```

2. **Add UUIDs to constants:**
   - Edit `src/constants/universal-identifiers.ts`
   - Add both UUIDs following naming convention
   - Comment which is which side

3. **Create field file:**
   - Path: `src/fields/{object-name}-{relation-object}.field.ts`
   - Follow pluralization rule for filename
   - Use `defineField()`
   - Import UUIDs from constants
   - Set correct `relationType` (MANY_TO_ONE or ONE_TO_MANY)
   - Set `onDelete` for many-to-one relations

4. **Verify:**
   - Filename follows pluralization rule
   - Both UUIDs added to constants
   - Correct relationType set
   - Standard objects use `STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS`

## Common Mistakes to Avoid

| Mistake | Correction |
|---------|-------------|
| Non-relation fields in separate file | Keep non-relation fields inside object file |
| Relation fields in object file | Put relation fields in `src/fields/` |
| Wrong filename pluralization | Follow pluralization rule for "many" side |
| SELECT without defaultValue | Tick-quoted string: `'VALUE'` |
| BOOLEAN without defaultValue | Must have `true` or `false` |
| Wrong UUID naming | Follow `{OBJECT}_<RELATION>_RELATION_FIELD_UNIVERSAL_IDENTIFIER` |
| Missing onDelete | Required for MANY_TO_ONE relations |
| Invalid icon | Use only Twenty's icon set |

## Working Examples

**Non-relation fields:**
- `src/objects/claim.ts` - Various field types inside object
- `src/objects/estimate.ts` - CURRENCY, BOOLEAN, SELECT fields

**Relation fields:**
- `src/fields/claim-estimates.field.ts` - One-to-many relation
- `src/fields/estimates-claim.field.ts` - Many-to-one relation
- `src/fields/estimates-estimator.field.ts` - Many-to-one with role
- `src/fields/claim-coverages.field.ts` - One-to-many relation

## Questions to Ask User

**For non-relation fields:**
1. Which object does this field belong to?
2. What is the field name, label, type, description?
3. For SELECT: What are the options? (value, label, color)
4. For BOOLEAN: What is the default value? (true/false)
5. What icon should be used?

**For relation fields:**
1. Which object is this field being added to?
2. What is the relation target object?
3. Is it many-to-one or one-to-many?
4. What is the field name and label?
5. For role-specific (estimator vs person), clarify the role name
