# Vanaprastha

The Vanaprastha website: the public pages, and enquiry forms that email the team and confirm to the visitor. Built with Next.js and TypeScript. It runs on one Amazon Lightsail server and sends email with Amazon SES.

## Run it on your computer

Needs Node.js 24. No AWS account is needed.

```
npm install
npm run dev
```

Open http://localhost:3000. Emails are printed in the terminal instead of being sent.

## Put it on AWS Lightsail

Do these steps once. They need the AWS account that will own the site, and access to the DNS settings of the domain. Use the Mumbai region (`ap-south-1`) for both services.

### 1. Email, with Amazon SES

1. In Amazon SES, under Identities, create an identity for the domain `vanaprastha.life`. Add the three DKIM records it shows to the domain's DNS.
2. Add a DMARC record to the DNS, if there is none: a TXT record named `_dmarc` with the value `v=DMARC1; p=none;`.
3. Request production access. Until AWS approves it, SES only writes to addresses you have verified. Verify the team's address as a second identity, so you can test before that.
4. In IAM, create a user without console access, for example `vanaprastha-email`. Give it `infra/ses-policy.json` as an inline policy, which only allows sending from `enquiries@vanaprastha.life`. If you use another sender address, change it there too. Then create an access key for it. Keep the key out of emails, chats and this repository.

### 2. The server

1. In Lightsail, create a Linux instance with Ubuntu 24.04 (OS only). Choose the plan with 2 GB of memory. 1 GB also works, but updates take longer.
2. Attach a static IP address to it.
3. Under Networking, allow HTTP (80) and HTTPS (443). Limit SSH (22) to the Lightsail browser terminal and your own address.
4. Under Snapshots, turn on automatic snapshots. This is the backup: AWS keeps the last seven days.
5. Open the browser terminal and run:

```
sudo git clone https://github.com/manojpatel0697/vanaprasta /srv/vanaprastha/repo
sudo bash /srv/vanaprastha/repo/infra/setup.sh
sudo nano /etc/vanaprastha.env
sudo vanaprastha update
```

Leave `DOMAIN` empty at first, and open the site by its IP address. Send a test enquiry.

### 3. The domain

1. In the DNS settings, point two A records at the static IP address: `vanaprastha.life` and `www.vanaprastha.life`. Leave the MX records as they are.
2. Set `DOMAIN=vanaprastha.life` in `/etc/vanaprastha.env` and run `sudo vanaprastha update`. The HTTPS certificate is fetched and renewed by itself, and `www` and `http` redirect to the main address.

Search engines are told to stay away until `DOMAIN` is set. Addresses from the previous vanaprastha.life website, such as `/blog/...` and `/vanaprastha/namma-clinic`, redirect to the matching new pages.

### Settings in /etc/vanaprastha.env

| Setting | Meaning |
| --- | --- |
| `DOMAIN` | The main address, without `https://` or `www`. |
| `NOTIFY_EMAIL` | Receives every enquiry. |
| `SENDER_EMAIL` | The From address, on the domain verified in SES. |
| `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | The SES region, and the key that may only send email. |
| `META_PIXEL_ID` | Optional Meta Pixel (dataset) id from Events Manager. It turns on the cookie banner. |
| `GOOGLE_ANALYTICS_ID` | Optional Google Analytics 4 id, `G-...`. It turns on the cookie banner. |
| `META_DOMAIN_VERIFICATION` | Optional. The `content` value of the meta tag that Meta gives you to verify the domain. |

## Looking after the live site

| Command on the server | What it does |
| --- | --- |
| `sudo vanaprastha update` | Puts the latest `main` branch live. If the new version does not start, the earlier one returns. |
| `sudo vanaprastha leads` | Shows the saved copies of enquiries. `"emailed":false` marks one that the team never received by email. |
| `sudo vanaprastha forget 9876543210` | Deletes the saved enquiries with that mobile number, when someone asks. Delete the enquiry email as well. |
| `sudo vanaprastha logs` | Shows the errors of the last seven days. They contain no personal details. |

- **Uptime:** add `https://vanaprastha.life/api/health` to a monitor such as UptimeRobot. It alerts you when the site is down, when the certificate has expired, and when the latest enquiry could not be emailed.
- **Backups:** to go back, create a new instance from a Lightsail snapshot and move the static IP address to it. The website itself is in this repository.
- **Security updates** of the server install themselves every night. It may restart at 3 am Indian time.
- **Code updates:** Dependabot proposes them every month. Merge them when the checks pass, then run `sudo vanaprastha update`.

## Before launch

- Send one real enquiry from the live site, with an email address. Check that it reaches the team, and that the confirmation reaches the visitor and not the spam folder.
- Add `phone` and `whatsapp` to `BUSINESS` in `src/content/site.ts`. The call links and the WhatsApp button appear by themselves.
- Have `src/content/legal.ts` (privacy, cookies, terms) checked by a lawyer. Update `LEGAL_UPDATED` when the text changes.
- Add the domain to Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
- Play the four concept tours on a real Android phone and a real iPhone.
- The article "Why we chose this land" is offline until its claims are checked. Its address leads to the journal (see `next.config.ts`).

## Meta ads and analytics

- The Pixel loads only after a visitor presses Accept. It then reports page views, and a `Lead` event when an enquiry has been accepted.
- Google Analytics works the same way, with a `generate_lead` event.
- Put UTM tags on the ad links, for example `/members?utm_source=facebook&utm_campaign=launch`. They appear in the enquiry email, whatever the visitor chose about cookies.

## How it works

```
visitor -> Caddy (HTTPS) -> Next.js -> Amazon SES                           emails to the team and the visitor
                                    -> /var/lib/vanaprastha/leads.jsonl     copy of each enquiry
```

- All pages are prepared when the site is built. Only the form and the health check do work on the server.
- Each enquiry is emailed to `NOTIFY_EMAIL`, and replying writes to the visitor if they left an email address. They also get a short confirmation.
- The visitor is asked to try again only if both the email and the copy fail.
- The forms are protected by a hidden field that only bots fill in, a limit of 20 enquiries an hour from one internet address and 300 an hour in all, and one confirmation a day to one email address.
- The website runs as a user that can write only to its own data folder. It is built by another user, which can read neither the settings nor the enquiries.
- `/robots.txt`, `/sitemap.xml` and `/llms.txt` describe the site to search engines and AI assistants. Each page also carries schema.org data (`src/components/site/StructuredData.tsx`).

| Path | Contents |
| --- | --- |
| `src/content` | All text and lists shown on the public pages |
| `src/components` | Interface |
| `photos` | Original photos, logos and videos. Run `npm run photos` after adding or changing one: it makes the copies in `public/img` that visitors load |
| `src/lib` | Lead rules, shared by browser and server |
| `src/server` | Email, the copy of each enquiry, and the limits |
| `infra` | Everything that runs on the server |

## Checks

```
npm run lint
npm run typecheck
npm test
npm run package -- --test && npm run e2e
```

`npm run e2e` drives a browser against the packaged build. GitHub Actions runs all of these on every pull request. To include Firefox and Safari, run `npx playwright install firefox webkit` once, then set `ALL_BROWSERS=1`.
