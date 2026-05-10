/**
 * View/Navigation Menu Item UUID Constants
 * 
 * This file stores UUIDs for all Views and Navigation Menu Items in the ClaimForge app.
 * Each skill should have its UUID stored here by data object and referenced in the 
 * skill file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: <VIEW/NAV_ITEM_NAME>_<VIEW/NAV_ITEM>_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */


// Claim Object Views/Navigation
export const CLAIM_INDEX_VIEW_UNIVERSAL_IDENTIFIER = '706b47aa-d471-4e00-889b-19212ef987e1';
export const CLAIM_NAV_ITEM_UNIVERSAL_IDENTIFIER = 'ea81a2b4-a581-4223-a78c-d2bbd6a2cd54';

// Claim Object View Fields
export const CLAIM_NUMBER_VIEW_FIELD = '08604ae8-1c34-4a03-8c23-6a478e43ba14';
export const CLAIM_SERVICE_TYPE_VIEW_FIELD = '21988724-654c-4dcc-a495-dee711a2eb57';
export const CLAIM_LOSS_DATE_VIEW_FIELD = 'd6d153a3-cdb2-4519-9be3-e1f6a52ff0d3';
export const CLAIM_STATUS_VIEW_FIELD = '78eed168-271b-44fa-b78f-3c8e32b409d4';

// Coverage Object Views/Navigation
export const COVERAGE_INDEX_VIEW_UNIVERSAL_IDENTIFIER = '8810c17c-d4b7-412b-b698-85555c4d360f';
export const COVERAGE_NAV_ITEM_UNIVERSAL_IDENTIFIER = 'b457e841-0bba-46db-9bea-a7104997d2eb';

// Policy Object Views/Navigation
export const POLICY_INDEX_VIEW_UNIVERSAL_IDENTIFIER = '93a02f90-1711-4722-b4de-5f87d1520ef9';
export const POLICY_NAV_ITEM_UNIVERSAL_IDENTIFIER = '049daaae-f6f5-421b-bcb7-5ff5ec3bf181';

// Policy Object View Fields
export const POLICY_NUMBER_VIEW_FIELD = 'e307c6a2-84b2-4c86-ba51-1856b8ba598f';
export const POLICY_TYPE_VIEW_FIELD = '06253cd9-1771-4b86-90f3-fdadefd8e5d3';
export const POLICY_EFFECTIVE_DATE_VIEW_FIELD = '91228c34-2a8f-4772-b55b-a42dcd0c2d54';

