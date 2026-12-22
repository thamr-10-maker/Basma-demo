/* نظام بسمة · الربط بقاعدة البيانات
   Paste the two values from Supabase → Project Settings → API between the quotes.
   Both are public values and are safe to keep in this file.
   NEVER paste the "secret" or "service_role" key here.
   While both are empty, the app runs as the demo with sample data. */
window.BASMA_CONFIG = {
  url: 'https://urqrygisftmmjnnznlzr.supabase.co',   // Project URL, looks like  https://abcdefgh.supabase.co
  key: 'sb_publishable_kg7T879O6gaBiKUQ5DyL2w_g3iFmK0m',   // Publishable key (older projects call it "anon public")
};
const LIVE = !!(window.BASMA_CONFIG.url && window.BASMA_CONFIG.key);
