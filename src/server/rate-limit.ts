import 'server-only';
import { createHash } from 'node:crypto';
import { UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { database } from './database';
import { requireEnv } from './env';

type Limit = { name: string; max: number; seconds: number };

// Many phones on one mobile network share an address, so this is generous.
export const ENQUIRIES: Limit = { name: 'enquiries', max: 20, seconds: 3600 };
// Nobody can use the form to fill someone else's inbox.
export const CONFIRMATIONS: Limit = { name: 'confirmations', max: 1, seconds: 86_400 };

/**
 * Counts one use of `who`, and returns false once the limit is passed. Stores only a hash, which
 * DynamoDB deletes after it expires. If counting fails, the visitor is let through.
 */
export async function withinLimit({ name, max, seconds }: Limit, who: string): Promise<boolean> {
  const now = Math.floor(Date.now() / 1000);
  const period = Math.floor(now / seconds);
  const hash = createHash('sha256').update(who.toLowerCase()).digest('hex').slice(0, 32);
  try {
    const { Attributes } = await database().send(new UpdateCommand({
      TableName: requireEnv('TABLE_NAME'),
      Key: { pk: 'LIMIT', id: `${name}#${hash}#${period}` },
      UpdateExpression: 'ADD hits :one SET expires = :expires',
      ExpressionAttributeValues: { ':one': 1, ':expires': (period + 1) * seconds },
      ReturnValues: 'UPDATED_NEW',
    }));
    return Number(Attributes?.hits) <= max;
  } catch (e) {
    console.error('LIMIT_FAILED', name, e instanceof Error ? e.name : 'unknown');
    return true;
  }
}
