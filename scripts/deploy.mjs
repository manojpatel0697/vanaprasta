// npm run deploy: builds the site and creates or updates everything on AWS.
import { BUSINESS } from '../src/content/site.ts';
import { loadConfig } from './config.mjs';
import { awsJson, run } from './run.mjs';

const config = loadConfig();
const { stackName, region } = config;
const account = awsJson(['sts', 'get-caller-identity']).Account;
const missing = Object.entries(BUSINESS).filter(([, value]) => !value).map(([name]) => name);
if (missing.length) console.warn(`Not filled in yet in src/content/site.ts, so not shown on the site: ${missing.join(', ')}\n`);
console.log(`Deploying "${stackName}" to AWS account ${account} in ${region}\n`);

run(process.execPath, ['scripts/package.mjs'], {
  env: {
    ...process.env,
    SITE_URL: config.domainNames?.length ? `https://${config.domainNames[0]}` : '',
    NEXT_PUBLIC_META_PIXEL_ID: config.metaPixelId ?? '',
    NEXT_PUBLIC_GA_ID: config.googleAnalyticsId ?? '',
    META_DOMAIN_VERIFICATION: config.metaDomainVerification ?? '',
  },
});

const artifacts = `${stackName}-deploy-${account}-${region}`;
if (!awsJson(['s3api', 'head-bucket', '--bucket', artifacts], { optional: true })) {
  run('aws', ['s3', 'mb', `s3://${artifacts}`, '--region', region]);
}

// On an update, the new scripts and styles have to be in place before any page refers to them.
const existing = stackOutputs();
if (existing) uploadStatic(existing.BucketName);

run('aws', ['cloudformation', 'package', '--template-file', 'infra/template.yaml', '--s3-bucket', artifacts, '--output-template-file', 'dist/template.yaml']);
run('aws', [
  'cloudformation', 'deploy', '--stack-name', stackName, '--template-file', 'dist/template.yaml',
  '--capabilities', 'CAPABILITY_IAM', '--no-fail-on-empty-changeset', '--parameter-overrides',
  `NotifyEmail=${config.notifyEmail}`,
  `SenderEmail=${config.senderEmail ?? ''}`,
  `DomainNames=${(config.domainNames ?? []).join(',')}`,
  `MainDomain=${config.domainNames?.[0] ?? ''}`,
  `CertificateArn=${config.certificateArn ?? ''}`,
]);

const outputs = stackOutputs();
if (!existing) uploadStatic(outputs.BucketName);
awsJson(['cloudfront', 'create-invalidation', '--distribution-id', outputs.DistributionId, '--paths', '/*']);

console.log(`\nDone.\nWebsite: ${outputs.SiteUrl}`);
if (config.domainNames?.length) console.log(`Point ${config.domainNames.join(', ')} at ${outputs.SiteUrl.replace('https://', '')} in your DNS.`);
if (!existing) console.log(`\nAWS has sent confirmation emails to ${config.notifyEmail}. Open both links.\nThen ask AWS to let Amazon SES write to any address (README, step 4). Until then visitors get no confirmation email.`);

function stackOutputs() {
  const stack = awsJson(['cloudformation', 'describe-stacks', '--stack-name', stackName], { optional: true })?.Stacks?.[0];
  return stack?.Outputs && Object.fromEntries(stack.Outputs.map((o) => [o.OutputKey, o.OutputValue]));
}

// Nothing is deleted, so people with an older page open can still load its files.
function uploadStatic(bucket) {
  run('aws', ['s3', 'sync', 'dist/static/_next', `s3://${bucket}/_next`, '--cache-control', 'public,max-age=31536000,immutable', '--only-show-errors']);
  run('aws', ['s3', 'sync', 'dist/static/img', `s3://${bucket}/img`, '--cache-control', 'public,max-age=86400', '--only-show-errors']);
}
