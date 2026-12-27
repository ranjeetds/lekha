/** Independent preview feature flags. Default ON when unset so the preview branch is demoable. */

function flagOn(raw, defaultOn = true) {
  if (raw === undefined || raw === null || raw === "") return defaultOn;
  const v = String(raw).trim().toLowerCase();
  if (["0", "false", "off", "no"].includes(v)) return false;
  if (["1", "true", "on", "yes"].includes(v)) return true;
  return defaultOn;
}

export function isVoiceEntriesEnabled(env = {}) {
  return flagOn(env.FEATURE_VOICE_ENTRIES, true);
}

export function isLoanScenariosEnabled(env = {}) {
  return flagOn(env.FEATURE_LOAN_SCENARIOS, true);
}

export function featureFlagPayload(env = {}) {
  return {
    voice_entries: isVoiceEntriesEnabled(env),
    loan_scenarios: isLoanScenariosEnabled(env),
  };
}
