# Inquiry form

`src/components/site/InquiryForm.astro`, used on `/contact/` only.

Five questions, the same ones as the practice's Google Form: first name,
last name, email, phone (optional), message. Labels sit above the fields;
name, email and phone pair up two across from 640px.

## How it sends

The site is static, so the form posts straight to the Google Form
(`site.inquiryForm.action`), each control named after its question's entry id
(`site.inquiryForm.fields`). Answers land in the same response sheet as the
standalone form (`site.inquiryFormUrl`).

- With JavaScript: `fetch` in `no-cors` mode, so the visitor stays on the
  page. Google's reply is opaque, so "sent" means the request was answered.
  A network failure, or 15 seconds without a reply, brings up the retry
  message with everything typed still in place. An HTTP error from Google
  cannot be seen and would show the thank-you, which is why the thank-you
  also gives the email address and phone number.
- Without JavaScript: a normal form post, and Google shows its own
  confirmation page.
- Validation is the browser's own (`required`, `type="email"`), plus a check
  that an answer is not only spaces, which Google rejects.

## Spam

The form has one honeypot: a "Website" field hidden off-screen, away from
assistive technology and the tab order (`data-inquiry-trap`). If it has a value
at submit, the page shows the same thank-you and does not call Google. It only
covers submissions that go through the page's script: the no-JavaScript post and
a bot posting straight to `formResponse` both bypass it. A stronger check
(Cloudflare Turnstile behind a Pages Function) would have to happen on a server.

Do not post into a hidden frame instead: Chrome fires `load` on a failed
navigation too, so a blocked request looked like a success (found while
building, Dec 2026).

## Changing the Google Form

Adding, removing or reordering a question means editing the form, then
updating the entry ids in `src/config/site.ts`. A question made required in
Google but left out here fails every submission, with an error the page
cannot see.

**Security policy.** `public/_headers` allows `https://docs.google.com` in
`connect-src` for this request. A different endpoint origin has to be added
there too, or the browser blocks every submission. `astro preview` does not
apply `_headers`, so check the deployed site after changing either.

## Moving to a form service

If Google stops accepting these posts, or the reply has to be readable,
point `site.inquiryForm.action` at a form service and change the `fetch` to
a normal CORS request so the status can be read.

## Styling

Card: `rounded-card`, `bg-surface`, `border-border`. Fields: `rounded-tile`,
`border-field-border`, fill `bg-bg`. `field-border` is a role added for this
form, because `border` is 1.3:1 against the card, too faint to show where a
field ends (measured in `color.md`). Required mark: an `accent` asterisk.
Send button: the accent pill, as on the consent banner.
