THE SETU HOUSE
Local website | 28 December 2026

START ON WINDOWS

1. Right-click the ZIP, choose Extract All and open the extracted folder.
   Keep all the files together in a folder you can write to.
2. If needed, install Node.js 24 or newer from https://nodejs.org/.
3. Double-click Start-Website.bat. A terminal opens and starts your browser.
   If the browser does not open, use the Website address in the terminal.
   The usual address is http://127.0.0.1:3000/.
4. Keep the terminal open while using the site. Press Ctrl+C to stop it.

The website runs on this laptop only. You can use it offline once Node.js
is installed. No npm install, cloud account, Docker or database setup is
required. The terminal shows the actual address if port 3000 is busy.

MAC, LINUX OR WINDOWS TERMINAL

Open a terminal in this folder, next to this README, and run

    node start.mjs

Open the Website address printed in the terminal. If you see a Node.js
warning about experimental SQLite support and the address is displayed,
the server has started. To check your Node.js version, run node --version.

ENQUIRIES

Open the Inbox address printed in the terminal, normally
http://127.0.0.1:3000/enquiries. Enter the inbox code from the same window.
The code changes each time you start the server. Sign out when you finish.

The inbox starts empty. Test it by submitting a form on the Contact page.
The local app stores new entries in data/enquiries.sqlite in this folder.
It does not send email, contact a CRM or sync with the hosted website.
ChatGPT sign-in, cloud credentials and hosted enquiries are excluded.

Keep the data folder private. Anyone with direct access to the database
file can read the entries. Stop the site before backing up or moving that
folder. To share the source without submissions, use the original ZIP.
This laptop edition is configured for local use only.

EDITING THE WEBSITE (OPTIONAL)

* website/app/ contains the five pages. The home page is app/page.tsx.
* website/components/site/ contains shared navigation and forms.
* website/lib/site.ts holds public contact details. Update only verified
  details. The optional fields start blank, as on the hosted site.
* website/app/globals.css, website/public/images/ and website/public/fonts/
  are read directly at startup. Restart to load changes.
* local/ contains the laptop server, inbox and React rendering code.
* build/ contains the prebuilt browser and server bundles.
* website/ also includes the original hosted application source from
  version 1. Its hosting project identifier was removed. Its own README
  and development instructions describe the hosted framework.

To rebuild after editing React or TypeScript, run the following commands
in this top-level folder, not inside website/. The first command needs
internet access to fetch development packages.

    npm ci
    npm run build
    npm test
    node start.mjs

The laptop edition reuses the five React pages, assets, form validation
and database schema. It replaces the hosted backend and hosted identity
with a local SQLite database and an inbox code. Changes here stay local.
