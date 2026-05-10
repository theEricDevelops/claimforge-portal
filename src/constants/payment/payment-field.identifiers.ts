/**
 * Payment Object Field UUID Constants
 * 
 * This file stores UUIDs for all Fields for the Payment Object in the ClaimForge app.
 * Each field should have its UUID stored here and referenced in the 
 * payment object declaration file instead of hardcoding.
 * 
 * UUIDs must be generated using: tools/generate-uuid-v4.ps1
 * Naming convention: PAYMENT_<FIELD_NAME>_FIELD_UNIVERSAL_IDENTIFIER (uppercase, snake_case)
 */

export const PAYMENT_NUMBER_FIELD_UNIVERSAL_IDENTIFIER = 'db8756de-59f6-4e32-95e6-e479dd959192';
export const PAYMENT_DATE_FIELD_UNIVERSAL_IDENTIFIER = 'df935d7b-46bd-47fc-b511-c7da9e096a22';
export const PAYMENT_AMOUNT_FIELD_UNIVERSAL_IDENTIFIER = 'e37d7ee0-98e1-4a84-89ca-39f1766e2bf5';
export const PAYMENT_TYPE_FIELD_UNIVERSAL_IDENTIFIER = '7a13b2d9-028f-419a-99d6-4818c60005ef';
export const PAYMENT_STATUS_FIELD_UNIVERSAL_IDENTIFIER = '9474b62a-f4cb-4067-99e2-ed381b53aa10';
export const PAYMENT_METHOD_FIELD_UNIVERSAL_IDENTIFIER = '76f4457e-4a4e-43f0-b000-2d6b34e32086';
export const PAYMENT_REFERENCE_NUMBER_FIELD_UNIVERSAL_IDENTIFIER = '4ee8b67c-fe69-4c7b-978e-f83e3f19586c';
export const PAYMENT_FEE_EXEMPT_FIELD_UNIVERSAL_IDENTIFIER = '23da5596-47eb-49dd-8d8c-1875a0e03e8b';
export const PAYMENT_FEE_ADJUSTMENT_FIELD_UNIVERSAL_IDENTIFIER = '40e96505-be36-41fc-98b5-cf9df89a681f';
