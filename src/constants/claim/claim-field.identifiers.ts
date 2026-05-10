/**
 * Claim Object Field UUID Constants
 * 
 * This file stores UUIDs for all Fields for the Claim Object in the ClaimForge app.
 * Each field should have its UUID stored here by data object and referenced in the 
 * claim object declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: CLAIM_<FIELD_NAME>_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const CLAIM_NAME_FIELD_UNIVERSAL_IDENTIFIER = '4655422c-d167-43f2-83c3-2e082c5fccc2';
export const CLAIM_PROPERTY_ADDRESS_FIELD_UNIVERSAL_IDENTIFIER = 'e4cac954-a6cc-41b1-8943-303c4214a4d6';
export const CLAIM_NUMBER_FIELD_UNIVERSAL_IDENTIFIER = 'd9c8e1b0-5a3b-4c9e-8f1a-2b6e5f7c9d8e';
export const CLAIM_DATE_OF_LOSS_FIELD_UNIVERSAL_IDENTIFIER = '02785b49-6015-4d44-b700-ac87a0415665';
export const CLAIM_PERIL_FIELD_UNIVERSAL_IDENTIFIER = 'e253b783-f771-472b-8c3d-8b5604d57f9c';
export const CLAIM_REPORTED_DATE_FIELD_UNIVERSAL_IDENTIFIER = 'e1f0c174-d01a-4114-a407-dc1de8c2a8f2';
export const CLAIM_STATUS_FIELD_UNIVERSAL_IDENTIFIER = '7cfe9950-767d-4d81-84cc-f087276af0a2';
export const CLAIM_SUMMARY_FIELD_UNIVERSAL_IDENTIFIER = 'd20f9936-8514-4748-93d5-fe1cc360bf4c';