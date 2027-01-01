// Site-wide contact constants. Reference these instead of hardcoding.
export const PHONE_DISPLAY = '0897 853 219';
export const PHONE_TEL = '+359897853219';
export const PHONE_HREF = `tel:${PHONE_TEL}`;
export const VIBER_URL = 'viber://chat?number=%2B359897853219';
// TODO: replace with a team cal.com link. The current one contains a personal name.
export const BOOKING_URL = 'https://cal.com/tihomir-paunov-9sigpg/безплатен-30-минутен-разговор';
// The cal.com embed wants the path only (no origin). Kept in sync with BOOKING_URL.
export const CAL_LINK = BOOKING_URL.replace(/^https?:\/\/cal\.com\//, '');
export const EMAIL = 'growth@riddle-marketing.com';
// TODO: set the lead-form endpoint (e.g. a Google Apps Script web app URL).
// The form on /kontakt/ stays hidden while this is empty.
export const FORM_ENDPOINT = '';
// Service area, not a physical address (per owner decision: no address).
export const SERVICE_AREA = 'Работим в цяла България, онлайн и на място.';
// TODO: set Riddle Marketing's own Google Business Profile URL.
// The footer link stays hidden while this is empty.
export const GBP_URL = '';
