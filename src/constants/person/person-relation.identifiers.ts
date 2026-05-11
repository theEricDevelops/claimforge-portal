/**
 * Person (Standard Object) Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the Person Object in the ClaimForge app.
 * Each relation field should have its UUID stored here and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: <ROLE>_<RELATION_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const AGENT_POLICIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '3574b6b1-6a03-456a-a3f0-1b67bccb21d9';
export const ESTIMATOR_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'b5722a66-ad83-4e09-a89d-a144ba2f0152';
export const PAYEE_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'c3c38b5b-1a65-4ef3-8495-523e96df970f';
export const PERSON_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'fb9b7669-18ad-42db-b6e4-403f0b332559';
export const PERSON_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '598ffc24-7490-405d-8a66-3e50333b75a2';