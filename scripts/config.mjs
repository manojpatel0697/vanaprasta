import { existsSync, readFileSync } from 'node:fs';

const FILE = 'deploy.config.json';

export function loadConfig() {
  if (!existsSync(FILE)) {
    console.error(`Copy deploy.config.example.json to ${FILE} and fill it in first.`);
    process.exit(1);
  }
  const c = JSON.parse(readFileSync(FILE, 'utf8'));
  const problems = [];
  if (!/^[a-z][a-z0-9-]{1,30}$/.test(c.stackName ?? '')) problems.push('stackName: lower case letters, numbers and dashes');
  if (!/^[a-z]{2}-[a-z]+-\d$/.test(c.region ?? '')) problems.push('region: for example ap-south-1');
  if (!/^\S+@\S+\.\S+$/.test(c.notifyEmail ?? '')) problems.push('notifyEmail: the address that receives new leads');
  if (Boolean(c.domainNames?.length) !== Boolean(c.certificateArn)) problems.push('domainNames and certificateArn: set both or neither');
  if (c.certificateArn && !c.certificateArn.startsWith('arn:aws:acm:us-east-1:')) problems.push('certificateArn: CloudFront needs a certificate in us-east-1');
  if (c.metaPixelId && !/^\d+$/.test(c.metaPixelId)) problems.push('metaPixelId: digits only, in quotes');
  if (c.googleAnalyticsId && !/^G-[A-Z0-9]+$/.test(c.googleAnalyticsId)) problems.push('googleAnalyticsId: looks like G-XXXXXXXXXX');
  if (problems.length) {
    console.error(`Please fix ${FILE}:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
  process.env.AWS_REGION = c.region;
  process.env.AWS_PAGER = '';
  return c;
}
