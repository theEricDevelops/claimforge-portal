/**
 * Estimate Object Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the Estimate Object in the ClaimForge app.
 * Each relation field should have its UUID stored here by data object and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: ESTIMATES_<RELATION_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const ESTIMATES_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'e990f255-1496-48d0-93fb-e205a687e974';
export const ESTIMATES_ESTIMATOR_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'e82be019-13ab-41a1-9a24-bcf169ee17c6';
