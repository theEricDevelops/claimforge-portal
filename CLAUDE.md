# ClaimForge - Agent Guidelines

## Project Overview

**ClaimForge** is a Claims Management System for public adjusters built on Twenty CRM. It uses Twenty's standard objects (People, Companies, Opportunities, Tasks, Notes, Messages) extended with custom fields, plus custom objects (Claims, Policies, Coverages, Estimates, Payments, LOR, POL) and junction objects (PolicyInsureds, ClaimPeople, ClaimMortgageCompanies, ClaimAdjusters). The app includes custom views, navigation menu items, and front-end components to provide a seamless user experience for managing insurance claims.

## Base documentation

- Documentation: [https://docs.twenty.com/developers/extend/apps/getting-started](https://docs.twenty.com/developers/extend/apps/getting-started)
- Rich app example: [https://github.com/twentyhq/twenty/tree/main/packages/twenty-apps/examples/postcard](https://github.com/twentyhq/twenty/tree/main/packages/twenty-apps/examples/postcard)

## Requirements

- All generated UUIDs must be valid UUID v4 generated from the tool at `tools/generate-uuid-v4.ps1`. This is to ensure that all UUIDs are unique and conform to the expected format.
- UUIDs must be stored in the appropriate constants file:
  - Object/Field/View/Navigation Menu Item UUIDs: `src/constants/universal-identifiers.ts`
  - Logic Function UUIDs: `src/constants/logic-function-universal-identifiers.ts`
- This maintains a single source of truth for all UUIDs used in the project, making it easier to manage and reference them throughout the codebase. They should be categorized by their object and then by their type (object, field, view, navigation menu item, front-end component, logic function, etc.) for better organization and readability.
- When you generate a new Object, Field, View, Navigation Menu Item, or Front-end Component, you must add its UUID to the `src/constants/universal-identifiers.ts` file and reference that constant in the code instead of hardcoding the UUID. This ensures consistency and makes it easier to update UUIDs in the future if needed. You must also reference the appropriate UUID constant when defining fields, views, navigation menu items, and front-end components to ensure that they are correctly associated with the relevant objects and functionality in the app.
- No UUIDs should be generated on the fly in the code. All UUIDs must be pre-generated and stored in the constants file as mentioned above. This is to prevent any potential issues with duplicate UUIDs and to maintain a clear and organized structure for all identifiers used in the project.
- Field types of `FieldType`.`SELECT` must have options defined as well as a default value which is a tick quoted string of the value of one of the options. This is to ensure that select fields have a predefined set of options for users to choose from and that there is a default selection in place, improving the user experience and data consistency.
- Each OPTION within a select field must have a unique value that is all uppercase and snake cased, a label that is human-readable, a position integer that defines the order of the options (beginning at 0), and a color that is one of the valid colors defined in the Twenty CRM types for option colors.
- Each Boolean field must have a default value defined.
- Objects should be defined with all fields which are not relation fields within the `objects` directory. Relation fields that reference other objects should be defined within the `fields` directory in single-field files that use `export default defineField` and be named with the format of `{object-name}-{relation-object-name}.field.ts`.
  - `object-name`: the object the field is being added to
  - `relation-object-name`: the object being referenced
  - **Filename pluralization rule**: Pluralize the name if it represents the "many" side of the relationship:
    - `estimates-claim.field.ts`: Field on Estimate (many) → Claim (one), so "estimates" is plural
    - `claim-estimates.field.ts`: Field on Claim (one) → Estimates (many), so "estimates" is plural
    - `estimates-estimator.field.ts`: Field on Estimate (many) → Estimator (one), so "estimates" is plural
    - `estimator-estimates.field.ts`: Field on Estimator (one) → Estimates (many), so "estimates" is plural
- UUID constants for relation fields in `src/constants/universal-identifiers.ts` must follow this naming convention:
  - For many-to-one relations (child object references parent): `{CHILD_OBJECT}_<PARENT_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER` (e.g., `ESTIMATES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER` for Estimate → Claim)
  - For one-to-many relations (parent object references children): `{PARENT_OBJECT}_<CHILD_OBJECT_PLURAL>_RELATION_FIELD_UNIVERSAL_IDENTIFIER` (e.g., `CLAIM_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER` for Claim → Estimates)
  - When the relation target is a role-specific reference (e.g., estimator instead of person), use the role name in the UUID: `ESTIMATES_ESTIMATOR_RELATION_FIELD_UNIVERSAL_IDENTIFIER` and `ESTIMATOR_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER`
- Each object's first field should be a text field called `name` that serves as the main display field for that object. The label for this field should be the primary identifier for the object, such as "Claim ID" (the internal identifier for a claim file) or "Estimate Number" (the internal identifier for an estimate). These will be automatically generated based on the contents of the record using a hook after the record is created, and will not be editable by the user.
- All fields should include an icon which is in the list of icons found within Twenty CRM already. Do not make up icon names. Attempt to use unique icons.
- DO NOT MODIFY the `manifest.json` or any other files within the `.twenty`, `.github`, or `.yarn` directories without explicitly being told to do so and you verifying that is the user's intent.
- DO NOT MODIFY the `application-config.ts` file for any reason unless explicited told to do so.

## Common Pitfalls

- Creating an object without an index view associated. Unless this is a technical object, user will need to visualize it.
- Creating a view without a navigationMenuItem associated. This will make the view available on the left sidebar.
- Creating a front-end component that has a scroll instead of being responsive to its fixed widget height and width, unless it is specifically meant to be used in a canvas tab.

## Data Models

- The data model plan for this project specifically is found in the file `docs/ClaimForge-Data-Models.md`. This file contains the data models that we have designed for the ClaimForge app, including the entities, their attributes, and relationships. It serves as a blueprint for how we will structure our data and is essential for ensuring that our app's backend is well-organized and efficient.

## Logic Functions

- Logic functions are stored in `src/logic-functions/` directory with `.function.ts` extension
- Use `src/logic-functions/_template.function.ts` as a starting point for new functions
- Logic function UUIDs must be stored in `src/constants/logic-function-universal-identifiers.ts`
- Handler pattern: Use `new CoreApiClient()` (not from context), type payload with `Pick<CoreSchema.Object, 'field1' | 'field2'>`
- Mutation pattern: Use `client.mutation({ updateObject: { __args: { id, data: {...} }, id: true } })`
- Field names in CoreSchema use camelCase (e.g., `claimPropertyAddress`, not `propertyAddress`)
- Trigger settings: `databaseEventTriggerSettings` with `eventName: 'object.operation'` and optional `updatedFields` array
- Add logic functions to `src/application-config.ts` `functions` array to register them
