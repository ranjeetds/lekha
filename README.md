# Lekha · Bachat Buddy

**Sarvam Year-End Hackathon 2026 · Save More Money**

[Try the demo](https://lekha.ranjeetrdhumal.workers.dev/demo) · [Set a goal](https://lekha.ranjeetrdhumal.workers.dev/onboarding) · [Watch the earlier iPhone walkthrough](https://lekha.ranjeetrdhumal.workers.dev/assets/stranger-test-cp3.mp4)

Would you take a ₹320 cab or a ₹40 bus? The bus leaves ₹280 in your pocket. By evening you might have spent it. Lekha helps you compare the choice, decide how much to keep, and check later whether you still have it.

The illustrated goal changes as you make progress. Bachat Buddy can answer in your language. A trip, emergency fund, home, education fund and phone each have their own artwork.

## Try it in a minute

1. Open the demo without signing up. Choose a fresh demo for the ₹4,750 Goa example. A returning browser can show a different total.
2. Open **Ask Buddy** and type “₹320 cab vs ₹40 bus”. Try “₹50 bus vs ₹50 metro” as a control. The difference should be ₹280 in the first case and ₹0 in the second.
3. Choose the bus and review the amount. In the set-aside flow, log the decision and simulate setting aside ₹250. The Goa hut unlocks at ₹5,000. If the feature is off, the original confirmation flow records the amount you confirm directly.
4. Try a personal goal separately. A new emergency fund starts at ₹0 with a first milestone of ₹6,250. Keep sample entries in the demo.

<p>
  <img src="docs/screenshots/buddy-live-home.png" width="23%" alt="Earlier Goa home screen" />
  <img src="docs/screenshots/buddy-live-ask.png" width="23%" alt="Buddy spending comparison" />
  <img src="docs/screenshots/buddy-live-celebration.png" width="23%" alt="Beach hut milestone" />
  <img src="docs/screenshots/buddy-live-island.png" width="23%" alt="Island progress" />
</p>

The images and recording capture earlier builds. The code below describes the current repository. The public Worker is deployed separately. The production configuration enables the new ledger, voice entry review and loan estimator for explicit demo sessions. Personal profiles retain their original accounting until a separate migration. In the preview Worker all three features are enabled.

## What to test in the preview

- **Today** puts your goal, the next milestone and Ask Buddy first. The calculator passes the selected target to a two-step setup. The language setting controls Buddy’s responses. The interface is primarily English.
- **Activity** shows goal history and recent confirmed entries. For an example in Marathi, try “आज बसला चाळीस रुपये आणि जेवणाला दीडशे रुपये खर्च केले. कॅब घेतली असती तर तीनशे वीस रुपये लागले असते.” Review the ₹40 bus and ₹150 lunch. Only ₹190 was spent. The cab is hypothetical.
- **Goals** distinguishes spending less from amounts reported as set aside. Editing a comparison cannot reverse money already recorded in the separate ledger. A later check-in asks what remains. The weekly share card hides amounts by default.
- **Plan** compares repayment scenarios, including a one-time extra payment or monthly extras. Loan estimates assume the dates, fees and rates entered. Scenarios do not change your actual ledger or unlock rewards.

No bank connection is required. Lekha cannot move money or verify a bank balance. Even a personal contribution is self-reported. Use sample information for this hackathon build. Guest history is associated with a browser key and can become inaccessible after clearing site data. Avoid entering account numbers, passwords, PINs or real statements.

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

For a local preview with an isolated D1 database, use Wrangler 4. The core guest flow creates its Buddy tables on demand. The preview configuration enables the separate ledger, voice entries and loan estimates. Leave out the optional key for local deterministic tests. For live AI requests, put a development key in an untracked worker/.dev.vars file under SARVAM_API_KEY. Never commit it.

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
