// Stand-ins for the two AWS services the site uses, so it runs without an AWS account.
import { once } from 'node:events';
import { createServer } from 'node:http';
import { CreateTableCommand, DynamoDBClient } from '@aws-sdk/client-dynamodb';
import dynalite from 'dynalite';

const TABLE_NAME = 'leads';
const CREDENTIALS = { accessKeyId: 'local', secretAccessKey: 'local' };

/**
 * Starts an in-memory DynamoDB with the table from infra/template.yaml, and an email service that
 * hands every message to `onEmail` instead of sending it. `env` points the AWS SDK at both.
 */
export async function startLocalAws(onEmail) {
  const database = dynalite({ createTableMs: 0 });
  const databaseUrl = await listen(database);
  const client = new DynamoDBClient({ endpoint: databaseUrl, region: 'local', credentials: CREDENTIALS });
  await client.send(new CreateTableCommand({
    TableName: TABLE_NAME,
    BillingMode: 'PAY_PER_REQUEST',
    AttributeDefinitions: [{ AttributeName: 'pk', AttributeType: 'S' }, { AttributeName: 'id', AttributeType: 'S' }],
    KeySchema: [{ AttributeName: 'pk', KeyType: 'HASH' }, { AttributeName: 'id', KeyType: 'RANGE' }],
  }));

  const email = createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const message = JSON.parse(Buffer.concat(chunks).toString());
    onEmail({
      from: message.FromEmailAddress,
      to: message.Destination.ToAddresses[0],
      replyTo: message.ReplyToAddresses?.[0],
      subject: message.Content.Simple.Subject.Data,
      text: message.Content.Simple.Body.Text.Data,
    });
    res.writeHead(200, { 'content-type': 'application/json' }).end('{"MessageId":"local"}');
  });

  return {
    client,
    tableName: TABLE_NAME,
    env: {
      AWS_PROFILE: '', // never fall back to a real account
      AWS_REGION: 'local',
      AWS_ACCESS_KEY_ID: CREDENTIALS.accessKeyId,
      AWS_SECRET_ACCESS_KEY: CREDENTIALS.secretAccessKey,
      AWS_SESSION_TOKEN: '',
      AWS_ENDPOINT_URL_DYNAMODB: databaseUrl,
      AWS_ENDPOINT_URL_SESV2: await listen(email),
      TABLE_NAME,
      NOTIFY_EMAIL: 'team@example.com',
      SENDER_EMAIL: 'website@example.com',
    },
    close: () => Promise.all([database, email].map((s) => new Promise((resolve) => s.close(resolve)))),
  };
}

async function listen(server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return `http://127.0.0.1:${server.address().port}`;
}
