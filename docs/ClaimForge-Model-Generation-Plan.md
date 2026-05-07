# ClaimForge — TypeScript Model Generation Plan

## Objective

Generate a complete set of TypeScript files that define all custom objects, junction objects, and field extensions for the ClaimForge Claims Management System using the Twenty SDK (`defineObject`, `defineField`, `FieldType`, etc.).

All definitions must match the data model in `docs/ClaimForge-Data-Models.md`.

## Output Location

All generated files will live under `src/objects/` and `src/constants/`.

## Step-by-Step Generation Plan

### 1. Create Central UUID Constants

- File: `src/constants/model-universal-identifiers.ts`
- Generate and export valid UUID v4 constants for:
  - Every custom object (`claims`, `policies`, `coverages`, `estimates`, `payments`, `lor`, `pol`)
  - Every junction object (`policyInsureds`, `claimPeople`, `claimMortgageCompanies`, `claimAdjusters`)
  - Every custom field on standard objects (People, Companies, Opportunities, Tasks, Messages)
  - The primary label field for each custom object

### 2. Create Custom Object Definition Files

Create one file per custom object in `src/objects/`:

- `claims.object.ts`
- `policies.object.ts`
- `coverages.object.ts`
- `estimates.object.ts`
- `payments.object.ts`
- `lor.object.ts`
- `pol.object.ts`

Each file:

- Exports `export default defineObject({...})`
- Includes `universalIdentifier`, `nameSingular`, `namePlural`, `labelSingular`, `labelPlural`, `icon`
- Sets `labelIdentifierFieldMetadataUniversalIdentifier` to the main display field
- Declares all fields using correct `FieldType.*` values (use `DATE_TIME` for all date/timestamp fields)
- Defines `MANY_TO_ONE` relations where required

### 3. Create Junction Object Definition Files

Create one file per junction object in `src/objects/`:

- `policy-insureds.object.ts`
- `claim-people.object.ts`
- `claim-mortgage-companies.object.ts`
- `claim-adjusters.object.ts`

Each file follows the same `defineObject` pattern as custom objects. Junction objects are treated as first-class models (they will later receive index views).

### 4. Create Standard Object Extension Files

Create extension files in `src/objects/` (or a dedicated `fields/` subfolder if preferred):

- `people.fields.ts` — adds `contactType`, `licenseNumber`
- `companies.fields.ts` — adds `companyType`
- `opportunities.fields.ts` — adds `leadType`, UTM fields
- `tasks.fields.ts` — adds `priority`, `assignedBy`
- `messages.fields.ts` — adds `claim` relation

Each extension uses `defineField({...})` and exports an array of field definitions.

### 5. Create Barrel Export

- File: `src/objects/index.ts`
- Re-exports every object and field definition for easy consumption by views, navigation, and logic functions.

### 6. Update Application Config (if required)

- Ensure `src/application-config.ts` (or a new registration file) imports and registers all new objects/fields so they are included during `yarn twenty dev` sync.

## Key Rules & Constraints

- All UUIDs must be valid UUID v4 and remain stable across syncs.
- Use `FieldType.DATE_TIME` for every date/timestamp field (no `DATE`).
- Every non-technical object must eventually have an associated index view + navigation menu item (views are out of scope for this generation step but must be planned for).
- Follow Twenty SDK conventions exactly (`universalIdentifier` on every object and field, proper relation typing, etc.).
- No inline comments unless explicitly requested.

## Post-Generation Steps

1. Run `yarn twenty dev` and verify objects appear in the UI.
2. Generate corresponding `defineView` + `defineNavigationMenuItem` files for each object.
3. Add roles/permissions and any required front-end components.

## Reference

- Data model: `docs/ClaimForge-Data-Models.md`
- Twenty SDK docs: <https://docs.twenty.com/developers/extend/apps/data/objects>
- Existing constants: `src/constants/universal-identifiers.ts`
