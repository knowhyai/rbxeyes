// Astro derives SITE from astro.config.mjs for every page and static endpoint.
export const SITE_URL = new URL(import.meta.env.SITE).origin;
export const SITE_NAME = 'rbxeyes';
export const SITE_LANG = 'en';
