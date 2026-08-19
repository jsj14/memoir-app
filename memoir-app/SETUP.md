# Setting up the database for Kessy's Story

This turns the app from "saves only in this browser" into "saves permanently, from any device."

## What's in this folder

- `index.html` — the app (unchanged in behavior, now also talks to a server)
- `api/answers.js` — saves/loads text answers to Postgres
- `api/upload.js` — saves audio recordings to Vercel Blob storage
- `package.json` — the two small libraries those functions need
- `schema.sql` — the one database table the app needs

## Steps

1. **Replace the files in your GitHub repo.**
   Upload these files into your `memoirapp` repo (same repo that's already deployed), keeping the folder structure — `api/answers.js` and `api/upload.js` need to stay inside an `api` folder at the root, next to `index.html` and `package.json`. You can drag all of this into the GitHub web uploader at once.

2. **Add a Postgres database.**
   In the Vercel dashboard, open your project → **Storage** tab → **Create Database** → choose **Postgres** (this provisions a free Neon database and automatically connects it to your project — no separate account needed).

3. **Create the table.**
   Still in the Storage tab, open the new database → **Query** (or "SQL Editor"). Paste in the contents of `schema.sql` and run it once. That creates the `answers` table.

4. **Add Blob storage.**
   Back in the Storage tab → **Create Database** (or "Create Store") → choose **Blob**. Connect it to the same project. This is what stores the actual audio recordings.

5. **Redeploy.**
   Once both stores show as "Connected" to your project, trigger a new deployment — either push any small change to the GitHub repo, or use the "Redeploy" button on your latest deployment in Vercel. This step matters: the database and storage connection only becomes available to the app *after* a fresh deploy.

6. **Test it.**
   Open the live site, type or record an answer, hit Save. The pink warning banner at the top should disappear on your next visit, and the answer should still be there if you open the site on your phone or reload it — that's the sign the database is working.

## If something doesn't work

- **Banner still shows "couldn't reach the saved story"** → usually means step 5 was skipped (you edited/added the database but never redeployed), or the table from step 3 wasn't created.
- **Recording saves but text doesn't stick** → check that `schema.sql` actually ran successfully in the Postgres query console (no red error shown there).
- **Nothing uploads at all** → open your browser's dev tools (F12) → Network tab → try saving again → click the failed request to `/api/answers` or `/api/upload` and read the error message; it will usually name the missing piece directly (e.g. "relation answers does not exist" means step 3 wasn't run).

Everything here runs on Vercel's free Hobby tier for a project this size — no card should be required to complete any of these steps.
