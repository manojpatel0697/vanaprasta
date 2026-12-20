import { describe, expect, it } from 'vitest';
import { DEFAULT_HOME, HOME_EXTRAS, everyPlant, farmText, homeText } from '@/content/studio';
import { normaliseEmail, normalisePhone } from '@/lib/lead-fields';
import { leadInputSchema } from '@/lib/leads';

describe('normalisePhone', () => {
  it.each(['9876543210', '98765 43210', '+91 98765-43210', '919876543210', '09876543210'])('accepts %s', (v) => {
    expect(normalisePhone(v)).toBe('+919876543210');
  });
  it.each(['', '12345', '98765432101234', 'abcdefghij'])('rejects "%s"', (v) => {
    expect(normalisePhone(v)).toBeNull();
  });
});

describe('normaliseEmail', () => {
  it.each(['asha@example.com', ' Asha.Rao+home@mail.example.co.in '])('accepts "%s"', (v) => {
    expect(normaliseEmail(v)).toBe(v.trim());
  });
  it.each(['', 'asha', 'asha@', 'asha@example', 'a b@example.com', 'a@example.com, b@example.com', 'a@example.com\nBcc: b@example.com', '<a@example.com>'])('rejects %j', (v) => {
    expect(normaliseEmail(v)).toBeNull();
  });
});

describe('leadInputSchema', () => {
  const valid = { mode: 'member', name: ' Asha Rao ', phone: '98765 43210', consent: true };

  it('cleans the values', () => {
    expect(leadInputSchema.parse({ ...valid, city: 'Mysuru' })).toMatchObject({ name: 'Asha Rao', phone: '+919876543210', city: 'Mysuru' });
  });
  it('works without a city, which is not needed to reply', () => {
    expect(leadInputSchema.parse(valid).city).toBeUndefined();
  });
  it('keeps only the answers that belong to the enquiry type', () => {
    const answers = { age: '45 to 54', when: 'Within a year', tier: 'Project partnership', land: 'Yes' };
    const member = leadInputSchema.parse({ ...valid, ...answers });
    expect([member.age, member.when, member.tier, member.land]).toEqual(['45 to 54', 'Within a year', undefined, undefined]);
    const dev = leadInputSchema.parse({ ...valid, ...answers, mode: 'dev' });
    expect([dev.age, dev.when, dev.tier, dev.land]).toEqual([undefined, undefined, 'Project partnership', 'Yes']);
  });
  it('keeps a good email address and drops a bad one', () => {
    expect(leadInputSchema.parse({ ...valid, email: 'asha@example.com' }).email).toBe('asha@example.com');
    for (const email of ['', 'asha@', 5]) expect(leadInputSchema.parse({ ...valid, email })).toMatchObject({ name: 'Asha Rao', email: undefined });
  });
  it('never loses a lead over an unanswered or unknown choice', () => {
    expect(leadInputSchema.parse({ ...valid, age: '', when: 'Never' })).toMatchObject({ name: 'Asha Rao' });
  });
  it('keeps the reason for either kind of enquiry, on one line and cut to length', () => {
    for (const mode of ['member', 'dev']) expect(leadInputSchema.parse({ ...valid, mode, reason: 'The farm\r\nMobile: 1' }).reason).toBe('The farm Mobile: 1');
    expect(leadInputSchema.parse({ ...valid, reason: 'a'.repeat(600) }).reason).toHaveLength(500);
    expect(leadInputSchema.parse({ ...valid, reason: 5 }).reason).toBeUndefined();
  });
  it('keeps a studio design whole, even with everything chosen', () => {
    const farm = farmText('g40', everyPlant('g40'));
    const home = homeText('g40', { ...DEFAULT_HOME, extras: HOME_EXTRAS.map(({ name }) => name) });
    expect(leadInputSchema.parse({ ...valid, farm, home })).toMatchObject({ farm, home });
    expect(leadInputSchema.parse({ ...valid, farm: 5 }).farm).toBeUndefined();
  });
  it('drops fields it does not know', () => {
    expect(leadInputSchema.parse({ ...valid, status: 'converted', id: 'x' })).not.toHaveProperty('status');
  });
  it('flattens line breaks, so nobody can add lines to the team email', () => {
    expect(leadInputSchema.parse({ ...valid, name: 'Asha\r\nMobile: 1' }).name).toBe('Asha Mobile: 1');
  });
  it.each([{ name: '  ' }, { phone: '123' }, { mode: 'other' }, { name: undefined }, { consent: undefined }, { consent: false }, { name: { a: 1 } }])('rejects %o', (bad) => {
    expect(leadInputSchema.safeParse({ ...valid, ...bad }).success).toBe(false);
  });
});
