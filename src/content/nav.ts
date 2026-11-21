import type { NavLink } from './types';

// Numero WhatsApp centralizzato (placeholder)
export const WHATSAPP_NUMBER = '+39 000 000 0000';

// Messaggio WhatsApp precompilato
export const WHATSAPP_MESSAGE = 'Ciao! Sono interessato a conoscere di più su LEVEL UP!';

// Link di navigazione
export const NAV_LINKS: NavLink[] = [
  { label: 'Come funziona', href: '#come-funziona' },
  { label: 'Pacchetti', href: '#pacchetti' },
  { label: 'FAQ', href: '#faq' },
];

// Costruisci URL WhatsApp con numero e messaggio
export const getWhatsAppUrl = (message?: string): string => {
  const baseUrl = 'https://wa.me';
  const cleanNumber = WHATSAPP_NUMBER.replace(/\s+/g, '');
  const msg = encodeURIComponent(message || WHATSAPP_MESSAGE);
  return `${baseUrl}/${cleanNumber}?text=${msg}`;
};
