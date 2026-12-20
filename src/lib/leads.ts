import { z } from 'zod';
import { AGE_GROUPS, DESIGN_LIMIT, LAND_ANSWERS, LEAD_MODES, MOVE_TIMES, REASON_LIMIT, TIERS, normaliseEmail, normalisePhone } from './lead-fields';

// Control characters become spaces, so a value can never add its own lines to the team's email.
const line = (max: number) =>
  z.string().transform((v) => v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max));
const optionalLine = (max: number) => line(max).transform((v) => v || undefined).optional();
// An unanswered or unknown choice is dropped. It must never cost us the lead.
const choice = <const T extends readonly [string, ...string[]]>(values: T) =>
  z.enum(values).optional().catch(undefined);

export const leadInputSchema = z
  .object({
    mode: z.enum(LEAD_MODES),
    name: line(120).refine((v) => v.length > 0, 'Please fill this in.'),
    phone: z.string().transform((v, ctx) => {
      const phone = normalisePhone(v);
      if (phone) return phone;
      ctx.addIssue({ code: 'custom', message: 'Enter a 10-digit mobile number.' });
      return z.NEVER;
    }),
    // Optional, and the phone number is enough to reply, so a bad address is dropped.
    email: z.string().transform((v) => normaliseEmail(v) ?? undefined).optional().catch(undefined),
    city: optionalLine(120),
    age: choice(AGE_GROUPS),
    when: choice(MOVE_TIMES),
    tier: choice(TIERS),
    land: choice(LAND_ANSWERS),
    // In the visitor's own words, so too long or odd an answer is cut or dropped, never refused.
    reason: optionalLine(REASON_LIMIT).catch(undefined),
    // What the visitor designed in the Farm Studio and the Home Studio.
    farm: optionalLine(DESIGN_LIMIT).catch(undefined),
    home: optionalLine(DESIGN_LIMIT).catch(undefined),
    consent: z.literal(true, 'Please agree to be contacted.'),
    page: optionalLine(100),
    utm_source: optionalLine(300),
    utm_medium: optionalLine(300),
    utm_campaign: optionalLine(300),
    utm_content: optionalLine(300),
    utm_term: optionalLine(300),
    fbclid: optionalLine(300),
  })
  // Keep only the answers to questions that were on screen for this kind of enquiry.
  .transform((lead) =>
    lead.mode === 'member' ? { ...lead, tier: undefined, land: undefined } : { ...lead, age: undefined, when: undefined },
  );

export type LeadInput = z.output<typeof leadInputSchema>;

export type Lead = LeadInput & { id: string; created_at: string };
