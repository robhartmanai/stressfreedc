# CSORT — Founding Intern Batch 01

Basic launch page for **stressfreedc.org**: students apply to join CSORT's first
intern class (8 seats), complete a $139 Founding Member Call, and compete for
the Founder's Cup as the founding member who raises the most money for CSORT.

## Live

- GitHub Pages: `https://robhartmanai.github.io/stressfreedc/`
- Custom domain: `https://stressfreedc.org` (requires the DNS records below)

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content, application form, FAQ |
| `styles.css` | Visual system and responsive layout |
| `app.js` | Form submission and payment-link configuration |

## Configure before sharing widely

Open `app.js` and check the four values at the top:

1. **`FORM_ENDPOINT`** — the OpenApps form endpoint. Applications are stored
   on the form and can be read with a private owner key. The standalone form
   is `https://forms-free.openapps.xyz/f/Asss99Uyvrq8FzumaVqY`.
2. **`PAYMENT_LINK`** — paste your Stripe or PayPal payment link for the $139
   Founding Member Call. While empty, the success screen offers
   "Request your payment link" (a mailto to `ORG_EMAIL`).
3. **`ORG_EMAIL`** — the mailbox the fallback link uses (`hello@stressfreedc.org`
   by default). Set up that address or change this value.
4. **`SEATS_TAKEN`** — increment after each completed $139 payment. At `8`, the
   form switches to a "batch full" state. This is currently manual; it is not
   tied to the payment processor yet.

### Viewing responses

The application is stored by OpenApps, not emailed automatically. The form
creation response included a private owner key and a results URL with that key
in the fragment. Keep both private; they are the only way to read or change the
responses.

I'm holding the private owner key for this deployment. Ask me to pull new
applications and I'll return them as a list or CSV. The public form link is
fine to share with students; it does not expose the owner key.

### Standalone form

If JavaScript is unavailable, the page links to the same application as a
standalone form: `https://forms-free.openapps.xyz/f/Asss99Uyvrq8FzumaVqY`.

### $139 payment link (Stripe example)

1. Stripe Dashboard → **Payment Links** → **Create**.
2. Product: one-time, **$139**, named something like "CSORT Founding Member Call".
3. After payment, redirect to `https://stressfreedc.org/#apply` (or a dedicated
   thank-you page).
4. Copy the payment link into `PAYMENT_LINK` in `app.js`, commit, and push.
5. Add a webhook (e.g. `checkout.session.completed`) if you want the seat
   counter to update automatically.

This page does **not** collect card numbers. Payment happens on the processor's
hosted page.

## DNS for `stressfreedc.org`

The domain is registered through Spaceship and currently has no web records.
Point it at GitHub Pages:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `robhartmanai.github.io` |

Then in the repository: **Settings → Pages → Custom domain** →
`stressfreedc.org` → Save. GitHub may show a TXT verification record; add it if
prompted. DNS can take minutes to a few hours.

## Important note on the 8-seat cap

The page closes at 8 only when `SEATS_TAKEN` is set to 8. For fully automatic
cap enforcement, connect Stripe (or another processor) webhooks to increment
the counter and prevent the ninth payment. Until then, monitor payments and
update `SEATS_TAKEN`.

## Legal / privacy

The form collects name, email, school, level, phone (optional), and a free-text
answer. It is intended to run the intern program and the fundraising contest.
Do not use it for any other purpose without updating the privacy note on the
page. Add formal Terms and Privacy Policy pages before taking payments at
scale if required in your jurisdiction.
