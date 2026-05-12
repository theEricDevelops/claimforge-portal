/**
 * Company (Standard Object) Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the Company Object in the ClaimForge app.
 * Each relation field should have its UUID stored here and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: CARRIER_<RELATION_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const CARRIER_POLICIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '585b4e40-e0e5-4424-9712-c57b43962ade';
export const CARRIER_CLAIMS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'a96706bc-457b-4771-88c4-c48e9bb27459';
export const PAYER_COMPANY_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '2efef0aa-5661-4ccb-9750-801596eb4fdf';
export const COMPANY_POLICY_PARTIES_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'cc2284ff-4c94-43eb-9327-0d84db9a0c30';
export const COMPANY_CLAIM_CONTACTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'a433b746-ba70-4d70-ae65-10ba7b02354f';
