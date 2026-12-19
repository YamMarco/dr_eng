# Policies: legal and billing

`/privacy`, `/terms`, `/accessibility`: copy in i18n `legal` (`he.ts`), rendered by `$lib/site/LegalPage.svelte`, linked from the footer, settings (accessibility) and sign-up consent. Final without a lawyer. Plain Hebrew a 16-18 student can read. Bump `legal.updated` on every change; material changes need notice before they apply. New services fall under "עדכונים ומשוב" (privacy) and "שינויים בשירות" (terms).

## Facts the texts must match

- **Stored (Supabase, Ireland):** account (email, password hash, `terms_accepted_at`, `marketing_consent_at` only if opted in); `progress`; `orders`, `coupons` (no card data); `push_subscriptions` (endpoint + hour); `llm_usage` (daily counts).
- **Feedback reports:** not stored; emailed via Resend to support@, forwarded to Gmail by ImprovMX: text, URL, screen, viewport, language, browser, email, account id, pre-ticked screenshot (can show answers). Kept while needed, deleted on request.
- **Sent to AI (OpenAI GPT only; Vercel AI Gateway, OpenAI API fallback; providers set in `llmModels.ts`):** written answers (`/api/grade`), handwriting photos (`/api/ocr`), COBE recordings (`/api/speak`, `/api/cobe/grade`: transcribed, the transcript graded, the audio heard for delivery). The COBE chat (`/api/chat-speak`) has no model yet. No user ids; API data is not used for training; OpenAI keeps data per its terms. COBE attempts keep transcript + feedback, never audio. Another AI provider needs a policy update first.
- **Device only:** lesson-practice recordings (IndexedDB), settings, theme, language.
- **YouTube:** COBE Part C clips are YouTube embeds (`youtube-nocookie.com`, no cookies until played; listed with the providers on /privacy).
- **COBE exam recordings:** every take on the device (IndexedDB) until submit or sign-out; the latest take per set in the private `cobe-audio` bucket (server-only access) so another device can continue; all audio deleted once the exam is graded, its time runs out unsubmitted, or the account is deleted.
- **Third parties:** Supabase, Vercel, OpenAI, Google (team Gmail), browser push, Resend, ImprovMX, Cloudflare Turnstile, Sentry (EU, account id only), Daily (lesson video; a user-id hash and the typed name), WhatsApp (external group). No ads. Texts promise only what we control; a provider's own handling is "לפי התנאים שלהם" plus its link (`links` in a legal section). New provider: add it with its link.
- **Rights:** delete account in settings (`/api/account` DELETE: see `docs/platform.md` "Settings > account"; orders stay for tax records, said so). Export on email request.
- **Other:** no DPO; liability capped at 12 months' payments; courts: Haifa district; teacher lessons are group only.

## Accessibility

Contact: role + support@ only. Listed as not accessible: COBE speaking (alternative on request). Keep true: focus ring everywhere (global `:focus-visible`; negative offset in clipped scroll containers), `mdInline` sets `lang` per run, lesson clips have captions (uploaded COBE clips: optional for now, covered by the COBE listing), the AI chat has a transcript. Contrast not listed by choice; the statement claims AA. Measured: sage `brand` on white 6.1:1 (white on `brand` the same), `muted` on white 4.8:1, `muted` on canvas 4.5:1, `muted` on `brand-soft` 4.2:1 - below 4.5:1 for small text, re-check where it is used.

## Billing

Code: `docs/platform.md` "Plans, checkout, access".

Terms "מסלולים ותשלום" and "ביטול והחזר כספי"; rule in `$lib/refund.ts`. Payment-provider work: `docs/handoffs/payments.md`.
- Seller: Yam's עוסק פטור; no VAT, prices final, receipts (קבלה). Track revenue against the ceiling (accountant); above it VAT comes out of the same prices.
- **Products:** the app plan and COBE are separate subscriptions, each with its own dates, renewal and cancel, also when bought together (one payment). COBE costs less while an app plan runs.
- **Auto-renewal:** each `paid` subscription renews until cancelled; `pack3`/`pack6` renew as the same offer's monthly at the regular price (`renewalOf`); COBE at the full price once the app plan has ended. No stop at the exam date. Coupons discount the first payment only; a free (100% coupon) order never renews. Sign-up consent to the terms covers it; no extra tick.
- **Reminder:** email per subscription 7 days before its period ends (product, amount, date, link to settings). No forgot-to-cancel refund.
- **Cancel:** any time in settings, per subscription or all at once; no further charges for it, access to the end of its paid period. Plans and checkout state the renewal, its price and how to cancel.
- **Refunds:** first-ever purchase within 7 days: everything, no fee, no teacher lessons deducted (`GUARANTEE` line, on). First-ever = no earlier paid order with the same email or the same card, on any account; otherwise the 14-day rule applies. Every place that shows the 7-day line says "first purchase" next to it. Within 14 days: everything minus the fee and teacher lessons held. After: unstarted months at the price paid per month, minus the fee; a started month or a monthly plan: nothing. Renewal charges: nothing. No discount clawback.
- Fee: 5% of the price paid or ₪100, the lower. Refund is on the full price, also with installments.
- Installments: plans of 3+ months, up to one a month, interest-free (provider must allow `maxPayments`).

## Open (owner)

- DPAs: Supabase, Vercel, Resend, Cloudflare. ImprovMX has DPAs on paid plans only (free stores no content, metadata 7 days).
- Register the business before payments; name the owner in "מי אנחנו" (privacy + terms).
- Group lessons: one a week; a missed one is lost (terms say so). Open: what the student gets when the teacher cancels.
- Analytics: name the provider in the privacy list when installed.
- Marketing email, before the first one: restore the unticked opt-in (`updates` saves `marketing_consent_at`), send only to opted-in users, one-click unsubscribe, record removals (no in-app toggle).
