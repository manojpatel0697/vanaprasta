import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const template = readFileSync('infra/template.yaml', 'utf8');

describe('the redirect to the main address', () => {
  // Runs the code exactly as it stands in the template, with CloudFormation's !Sub applied.
  const code = template.split('FunctionCode: !Sub |\n')[1]!.split('\n  #')[0]!.replaceAll('${MainDomain}', 'vanaprastha.life');
  const handler = new Function(`${code}; return handler;`)() as (event: object) => { statusCode?: number; headers: { location?: { value: string } } };
  const visit = (host: string, querystring = {}) => handler({ request: { uri: '/members', headers: { host: { value: host } }, querystring } });

  it('keeps the page and the ad tags', () => {
    const result = visit('www.vanaprastha.life', { utm_source: { value: 'facebook' }, a: { value: '1', multiValue: [{ value: '1' }, { value: '2' }] } });
    expect(result.statusCode).toBe(301);
    expect(result.headers.location?.value).toBe('https://vanaprastha.life/members?utm_source=facebook&a=1&a=2');
  });
  it('leaves the main address and the CloudFront address alone', () => {
    for (const host of ['vanaprastha.life', 'abc.cloudfront.net']) expect(visit(host).statusCode).toBeUndefined();
  });
});

it('gives the website server only the permissions it needs', () => {
  expect(template.match(/Action: .*dynamodb.*/g)).toEqual(['Action: ["dynamodb:PutItem", "dynamodb:UpdateItem"]']);
});
