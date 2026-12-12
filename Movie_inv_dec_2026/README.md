# Movie invite 💌

A small React + Vite site: envelope → "Would you like to watch a movie with me?" → pick a day and time → confirmation (or "Ok, next time then").

## Run it locally

```
npm install
npm run dev
```

## Set up Formspree (emails you both)

1. Sign up at https://formspree.io and create a new form.
2. Copy the form ID (the part after `/f/` in the endpoint, e.g. `xyzabcd`).
3. Open `src/config.js` and replace `YOUR_FORM_ID` with it.
4. To have the email go to both of you: in the Formspree dashboard open the form →
   **Settings** → **Emails** (target email / linked emails) and add the second address.
   Formspree asks each address to verify itself once before it receives mail.
   Keeping the addresses in Formspree (not in the code) means they never show up in your public GitHub repo.
5. Submit one test from the live site; the first submission may ask you to confirm the form.

Until a form ID is set, the site still works but skips sending the email.

You can change the names and gifs in `src/config.js` too.

## Publish on GitHub Pages

This invite lives in the PEACH PROJECT repo. The workflow at the top level
(`.github/workflows/deploy.yml`) builds every invite folder on each push to `main`.
This one is published at `https://<username>.github.io/<repo-name>/Movie_inv_dec_2026/`.
