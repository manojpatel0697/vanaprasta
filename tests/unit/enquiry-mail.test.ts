import { describe, expect, it } from 'vitest';
import { CONTACT_EMAIL } from '@/content/site';
import { enquiryMail } from '@/lib/enquiry-mail';

describe('the email that the preview writes', () => {
  it('holds the answers that were given, and nothing else', () => {
    const link = new URL(enquiryMail({ name: ' Asha Rao ', phone: '98765 43210', city: '', vp_check: 'x', consent: 'on', reason: 'Trees & soil' }, 'Wants to live here'));
    expect(link.pathname).toBe(CONTACT_EMAIL);
    expect(link.searchParams.get('subject')).toBe('Vanaprastha enquiry');
    expect(link.searchParams.get('body')).toBe('Wants to live here\r\nName: Asha Rao\r\nMobile: 98765 43210\r\nWhat draws me: Trees & soil');
  });
  it('stays short enough for email apps, and is never cut inside a character', () => {
    const link = enquiryMail({ name: 'Asha', reason: 'ತೋಟ 🌱 '.repeat(80) }, 'Wants to live here');
    expect(link.length).toBeLessThanOrEqual(1900);
    expect(() => decodeURIComponent(link)).not.toThrow();
  });
});
