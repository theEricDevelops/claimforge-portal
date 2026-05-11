/**
 * PolicyInsured Object Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the PolicyInsured Object in the ClaimForge app.
 * Each relation field should have its UUID stored here by data object and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: POLICY_PARTIES_<RELATION_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const POLICY_PARTIES_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '4d612d71-373f-493b-966d-77a0905d82d2';
export const POLICY_PARTIES_PERSON_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '9a39b72b-bc2c-47ac-8a2c-b95674c1036e';
export const POLICY_PARTIES_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'fc261a69-8ec5-46bd-8e90-a75de41d75a6';

// Reverse relation field identifiers (one-to-many from parent to children)
export const POLICY_POLICY_INSUREDS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '42b7a4e8-75a2-404f-a4a8-2967962cee5f';
export const PERSON_POLICY_INSUREDS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '5c8d9e1f-3a5b-4c7d-9e2f-1a3b4c5d6e7f';
export const COMPANY_POLICY_INSUREDS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '6d9e0f2a-4b6c-5d8e-0f3a-2b4c5d6e7f8a';
