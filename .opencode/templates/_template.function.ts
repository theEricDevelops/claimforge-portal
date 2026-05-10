/**
 * Logic Function Template
 * 
 * Use this template when creating new logic functions for ClaimForge.
 * Based on the working sync-claim-address-to-policy.function.ts pattern.
 *
 * Steps to create a new logic function:
 * 1. Generate UUID: & "tools/generate-uuid-v4.ps1"
 * 2. Add UUID to src/constants/logic-function-universal-identifiers.ts
 * 3. Create this file in src/logic-functions/your-function-name.function.ts
 * 4. Import and add to src/application-config.ts functions array
 */

import { defineLogicFunction, type DatabaseEventPayload } from 'twenty-sdk/define';
import { CoreApiClient, type CoreSchema } from 'twenty-client-sdk/core';
import { YOUR_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/logic-function-universal-identifiers';

/**
 * Handler for the logic function
 * @param params - DatabaseEventPayload containing the record that triggered the function
 * 
 * Type the record using: Pick<CoreSchema.ObjectName, 'field1' | 'field2' | 'relation'>
 * Use the correct object name from CoreSchema (e.g., Claim, Policy, Estimate)
 */
const handler = async (params: DatabaseEventPayload) => {
  const client = new CoreApiClient();
  
  // Type the updated record - use Pick to select only needed fields
  // IMPORTANT: Use CoreSchema field names (camelCase), not the label names
  // Examples: claimPropertyAddress (not propertyAddress), policyNumber (not policyNumber)
  const updated = params as unknown as { 
    record: Pick<CoreSchema.Claim, 'id' | 'claimPropertyAddress' | 'policy'> 
  };

  // Your logic here
  // Access fields: updated.record.fieldName
  // Access relations: updated.record.relationName?.id

  return { success: true };
};

/**
 * Logic Function Definition
 * 
 * IMPORTANT: Use the correct mutation pattern:
 * await client.mutation({
 *   updateObjectName: {
 *     __args: { id: 'record-id', data: { fieldName: value } },
 *     id: true,
 *   },
 * });
 * 
 * Available trigger settings:
 * - databaseEventTriggerSettings: { eventName: 'object.updated', updatedFields: ['fieldName'] }
 * - httpRouteTriggerSettings: { path: '/your-path', httpMethod: 'POST', isAuthRequired: true }
 * - cronTriggerSettings: { pattern: '0 0 * * *' }
 */
export default defineLogicFunction({
  universalIdentifier: YOUR_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'your-function-name',
  description: 'Description of what this function does',
  timeoutSeconds: 10,
  handler,
  databaseEventTriggerSettings: {
    eventName: 'claims.updated', // Format: 'objectName.operation' (created/updated/deleted)
    updatedFields: ['fieldName'], // Only trigger when these fields change (optional)
  },
});
