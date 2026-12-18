# Handoff: landing page rethink (marketing, copy, look)

Status: principles drafted with the owner, nothing built. **No code changes until the owner approves a plan** (owner asked: "don't edit code, principles first"). Use the antialgorithm skill for any copy, naming or visual choice in this work (owner asked). Delete this file when the new page ships and its decisions live in `docs/brand.md`, `docs/design-guide.md` and `docs/ux-principles.md`.

## Why

The owner's partner says the CTAs are worded wrong ("pick a plan" as the first ask) and the language feels "too cheap". The partner's alternative was academic prose, which also missed. Target, in the owner's words: "relatable high level, Oxford level, like an education service and content". The owner is open to new copy and even rebranding from the bottom up.

## Facts from the owner (2026-12-18)

- **Goal of the page:** paid sign-ups.
- **Numbers:** none. No analytics, no funnel data.
- **Buyers:** students are minors; some have a credit card, many don't. The page must work for the student (reader) and the parent (payer).
- **Audience:** grades 10-12, 4 and 5 units equally. Which student type (fear of failing / aiming at 90+ / switching from a tutor) is unknown.
- **Future:** other languages; Arabic speakers have no app like this today (an opening, not in scope now).
- **Traffic:** social media, and Emil (the teacher partner) telling people. Mostly phones.
- **Free first step:** possible.
- **Plan to push now:** the group plan.
- **Launch price:** off; the site charges regular prices. Owner now wants a launch price for urgency, after the numbers are worked out (below).
- **Next exam:** they want to catch the winter sitting.
- **COBE:** not live yet.
- **Proof:** they have pilot students/quotes and can get photos and video of Emil.
- **Competition:** "not out there yet"; reputation is the gap.
- **Positioning:** both "private-tutor teaching at a fraction of the price" and "our method".
- **Promises:** never promise what can't be upheld (no grade promises).
- **Emil:** "מרצה ומכשיר מורים לאנגלית" means he teaches people how to be English teachers. Use exactly that; never stretch it to "trains teachers for the Bagrut".
- **Capacity:** Emil is the only teacher, users are unlimited, group size not decided.

## Blockers found (tell the owner before any copy work ships)

1. **Paid checkout is not wired.** `startPayment` (`front/src/lib/server/payments.ts`) returns null and `/api/checkout` answers 503 for paid orders (`docs/handoffs/payments.md`, `launch.md` item 3). A launch-price push or any "buy now" campaign can't convert until a payment provider is live.
2. **Group capacity vs. "small group".** One teacher plus unlimited users breaks the current "קבוצה קטנה" promise and makes the group plan (the one they want to push) the bottleneck. A decision is needed before copy (see "Capacity").
3. **No measurement.** Goal = paid sign-ups, but no numbers. Analytics needs a privacy-policy line (`docs/policies.md`, `launch.md` item 5) and a CSP origin (`vite.config.ts`).
4. **Inconsistency:** the landing page shows COBE and the parents' monthly report as "בקרוב", while `/plans` sells COBE as an add-on and COBE isn't live.

## Current page (audit)

Section order in `front/src/routes/(site)/+page.svelte`: hero (café photo + phone) -> exam (real conditions) -> methods (4 cards) -> handwriting scan -> founder (Emil + weekly lesson) -> price vs. tutor -> progress -> learn anywhere -> COBE (soon) -> parents -> final. Copy: `site.home` in `front/src/lib/i18n/locales/he.ts`. Motto in `docs/brand.md`.

CTAs: all six go to `/plans`.

| Section | Text | Problem |
|---|---|---|
| Hero | לבחירת מסלול | Asks a cold visitor to buy first |
| Exam | הבחינה כבר מרגישה מוכרת | A statement, not an action; opens a price page |
| Anywhere | תרגלו כבר כאן ועכשיו | Promises practice now, lands on a paywall (worst) |
| Price | למסלולים ולמחירים | OK |
| Final | התחילו עכשיו | Start what? |

Other problems:

