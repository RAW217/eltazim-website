// Set to true once the app is published; swaps "join waitlist" for store buttons.
export const APP_LIVE = false;

// TODO: replace with the real store links when the app is live.
export const STORE_LINKS = { appStore: '#', googlePlay: '#' };

// TODO: real contact details.
export const CONTACT = {
  email: 'hello@eltazim.example',
  whatsapp: 'https://wa.me/968XXXXXXXX',
  instagram: 'https://instagram.com/',
  tiktok: 'https://tiktok.com/',
};

// Form endpoint (Web3Forms). Public access key — set PUBLIC_WEB3FORMS_KEY in .env
export const WEB3FORMS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '';
