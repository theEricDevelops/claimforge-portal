/**
 * Policy Object Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the Policy Object in the ClaimForge app.
 * Each relation field should have its UUID stored here by data object and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: POLICIES_<RELATION_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const POLICIES_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '92786120-1e93-44af-8f63-45ded9697a11';
export const POLICY_PROPERTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '7c793d53-be8f-47fb-9c38-69d4c104b6b9';
export const POLICIES_AGENT_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'd6121061-a1fd-4464-8d18-52f78a0eccc8';
export const POLICY_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'd6df4c69-d4d2-4118-9147-3ebae2794ce3';
export const POLICY_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '985f227b-937d-46b8-910c-f6ac8457958d';
export const POLICY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '2e711477-5327-458a-bd7a-be29e39b9434';
