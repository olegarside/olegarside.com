// Tracking configuration. Container IDs are public (they appear in every page's source), so they live in Git.
// PUBLIC_GTM_ID / PUBLIC_SGTM_URL in the build environment override these values; set PUBLIC_GTM_ID=off to ship without tracking.
const env = import.meta.env;

/** Google Tag Manager web container. */
export const gtmId = (env.PUBLIC_GTM_ID ?? 'GTM-WLGBFVL6').trim();

/**
 * Server-side GTM (tagging server) on a first-party subdomain, e.g. 'https://sgtm.olegarside.com'.
 * When set, gtm.js is loaded from there (needs the "Google Tag Manager: Web Container" client in the server container).
 * The GA4 tag in the web container sends hits to this URL via its server_container_url setting.
 */
export const sgtmUrl = (env.PUBLIC_SGTM_URL ?? 'https://data.olegarside.com').trim().replace(/\/+$/, '');

/**
 * Tag serving path of the "Google Tag Manager: Web Container" client in the server container (Google tag gateway).
 * With a path, gtm.js is loaded from `${sgtmUrl}${sgtmPath}/` (no id parameter), as in Google's snippet.
 */
// '/gwygl3cW2VfGQ' returned 400 for dependent scripts on 2026-12-03, so the default stays empty.
export const sgtmPath = (env.PUBLIC_SGTM_PATH ?? '').trim().replace(/\/+$/, '');

export const trackingOn = /^GTM-[A-Z0-9]+$/.test(gtmId);
