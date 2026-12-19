const TAGS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'] as const;
const KEY = 'vp_campaign';

/** Keeps the ad tags for the visit, so a lead sent from any page still carries its source. */
export function rememberCampaign(search: string) {
  const params = new URLSearchParams(search);
  const found = TAGS.flatMap((tag) => (params.get(tag) ? [[tag, params.get(tag)]] : []));
  if (!found.length) return;
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...campaignTags(), ...Object.fromEntries(found) }));
  } catch { /* storage is blocked: the lead is sent without its source */ }
}

export function campaignTags(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}
