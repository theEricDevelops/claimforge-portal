/**
 * Payment Object Relation UUID Constants
 * 
 * This file stores UUIDs for all Relation Fields for the Payment Object in the ClaimForge app.
 * Each relation field should have its UUID stored here by data object and referenced in the 
 * relation field declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: PAYMENTS_<RELATION_OBJECT>_RELATION_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const PAYMENTS_CLAIM_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '02a864a4-a6de-4803-b779-4061c93644d8';
export const PAYMENTS_PAYEE_RELATION_FIELD_UNIVERSAL_IDENTIFIER = '7d6ebcfd-4130-4a7f-b365-adefd23ce674';
export const PAYMENTS_PAYER_COMPANY_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'f4311d2a-5a7c-4236-a95d-5ef98b438e7f';
export const CLAIM_PAYMENTS_RELATION_FIELD_UNIVERSAL_IDENTIFIER = 'dceb21fd-8144-4cc8-bd56-b27a92455bcc';
