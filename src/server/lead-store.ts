import 'server-only';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import type { Lead } from '@/lib/leads';
import { database } from './database';
import { requireEnv } from './env';

// One partition, and ids start with their time, so the AWS console lists leads in order.
const PARTITION = 'LEAD';

/** Keeps a private copy of the lead, in case its email goes missing. */
export async function saveLead(lead: Lead): Promise<void> {
  await database().send(new PutCommand({ TableName: requireEnv('TABLE_NAME'), Item: { pk: PARTITION, ...lead } }));
}
