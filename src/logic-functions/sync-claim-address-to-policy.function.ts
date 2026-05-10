import { defineLogicFunction, type DatabaseEventPayload } from 'twenty-sdk/define';
import { CoreApiClient, type CoreSchema } from 'twenty-client-sdk/core';
import { SYNC_CLAIM_ADDRESS_TO_POLICY_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/logic-function-universal-identifiers';

const handler = async (params: DatabaseEventPayload) => {
  const client = new CoreApiClient();
  const updated = params as unknown as { record: Pick<CoreSchema.Claim, 'id' | 'claimPropertyAddress' | 'policy'> };
  // Only proceed if we have a policy linked
  if (!updated.record.policy?.id) {
    console.log('No policy linked to claim, skipping address sync');
    return { success: false, reason: 'no-policy-linked' };
  }
  // Update the policy's propertyAddress with the claim's propertyAddress
  await client.mutation({
    updatePolicy: {
      __args: {
        id: updated.record.policy.id,
        data: { policyPropertyAddress: updated.record.claimPropertyAddress },
      },
      id: true,
    },
  });
  console.log(`Synced claim address to policy ${updated.record.policy.id}`);
  return { success: true, policyId: updated.record.policy.id };
};

export default defineLogicFunction({
  universalIdentifier: SYNC_CLAIM_ADDRESS_TO_POLICY_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'sync-claim-address-to-policy',
  description: 'Sync claim property address to related policy when claim address is updated',
  timeoutSeconds: 10,
  handler,
  databaseEventTriggerSettings: {
    eventName: 'claims.updated',
    updatedFields: ['propertyAddress'],
  },
});