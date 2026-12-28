// Immutable early-access cohorts. Keep original prices available for existing reservations.
// Values are in minor currency units. These are display quotes, never payment instructions.
const founder = {currency:"INR", plus:[9900,79900], family:[19900,149900]};
const v2 = {
  IN: {currency:"INR", plus:[19900,149900], family:[34900,299900]},
  US: {currency:"USD", plus:[799,5999]},
  GB: {currency:"GBP", plus:[699,4999]}
};
export function quote(region, plan, cycle, version="v2") {
  if (!Object.hasOwn(v2,region) || !["monthly","annual"].includes(cycle)) return null;
  const market = version==="v1" && region==="IN" ? founder : version==="v2" ? v2[region] : null;
  if (!market || !["free","family","plus"].includes(plan)) return null;
  const prices = plan==="free" ? [0,0] : market[plan];
  if (!prices) return null;
  const [monthly,annual] = prices;
  return {region,plan,cycle,version,currency:market.currency,monthly,annual,
    amount:cycle==="annual" ? annual : monthly,
    saving:monthly ? Math.floor(100*(monthly*12-annual)/(monthly*12)) : 0};
}
export function display(amount,currency) {
  const symbol = {INR:"₹",USD:"$",GBP:"£"}[currency];
  const digits = amount && (currency!=="INR" || amount%100) ? 2 : 0;
  return symbol+(amount/100).toLocaleString("en-IN",{minimumFractionDigits:digits,maximumFractionDigits:digits});
}
// An earlier reservation stays valid even if someone submits another preference.
export function reservedQuote({id,plan,billing_cycle}) {
  const tag = /^wlt_v2_(IN|GB|US)_/.exec(id);
  if (tag) return quote(tag[1],plan,billing_cycle);
  if (/^wlt_[a-f0-9]{32}$/.test(id)) return quote("IN",plan,billing_cycle,"v1");
  return null;
}
