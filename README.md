# Lekha · Bachat Buddy

**Sarvam Year-End Hackathon 2026 · Save More Money**

[Judge walkthrough](https://lekha.ranjeetrdhumal.workers.dev/judge) · [Next month, Goa · 90s film](https://lekha.ranjeetrdhumal.workers.dev/assets/lekha-judges.mp4?v=20) · [Buddy’s Hindi reply](https://lekha.ranjeetrdhumal.workers.dev/listen) · [60-second story](https://lekha.ranjeetrdhumal.workers.dev/demo#guide) · [Try the demo](https://lekha.ranjeetrdhumal.workers.dev/demo) · [Set a goal](https://lekha.ranjeetrdhumal.workers.dev/onboarding) · [Watch the earlier iPhone walkthrough](https://lekha.ranjeetrdhumal.workers.dev/assets/stranger-test-cp3.mp4)

Would you take a ₹320 cab or a ₹40 bus? The bus leaves ₹280 in your pocket. By evening you might have spent it. Lekha helps you compare the choice, decide how much to keep, and check later whether you still have it.

The illustrated goal changes as you make progress. Bachat Buddy can answer in your language. A trip, emergency fund, home, education fund and phone each have their own artwork.

## Try it in a minute

1. Open the demo without signing up. Choose a fresh demo for the ₹4,750 Goa example. A returning browser can show a different total.
2. Open **Ask Buddy** and type “₹320 cab vs ₹40 bus”. Try “₹50 bus vs ₹50 metro” as a control. The difference should be ₹280 in the first case and ₹0 in the second.
3. Choose the bus and review the amount. In the set-aside flow, log the decision and simulate setting aside ₹250. The Goa hut unlocks at ₹5,000. If the feature is off, the original confirmation flow records the amount you confirm directly.
4. Try a personal goal separately. A new emergency fund starts at ₹0 with a first milestone of ₹6,250. Keep sample entries in the demo.

<p>
  <img src="worker/public/assets/judge-ask.jpg" width="23%" alt="Hindi comparison" />
  <img src="worker/public/assets/judge-voice.jpg" width="23%" alt="Marathi sample review" />
  <img src="worker/public/assets/judge-receipt.jpg" width="23%" alt="Goa progress after the simulated contribution" />
  <img src="worker/public/assets/judge-held.jpg" width="23%" alt="Next-day rehearsal" />
</p>

## Talk or type

From [Talk to Buddy](https://lekha.ranjeetrdhumal.workers.dev/demo#talk) or Ask Buddy, try each of these separately.

- “I paid my EMI of ₹10,000 today” opens an editable outflow. Confirm to log it. It never reduces the outstanding principal automatically.
- “Budget, salary 60k, rent 15k, EMI 10k, essentials 20k, goal 8k” leaves ₹7,000 in a fresh demo. Save the plan on this device. The existing EMI uses the same allocation. Monthly totals include completed active entries across the full IST month, even outside the recent activity list.
- “Home loan ₹30 lakh at 8.5%, EMI ₹30,000, prepay ₹3,000 monthly” fills a read-only scenario. Check date, terms and fees before calculating.

The monthly trail marks confirmed entries, a saved plan and a successful loan preview separately. Trail checks never generate XP or savings. Voice and loan review are available to personal profiles too. Only demo profiles use the separate set-aside ledger in production. The preview Worker enables that ledger for both.

## Three things to try

- **[Where did ₹280 go?](https://lekha.ranjeetrdhumal.workers.dev/demo#guide)** Choose the bus. Set aside ₹250, take ₹50 back and see ₹200 left. This is a separate illustrated rehearsal that never touches your account. Switch to Ask Buddy at the end to try your own numbers.
- **[Money Time Machine](https://lekha.ranjeetrdhumal.workers.dev/demo#time)** Enter ₹5,000 and compare a ₹2,000 alternative at ₹200/day. With a goal still in progress, a purchase from that budget delays the date by 25 days versus 10. The calendar uses IST, a constant pace from tomorrow, whole days and no interest. Pausing an item adds a 48-hour wishlist entry, never a saving.
- **[Weekly film](https://lekha.ranjeetrdhumal.workers.dev/demo#film)** Play a private recap. Narrate requests voice synthesis for aggregate copy only. Save film records one playback in supported browsers. Amounts start hidden, even in the voice script. A skipped check-in is unknown. The check-in percentage refers to the whole goal at the time of the check, while the weekly net change covers Monday to Sunday.

## Before a purchase

[Try the seller challenge](https://lekha.ranjeetrdhumal.workers.dev/demo#afford). Ask “Can I afford a ₹35,000 phone before my EMI?” Start with cash on hand and subtract only unpaid bills, remaining goal contributions, daily essentials until payday and a separate reserve. The editable example leaves ₹15,000 today and adds ₹22,000 of disposable cash on payday. A ₹12,000 alternative leaves ₹3,000 today. Compare, pause for 48 hours or practise replying to the seller. The forecast marks the first day below the reserve and goal, even if the gap disappears on payday. Bills can share one date or split across two. The practice seller uses optional Bulbul audio. After transcription, local rules remember the quote and fees, counter up to a simulated 15% discount, offer a cheaper option when available, or respect a refusal. This is a practice rule, not a market price estimate. A practice flower adds neither XP nor rupees.

[Take the timed phone test](https://lekha.ranjeetrdhumal.workers.dev/demo#trial). Find the shortfall, respond to the seller, and identify the balance impact. Nothing is sent automatically. Volunteers can share their elapsed time, answer and feedback themselves.

## Evidence and limits

Run `cd worker && npm test` on Node 24. The suite has 109 regression tests plus a reproducible [text benchmark](worker/scripts/benchmark.mjs). Use `npm run benchmark -- --json` for individual inputs and outcomes. The generated set scored **500/500** on currency-marked fare pairs across ten Indian languages and **30/30** on bus, lunch and hypothetical cab drafts in English, Hindi and Marathi. The first run failed all ten Hindi drafts because the cab was compared to lunch. Matching a single completed expense in the same category corrected that case.

These controlled templates exercise numeral handling, reversed order, equal and zero fares, mixed-language trip totals and hypothetical amounts. They do not measure open-ended speech recognition, real-world savings or independent user completion. A device pilot should record only aggregate consented data, including unaided task completion, time, device, language and where participants got stuck. No bank data is needed.

## What to test

- **Today** puts your goal, the next milestone and Ask Buddy first. The calculator passes the selected target to a two-step setup. The language setting controls Buddy’s responses. The interface is primarily English.
- **Activity** shows goal history and recent confirmed entries. For an example in Marathi, try “आज बसला चाळीस रुपये आणि जेवणाला दीडशे रुपये खर्च केले. कॅब घेतली असती तर तीनशे वीस रुपये लागले असते.” Review the ₹40 bus and ₹150 lunch. Only ₹190 was spent. The cab is hypothetical.
- **Goals** distinguishes spending less from amounts reported as set aside. Editing a comparison cannot reverse money already recorded in the separate ledger. A later check-in asks what remains. The weekly share card hides amounts by default. Explore previews the five milestones for the active goal.
- **Plan** also offers Savings Detective. Load the sample bill and choose a seven-day challenge. This browser-only matcher groups known charges and makes no prediction of savings. Only the checklist is retained locally. The loan calculator compares repayment scenarios, including a one-time extra payment or monthly extras. Loan estimates assume the dates, fees and rates entered. Scenarios do not change your actual ledger or unlock rewards.

No bank connection is required. Lekha cannot move money or verify a bank balance. Even a personal contribution is self-reported. Use sample information for this hackathon build. The open demo uses a separate browser key. Personal goals require sign-in. The server derives the owner from a seven-day session. Older guest records remain separate and cannot be claimed with a browser key. Email ownership verification and password recovery are pending. Monthly plans and practice progress live in the browser. Avoid entering account numbers, passwords, PINs or real statements.

## How Sarvam fits

| User action | Integration | Code |
| --- | --- | --- |
| Speak or type a decision | Saaras for speech, Sarvam 105B for replies, Mayura / Sarvam Translate for language support and Bulbul for playback | [Sarvam client](worker/src/sarvam.js), [Buddy](worker/src/buddy.js) |
| Review expenses | Speech transcription, optional model assistance and deterministic validation before confirmation | [Voice parser](worker/src/voiceParser.js) |
| Inspect a sample bill or search earlier records | Document AI parsing, Prism scoring, Token Factory embeddings and chat | [Worker routes](worker/src/index.js) |
| Explore developer integrations | Dictate jobs, Voice Agents specification and tool handlers, Content Studio voice and dubbing routes, Cowork MCP | [Studio integrations](worker/src/sarvam-studio.js) |

The last two rows include supporting API features. Some require a signed-in account or provider entitlements. The Voice Agents specification requires separate provisioning. A local test pass does not establish a live provider response. The typed path works without microphone permission. Voice and generated responses may send the supplied audio or text to Sarvam. Check the live indicator before attributing a response to a model.

## Run locally

Use Node.js 24 and npm. The tests use the built-in SQLite adapter and run without cloud credentials.

```sh
git clone https://github.com/ranjeetds/lekha.git
cd lekha/worker
npm run check
npm run check:safety
npm test
```

For a local preview with an isolated D1 database, use Wrangler 4. The core demo flow creates its Buddy tables on demand. The preview configuration enables the separate ledger, voice entries and loan estimates. Leave out the optional key for local deterministic tests. For live AI requests, put a development key in an untracked worker/.dev.vars file under SARVAM_API_KEY. Never commit it.

```sh
npx wrangler@4 d1 migrations apply lekha-preview-db --local --config wrangler.preview.toml
npx wrangler@4 dev --local --config wrangler.preview.toml
```

Open the local URL printed by Wrangler and append /demo. Try /onboarding in a separate browser profile. For mobile speech testing use HTTPS and grant the microphone only when recording. Verify on a physical iPhone and Android device before release.

## Operations

- [Production configuration](worker/wrangler.toml) and [preview configuration](worker/wrangler.preview.toml) use distinct databases. Forks must supply their own bindings and secrets. Run the safety check before a preview deployment.
- Apply only forward migrations from worker/migrations. The rollback SQL is deliberately separate. Do not run it as part of setup.
- The flags SET_ASIDE_V2, VOICE_ENTRIES_V1 and LOAN_PREVIEW_V1 govern the extended flows. Test existing accounts and legacy balances before changing rollout settings. Keep real transfers disabled.
- [Acceptance tests](worker/tests/lekha-acceptance.test.mjs) cover plans, hypothetical fares, write failures, protected reserves, demo isolation, goal handoff, weekly privacy and navigation. [Loan calculations](worker/src/loanEngine.js) and [set-aside accounting](worker/src/setAside.js) run in the Worker.

## Pricing during beta

The [pricing page](https://lekha.ranjeetrdhumal.workers.dev/pricing) shows proposed post-beta rates. The optional waitlist records interest only. The judge walkthrough stays free and requires no account. No checkout, paid trial, billing or transfer is activated.

See `worker/public/offers.mjs` for the immutable regional offers in minor currency units. Resolve reservations using `reservedQuote(row)` with the stored ID, plan and billing cycle. The original untagged IDs retain India's founding rates. New IDs include the v2 region. Honor the original reservation for existing members, including when the same email later joins another list. Preserve each previous offer when adding another version. Family is quoted only in India.
