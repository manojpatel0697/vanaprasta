import { BUSINESS } from '@/content/site';

/** A phone link for a contact list, once a number is filled in. */
export const PhoneItem = ({ label }: { label?: string }) => BUSINESS.phone && <li>{label}<a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phone}</a></li>;

export function WhatsAppButton() {
  if (!BUSINESS.whatsapp) return null;
  const text = encodeURIComponent('Hello, I would like to know more about Vanaprastha.');
  return (
    <a className="wa" href={`https://wa.me/${BUSINESS.whatsapp.replace(/\D/g, '')}?text=${text}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp: chat with us">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm-3 5c.4 0 .6.100.8.500l.7 1.700c.1.300 0 .5-.2.800l-.6.700c.7 1.300 1.800 2.300 3.200 2.900l.8-.9c.2-.2.4-.3.7-.2l1.800.9c.3.100.4.300.4.600 0 1.300-1.100 2.300-2.400 2.300C10.600 16.300 7 12.800 7 9.200 7 8 7.800 7 9 7Z" /></svg>
      <span>WhatsApp</span>
    </a>
  );
}
