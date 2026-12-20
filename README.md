# Vanaprastha

The Vanaprastha website: the public pages, and enquiry forms that email the team and confirm to the visitor. Built with Next.js and TypeScript, hosted on AWS.

## Run it on your computer

Needs Node.js 24. No AWS account is needed.

```
npm install
npm run dev
```

Open http://localhost:3000. Emails are printed in the terminal instead of being sent.

## Show a preview on Vercel

For the client to approve the site before it goes on AWS. Import the GitHub repository at https://vercel.com/new, or run `npx vercel --prod` in this folder. No settings or environment variables are needed.

- If the project is connected to GitHub, set the production branch under Settings, Environments, Production. Share the production address: Vercel asks visitors of other deployments to sign in.
- The forms store and send nothing there. Their button writes an email to the team in the visitor's own email app, and the privacy page says so.
- No cookie banner shows, because the preview loads no advertising or analytics tools.
- Search engines are told to stay away.

`next.config.ts` detects Vercel by itself. The AWS build is not affected.

## Put it on AWS

You need the AWS CLI, signed in to the account that will own the site (`aws sts get-caller-identity` should work).

1. Copy `deploy.config.example.json` to `deploy.config.json` and set `notifyEmail`, the address that receives new leads.
2. Run `npm run deploy`. The first time takes several minutes. Run the same command for every later update.
3. AWS sends two confirmation emails to `notifyEmail`: one for lead emails, one for alarms. Open both links.
4. In the AWS console, open Amazon SES in the same region and request production access. Until AWS approves it, SES only writes to confirmed addresses: the team gets every enquiry, but visitors get no confirmation and each attempt raises an alarm.

| Setting | Meaning |
| --- | --- |
| `stackName`, `region` | Name and location of everything on AWS. `ap-south-1` is Mumbai. Do not change them after the first deploy. |
| `notifyEmail` | Receives every enquiry, and the alarms. |
| `senderEmail` | Optional. A From address on a domain verified in Amazon SES. Recommended: mail sent from a Gmail address through SES often lands in spam. |
| `domainNames`, `certificateArn` | Optional custom domain, and its ACM certificate, which must be created in `us-east-1`. The first name is the main address, and the others redirect to it. |
| `metaPixelId` | Optional Meta Pixel (dataset) id from Events Manager. It turns on the cookie banner. |
| `metaDomainVerification` | Optional. The `content` value of the meta tag that Meta gives you to verify the domain. |
| `googleAnalyticsId` | Optional Google Analytics 4 id, `G-...`. It loads only after a visitor accepts cookies. |

Search engines are told to stay away until `domainNames` is set.

Addresses from the previous vanaprastha.life website, such as `/blog/...` and `/vanaprastha/namma-clinic`, redirect to the matching new pages.

## Meta ads

- The Pixel loads only after a visitor presses Accept. It then reports page views, and a `Lead` event when an enquiry has been accepted.
- Google Analytics works the same way, with a `generate_lead` event.
- Put UTM tags on the ad links, for example `/members?utm_source=facebook&utm_campaign=launch`. They appear in the enquiry email, whatever the visitor chose about cookies.
- Before running ads, fill in `BUSINESS` in `src/content/site.ts`, and have `src/content/legal.ts` (privacy, cookies, terms) checked by a lawyer. Update `LEGAL_UPDATED` when the text changes.
- When someone asks for their details to be deleted, delete the enquiry email and the item in the DynamoDB leads table.

## How it works

```
visitor -> CloudFront -> S3            images, scripts, styles
                      -> API Gateway -> Lambda (Next.js) -> SES        emails to the team and the visitor
                                                         -> DynamoDB   backup copy of each lead
```

- Public pages are prerendered and cached by CloudFront. `/api` is never cached.
- Each enquiry is emailed to `notifyEmail`, and replying writes to the visitor if they left an email address. They also get a short confirmation.
- A copy of each enquiry goes to the leads table, which you can read in the AWS console under DynamoDB. If an email or a copy fails, an alarm is sent. The visitor is asked to try again only if both fail.
- The forms are protected by a hidden field that only bots fill in, a limit of 20 enquiries an hour from one internet address, one confirmation a day to one email address, and an overall limit in API Gateway. The Lambda function only answers CloudFront.
- The leads table has deletion protection and 35 days of point-in-time recovery. Deleting the stack keeps the table.

| Path | Contents |
| --- | --- |
| `src/content` | All text and lists shown on the public pages |
| `src/components` | Interface |
| `photos` | Original photos, logos and videos. Run `npm run photos` after adding or changing one: it makes the WebP copies in `public/img` that visitors load |
| `src/lib` | Lead rules, shared by browser and server |
| `src/server` | Email and the backup copy |
| `lambda/handler.mjs` | Connects API Gateway to the Next.js server |
| `infra/template.yaml` | Everything that exists on AWS |

## Checks

```
npm run lint
npm run typecheck
npm test
npm run package && npm run e2e
```

`npm run e2e` drives a browser against the packaged build, through the same Lambda handler that runs on AWS. GitHub Actions runs all of these on every pull request. To include Firefox and Safari, run `npx playwright install firefox webkit` once, then set `ALL_BROWSERS=1`.

## Before launch

- Set `domainNames` to the vanaprastha.life address, and share only that one. The Vercel address is for review.
- Send one real enquiry from the live site, with an email address. Check that it reaches the team, and that the confirmation reaches the visitor.
- Read the privacy and cookie pages on the live site. They name Meta and Google only when their ids are set.
- Play the four concept tours on a real Android phone.
- The article "Why we chose this land" is offline until its claims are checked. Its address leads to the journal (see `next.config.ts`).

## Looking after the live site

- Alarm emails mean that an enquiry email, its copy, the form or the server failed. The details are in CloudWatch, in the log group of the Lambda function.
- Add an outside uptime check on the home page, for example with UptimeRobot. The alarms cannot see a broken domain or certificate.
- To restore leads, use point-in-time recovery on the DynamoDB table. The website itself is restored by deploying an earlier commit.
- Dependabot proposes updates every month. Merge them when the checks pass, then run `npm run deploy`.
- After connecting the domain, add it to Google Search Console and submit `/sitemap.xml`.
