/**
 * LOR (Letter of Representation) Object Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the LOR Object in the ClaimForge app.
 * Each relation field should have its UUID stored here by data object and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: LORS_<RELATION_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const LORS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'c3b8869c-bc99-4cfb-94da-c1a01cf1d4ab';
export const CLAIM_LORS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'fa7ab895-5bc4-45b3-ae32-a1196fe43852';
