# The Setu House

The Setu House website is built with React, TypeScript and Vinext. Production runs on Vercel with Neon Postgres for enquiries.

## Where to edit

- The home page and main message live in `app/page.tsx`. Page copy for Personal Branding, Client Acquisition, About and Contact lives in the corresponding route folders under `app/`.
- Shared layouts, interactive audience and goal selectors, process steps, navigation and the enquiry form live in `components/site/`. Colour and breakpoint settings are in `app/globals.css`.
- The illustrative scenes in `public/images` were generated for this website. They do not depict actual clients or staff. The site serves DM Sans and Newsreader locally with the licences in `public/fonts`.
- Fill in only verified public details in `publicContact` in `lib/site.ts`. Blank details are omitted. To change domains, update the site origin there, `public/robots.txt` and `public/sitemap.xml` together.
- Enquiry choices and validation live in `lib/enquiry.ts`. The service parameter sets the initial choice. Visitors can change it.

## Vercel production setup

The Vercel project uses the `build:vercel` script and Nitro's Vercel output. Set the project to Node.js 26 and use `.vercel/output` as the build output directory.

Create a Neon Postgres database and set `DATABASE_URL` in the Vercel production environment. Apply `drizzle-postgres/0000_initial_vercel_postgres.sql` to create the enquiry and login rate-limit tables.

Set these additional Vercel production variables for the private inbox:

- `ENQUIRY_OWNER_EMAIL`: the owner's sign-in email.
- `ENQUIRY_ADMIN_PASSWORD`: a unique password with at least 12 characters.
- `ENQUIRY_SESSION_SECRET`: a random secret with at least 32 characters. Generate one locally with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"` and add it directly in Vercel; do not commit it.

The inbox login is rate-limited and uses an HTTP-only, signed, eight-hour session cookie. The owner signs in at `/enquiries/login`.

## Operating the inbox

Sign in with the configured owner email and password at `/enquiries/login`, then open `/enquiries`. Expand each record to see the message, role, organisation and contact preference. The inbox shows the newest 25 enquiries first and displays times in India Standard Time. Authentication is validated on the server; passwords and session secrets must only be stored as Vercel environment variables.

The contact form uses `POST /api/enquiries`. A successful response means the website has recorded the enquiry in Neon Postgres. Data stays in the enquiries table until removed. A retry uses the same submission identifier. A callback requires a phone number. The endpoint limits repeated requests per email and rejects malformed records.

To mirror enquiries into Airtable, set `AIRTABLE_ACCESS_TOKEN` as a runtime secret. The integration uses base `appZznKgRkf8BXT6O` and table `Enquiry Management CRM` by default; optionally override them with `AIRTABLE_BASE_ID` and `AIRTABLE_TABLE_NAME`. The table must contain fields named `Submission ID`, `Submitted At`, `Name`, `Work Email`, `Phone`, `Company`, `Designation`, `Interest`, `Requirements`, and `Contact Method`.

No external email, calendar or CRM service is configured. The owner follows up from the inbox. For automated alerts, choose a delivery service, verify a sender, supply a destination and store credentials in runtime secrets. Keep any notification separate from accepting the enquiry. Decide how long to retain enquiry data and who handles removal requests before inviting public submissions.

## Release checks

The site starts with owner-only access. Change the audience when ready for public visitors. Verify any custom domain and contact information separately.

- Run `npm test`, `node_modules/.bin/tsc --noEmit`, and `npm run build:vercel` before publishing.
- `drizzle-postgres/` contains the production PostgreSQL migration. Local development and production databases are separate.
- Test the service links, audience and process controls, menu keyboard behaviour, contact defaults, invalid inputs, callback and email cases. Use local data for test enquiries.
