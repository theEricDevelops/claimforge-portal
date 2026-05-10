/**
 * Estimate Object Field UUID Constants
 * 
 * This file stores UUIDs for all Fields for the Estimate Object in the ClaimForge app.
 * Each field should have its UUID stored here and referenced in the 
 * estimate object declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: ESTIMATE_<FIELD_NAME>_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const ESTIMATE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER = 'f47ac10b-58cc-4372-a567-0e02b2c3d4e5';
export const ESTIMATE_ASSIGNED_DATE_FIELD_UNIVERSAL_IDENTIFIER = '9f4e5d8c-7b6a-4432-9c8d-7e6f5a4b3c2d';
export const ESTIMATE_IN_PROGRESS_DATE_FIELD_UNIVERSAL_IDENTIFIER = '1a2b3c4d-5e6f-4789-8a9b-0c1d2e3f4a5b';
export const ESTIMATE_COMPLETED_DATE_FIELD_UNIVERSAL_IDENTIFIER = '6c7d8e9f-0a1b-4c3d-8e9f-0a1b2c3d4e5f';
export const ESTIMATE_TOTAL_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER = '2d3e4f5a-6b7c-4d8e-9f0a-1b2c3d4e5f6a';
export const ESTIMATE_ACV_FIELD_UNIVERSAL_IDENTIFIER = '0388c606-57d6-4ff0-864a-5c813c97c889';
export const ESTIMATE_RCV_FIELD_UNIVERSAL_IDENTIFIER = '0108ed67-65f5-4916-b3f5-6724732e03e7';
export const ESTIMATE_CARRIER_ESTIMATE_FIELD_UNIVERSAL_IDENTIFIER = '9db55f1a-65dc-4e22-a6e0-fb0d1791c6fa';
export const ESTIMATE_STATUS_FIELD_UNIVERSAL_IDENTIFIER = 'c34a59b9-f41a-41a3-9b79-2e3d426b38f2';
export const ESTIMATE_NOTES_FIELD_UNIVERSAL_IDENTIFIER = '03c13978-d2cc-42b6-9d49-d88100676ac7';