- **No free step:** the only way in is to pay; the 7-day refund is the only safety net.
- **No proof:** the score charts are sample data, there are no quotes, and Emil appears fifth, with initials instead of a photo.
- **Motto vs. product:** the motto "מורה פרטי לאנגלית משלכם" promises a private tutor, but the product is an app plus a group lesson.
- **Two readers mixed:** the hero talks to the student, while the price and parents sections talk to the payer.
- **Repetition:** "בקצב שלכם" and "less than a third of a tutor" each appear 2-3 times; 11 sections should become about 7.
- **Reads cheap:** sales words (בשבריר מהמחיר, התחילו עכשיו), weight-900 headings everywhere, stock golden-hour café photo, many animated cards.

## Principles (draft 2, not yet approved)

1. **Message match.** Visitors arrive from Emil's and social posts, so the hero continues that conversation: Emil's real face/voice first, not a stock photo.
2. **Authority from facts, not adjectives.** Every claim names a module, a question type, a method step, a number or Emil. Short sentences, no exclamation marks, no mirrored slogans ("לא רק X, אלא Y"). Explain like a lecturer (the reason, then the step), never "the secret / the trick".
3. **Two readers, one page.** The page talks to the student. One self-contained parents block covers money, privacy and the refund. Every price line is readable by a parent in five seconds. A student without a card can hand the page off to a parent.
4. **Each button promises exactly what the next screen gives.** Three button kinds only:
   - **Paid**, e.g. "להצטרף לקבוצה של אמיל";
   - **Free step**, e.g. "לבדיקת רמה בחינם", once it exists;
   - **Parent handoff**, e.g. "לשלוח להורים בוואטסאפ".

   Never "התחילו עכשיו" / "לבחירת מסלול" as a first ask.
