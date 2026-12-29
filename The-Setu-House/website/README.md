# The Setu House

Five public-facing pages and one private enquiry inbox, built with React, TypeScript and Vinext. The site runs on a Worker with a D1 database.

## Where to edit

- The home page and main message live in `app/page.tsx`. Page copy for Personal Branding, Client Acquisition, About and Contact lives in the corresponding route folders under `app/`.
- Shared layouts, interactive audience and goal selectors, process steps, navigation and the enquiry form live in `components/site/`. Colour and breakpoint settings are in `app/globals.css`.
- The illustrative scenes in `public/images` were generated for this website. They do not depict actual clients or staff. The site serves DM Sans and Newsreader locally with the licences in `public/fonts`.
- Fill in only verified public details in `publicContact` in `lib/site.ts`. Blank details are omitted. To change domains, update the site origin there, `public/robots.txt` and `public/sitemap.xml` together.
- Enquiry choices and validation live in `lib/enquiry.ts`. The service parameter sets the initial choice. Visitors can change it.

## Operating the inbox

Sign in with the site owner's ChatGPT account and open `/enquiries`. Expand each record to see the message, role, organisation and contact preference. The inbox shows the newest 25 enquiries first and displays times in India Standard Time. The private route checks the authenticated identity on the server against the secret `ENQUIRY_OWNER_EMAIL`. When the owner changes, update the runtime secret and redeploy. Never expose it as a client variable. The hosted sign-in layer supplies the identity headers.

The contact form uses `POST /api/enquiries`. A successful response means the website has recorded the enquiry in D1. Data stays in the enquiries table until removed. A retry uses the same submission identifier. A callback requires a phone number. The endpoint limits repeated requests per email and rejects malformed records.

To mirror enquiries into Airtable, set `AIRTABLE_ACCESS_TOKEN` as a runtime secret. The integration uses base `appZznKgRkf8BXT6O` and table `Enquiry Management CRM` by default; optionally override them with `AIRTABLE_BASE_ID` and `AIRTABLE_TABLE_NAME`. The table must contain fields named `Submission ID`, `Submitted At`, `Name`, `Work Email`, `Phone`, `Company`, `Designation`, `Interest`, `Requirements`, and `Contact Method`.

No external email, calendar or CRM service is configured. The owner follows up from the inbox. For automated alerts, choose a delivery service, verify a sender, supply a destination and store credentials in runtime secrets. Keep any notification separate from accepting the enquiry. Decide how long to retain enquiry data and who handles removal requests before inviting public submissions.

## Release checks

The site starts with owner-only access. Change the audience when ready for public visitors. Verify any custom domain and contact information separately.

- Run `node --test tests/enquiry.test.mjs` with Node 24, then `node_modules/.bin/tsc --noEmit` and the production build.
- The migration in `drizzle/` creates the enquiries table and its indexes. Local preview data and production data are separate. See DEVELOPMENT.md for the framework and local D1 commands.
- Test the service links, audience and process controls, menu keyboard behaviour, contact defaults, invalid inputs, callback and email cases. Use local data for test enquiries.
