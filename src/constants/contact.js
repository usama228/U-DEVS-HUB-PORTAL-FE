/**
 * UDevs contact details: the ONE place for the WhatsApp number.
 * Pages import from here; never type the number in a page.
 *
 *   import { whatsappLink, WHATSAPP_DISPLAY } from '../../../constants/contact';
 *   <a className="btn btn-whatsapp btn-sm" href={whatsappLink('Hello UDevs, I want to ask about VPS.')}
 *      target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a>
 *
 * The number can be overridden per environment with VITE_UDEVS_WHATSAPP_NUMBER in a .env file
 * (international format, digits only, e.g. 923249351851).
 */

// International format for wa.me links (Pakistan code 92, no leading 0, no spaces)
export const WHATSAPP_NUMBER = (
    import.meta.env.VITE_UDEVS_WHATSAPP_NUMBER?.trim() || '923249351851'
).replace(/[^0-9]/g, '');

// How the number is written on screen
export const WHATSAPP_DISPLAY = '0324 9351851';

/** wa.me link, optionally with a pre-filled message */
export const whatsappLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