5. **Promise the process, never the grade.** "Every week Emil goes over what you got wrong" is fine; "+20 points" is not. Sample data is either labeled as a sample or replaced with real data. Nothing "coming soon" on a page whose goal is paid sign-ups.
6. **Proof before persuasion.** Real students (first name, grade, units, grade before and after) and one short video of Emil.
7. **A real reason to act now.** The winter exam date and a launch price (founding seats, below). Never a countdown that resets.
8. **The person sells the page; the method carries the brand.** Emil leads the landing page; the brand has to survive more teachers and Arabic. Motto directions, each a different kind:
   - **Method (recommended):** "לראות את הבחינה כמו מי שבודק אותה".
   - **Person:** "הקבוצה של ד״ר הלון" (doesn't scale).
   - **Safe:** keep the current motto (the mismatch stays).
9. **Every section answers one buyer question, or it goes:** What is it? Does it work? Who teaches? How much? Is it safe? Why now?
10. **Measure before testing copy.** Track at least: CTA clicks -> /plans -> checkout start -> purchase.

## Tone and look (proposed, owner to choose)

**Tone in one sentence:** the precision of the Bagrut rubric, said in the plain words of a teacher sitting next to you.

Before and after:

- "לא רק מה לענות, אלא איך לחשוב" -> "שאלה על כוונת הכותב לא נפתרת בתרגום. היא נפתרת במילה אחת שמסמנים בטקסט."
- "איכות של מורה פרטי, בשבריר מהמחיר" -> "שיעור פרטי בשבוע: כ־600 ₪ בחודש. הקבוצה של אמיל עם האפליקציה: 179 ₪."

Avoid the "Oxford" defaults: navy, gold, crest, cream parchment, Latin serif. They read foreign and snobby to the student.

Look, two directions:

- **A. The method's own marks (recommended).**
  - The brand's visual signature is what the reading method does (`.claude/skills/solve-reading-exam`: skim, key word, prove, answer): a circled key word, an underlined proof line, a short margin note, drawn in sage over real English exam passages. Emil's whiteboard art already circles "so" (`founder.call.board`), so the seed exists.
  - Real photos/video of Emil replace the café stock photo.
  - Headings drop from 900 to a firm bold.
  - Fewer animated loops, more white space.
  - Why: the look *is* the product, so no competitor can copy it without copying the method.
- **B. Literary (the safe premium option).**
  - A Hebrew book serif for headings (e.g. Frank Ruhl Libre, Google Fonts; `fonts.gstatic.com` is reachable but the CSP needs the origin), with Heebo body text.
  - Leans on Emil's PhD in English literature.
  - It's the expected move and pulls toward the partner's academic prose.

**Colors:** keep sage. The whole app is built on its tokens (`front/src/routes/layout.css`, `docs/design-guide.md`), and color isn't what reads cheap. Change sage's role: it becomes the marking pen on real exam text instead of soft-panel fills. Text near-black. Use the gold accent and pastel fills less.

Note: `docs/ux-principles.md` asks for motion on every screen. If the owner picks the calmer look, the landing page's "every section moves" rule in `design-guide.md` needs an owner decision.

## Capacity (decide before copy)

- **Now:** cap the seats. Max group size × the groups Emil runs a week = seats. When full, new people join a waiting list and the solo plan stays open. "Few seats left" is then honest.
- **Later:** Emil trains English teachers, so teachers he trains run more groups using his method ("every group teacher is trained by Dr. Halon"). This is a future line, not for the page today.

## Launch price: numbers

Prices come from `front/src/lib/plans.ts`, VAT included. Group = app part + teacher part. The `launch` list cuts only the teacher part, to 80 ₪ on every cycle. `PRICING = 'regular'`; `LAUNCH_END` = 2026-12-31. The `/plans` launch copy hard-codes "31.12" (`plans.launchTitle`, `launchLine`, FAQ).

| Group plan, per month | Regular | Launch |
|---|---|---|
| Monthly | 179 (49 + 130) | 129 (49 + 80) |
| 3 months | 159/month, 477 total | 119/month, 357 total |
| 6 months | 149/month, 894 total | 114/month, 684 total |
| Private tutor (`TUTOR_HOUR` × 4) | 600 | 600 |

Emil's income per lesson hour = (teacher part / 4 lessons) × students in the group. Regular monthly = 32.5 ₪ a student per lesson; launch = 20 ₪.

| Students in a group | 4 | 6 | 8 | 10 |
|---|---|---|---|---|
| Regular, ₪ an hour | 130 | 195 | 260 | 325 |
| Launch, ₪ an hour | 80 | 120 | 160 | 200 |

These are before VAT and card fees (net roughly 15-20% lower). The page anchors a private hour at 150 ₪. At the launch price Emil matches it only at about 8 students, which is no longer "small".

**Recommendation:** the discount cuts exactly the scarce part (Emil's hours), so run it as **founding seats**: the launch price for the first X seats (X = groups × group size), plus an end date as a backstop. I'd end it on 31.1, after the winter exam, not 31.12 (13 days away, and nothing is measured). The price stays locked for the period bought (already the rule in `/plans` copy).

Still needed from the owner: group size to promise, Emil's groups per week, and Emil's minimum per lesson hour. Switching price lists is the `PRICING` constant plus the date in the copy and `LAUNCH_END`; changing the launch amount is `GROUP_TEACHER.launch`.

## Exam dates (verify before publishing)

**Winter 2027, written English:** sources disagree. The latest report says 20-21 Jan 2027 (E on the 20th, G on the 21st); others say 18-19 Jan. Confirm with the Ministry of Education or a school.

**Summer:** about 31 May-2 Jun 2027; second sitting about 6-7 Jul 2027.

Implication: winter is about one month away, which suits a separate "last 4 weeks" message, probably for students retaking to improve a grade (owner to decide). Summer is the main season, with about 5 months of runway, which suits the 3- and 6-month plans.

Sources:

- https://teacher-ai.co.il/bagrut/exam-dates
- https://www.high-q.co.il/%D7%91%D7%92%D7%A8%D7%95%D7%AA/%D7%9E%D7%95%D7%A2%D7%93%D7%99%D7%9D-%D7%95%D7%94%D7%A8%D7%A9%D7%9E%D7%94/
- https://www.kipa.co.il/%D7%97%D7%93%D7%A9%D7%95%D7%AA/%D7%97%D7%99%D7%A0%D7%95%D7%9A/1226394-0/
- https://www.safotsheli.co.il/bagrut-english/dates

## Free step: level check (proposed, owner said "can be")

Why this over a free graded essay: zero AI cost (it scales to unlimited users), it reuses existing closed questions, and it gives a parent-readable result, which is how the no-credit-card student reaches the payer.

Flow:

1. "לבדיקת רמה בחינם" starts it at once, with no sign-up.
2. The student picks a grade (10-12) and 4 or 5 units.
3. About 12 minutes, closed questions only, three short parts that mirror the exam:
   - words from the program's word bank;
   - one short reading passage with the exam's real question types;
   - linking words and grammar in context.
4. Result per skill (words, reading, language) and the two things to fix first. **No predicted Bagrut grade** (principle 5). Example: "Reading: you lose points on questions about the writer's intent. Words: 60% of the list is known."
5. Three ways forward from the result:
   - **Join:** how the group works on these gaps, with the price and the refund.
   - **Save the result:** by email, to keep it and get a short plan. This becomes the follow-up list (Resend).
   - **Send to a parent:** a WhatsApp message with the result, the price, the 7-day refund and a link.
6. The parent opens a page that leads with the child's result, then the price and how to pay.

Needs before building:

- **Minors' emails:** privacy policy and sign-up consent must cover collecting a minor's email.
- **Parent pays for a child's account:** checkout needs a change, because today the payer must be signed in to the account being paid for.
- **Size:** a medium feature, so a plain pseudo-code plan and owner approval first (AGENTS.md).

## Proposed page structure (draft, not approved)

Each section maps to one buyer question:

1. **Hero (who / what):**
   - Emil photo/video and the headline;
   - one line on what it is;
   - the paid button (join the group) with price and the founding-seat deadline;
   - the free level check as the second button;
   - the refund line.
2. **Proof (does it work):** real students' quotes and before/after grades.
3. **The method (how):** reading (start from the question, key word, prove), writing (plan before writing; handwriting scan), words (spaced repetition), feedback, all shown as the method's marks on real text. This merges today's methods, scan and anywhere sections.
4. **Exams in real conditions + progress (does it work, for me):** merges the exam and progress sections. The current hero line "לגשת לבגרות אחרי שכבר עברתם אותה" is the best line on the page today; it can title this section.
5. **The weekly group + price vs. tutor (who teaches, how much):** merges founder and price; uses numbers, not adjectives.
6. **For parents (is it safe):** billing reminder, cancel any time, privacy, refund, plus the "send to a parent" handoff.
7. **Why now + close:** winter/summer exam timing, founding seats, a short FAQ, the final button.

Drop until live: the COBE section and the "בקרוב" parents report.

## Hero headline options (draft)

- **A. Person, message match (recommended):** built on "מרצה ומכשיר מורים לאנגלית", e.g. "ד״ר אמיל הלון מלמד מורים לאנגלית. עכשיו הוא מלמד אתכם לבגרות." Check the exact claim with Emil.
- **B. Exam familiarity:** keep "לגשת לבגרות אחרי שכבר עברתם אותה" (better as the exam section's title).
- **C. Insight:** "בבחינה באנגלית לא צריך להבין כל מילה. צריך לדעת איפה לחפש." Also a social-ad hook.

## Open decisions (owner)

1. Group size, Emil's weekly groups, and his minimum per lesson hour. These set the founding seats and the launch amount.
2. Launch end date: 31.12 or 31.1. Note blocker 1: no paid checkout yet.
3. Look A (the method's marks) or B (literary).
4. Motto direction (method / person / keep).
5. Approve the level check as the free step.
6. Run a separate "last 4 weeks before winter" message, or focus on summer only?
7. Approve the 10 principles, then the page structure above.
8. Send: student quotes (name, grade, units, before/after grades), Emil photos and a short video.

## Next steps (in order)

1. Owner answers the open decisions; update this file.
2. Write the approved principles into `docs/brand.md` (voice, motto) and `docs/design-guide.md` (look), present-state only.
3. Plain pseudo-code plan for the new page (flows, sections, conditions, an example), then owner approval.
4. Copy pass in `he.ts` (Hebrew only), using the antialgorithm skill. Student-facing UI: frontend-design and ui-ux-pro-max skills, then `docs/ux-principles.md` and the ui-review skill.
5. Separately, each with its own plan: payment provider (`payments.md`), the level check, parent-pays checkout, analytics (privacy-policy line + CSP).
