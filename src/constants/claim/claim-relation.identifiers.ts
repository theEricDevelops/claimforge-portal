/**
 * Claim Object Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the Claim Object in the ClaimForge app.
 * Each relation field should have its UUID stored here by data object and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: CLAIM(S)_<RELATION_OBJECT(S)>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

// One-to-Many
export const CLAIM_MESSAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'd62d1936-3094-4314-a39f-0f8aa9c38cca';
export const CLAIM_COVERAGES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '42f25858-a883-49ee-9a74-31ce8530ab79';
export const CLAIM_ESTIMATES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '7830fdf0-b4bb-4d2b-8ac8-7de609043b01';
export const CLAIM_POLS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '214d759a-1fc5-48a0-bcef-924305d5ddcc';

// Many-to-One
export const CLAIMS_CARRIER_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'b53b8341-6dc5-4b67-a2c6-f2d17e97601c';
export const CLAIMS_POLICY_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'e396a74f-3ffa-43b1-b28f-50770035fbb2';
export const CLAIMS_PROPERTY_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'a41ece05-528a-4c66-8160-92b8292bd5e8';
export const CLAIMS_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '5848782c-f4b3-4af3-a64b-eb055863c653';