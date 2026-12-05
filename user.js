// SorinSage Firefox baseline
// Privacy-focused without excessive hardening

// Tracking Protection
user_pref("browser.contentblocking.category", "strict");

// HTTPS-Only Mode
user_pref("dom.security.https_only_mode", true);

// Privacy Protections
user_pref("privacy.globalprivacycontrol.enabled", true);
user_pref("privacy.fingerprintingProtection", true);
user_pref("privacy.query_stripping.enabled", true);

// DNS-over-HTTPS (Cloudflare via Mozilla)
user_pref("network.trr.mode", 3);
user_pref("network.trr.uri", "https://mozilla.cloudflare-dns.com/dns-query");

// Network Privacy
user_pref("network.dns.disablePrefetch", true);
user_pref("network.prefetch-next", false);

// Password Handling
user_pref("signon.rememberSignons", false);
