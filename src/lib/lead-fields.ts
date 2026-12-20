// Used by the form in the browser. The server's full check is in leads.ts.
export const LEAD_MODES = ['member', 'dev'] as const;
export const AGE_GROUPS = ['Under 35', '35 to 44', '45 to 54', '55 to 64', '65 or above', 'Asking for a parent or relative'] as const;
export const MOVE_TIMES = ['Within a year', 'In one to three years', 'Just exploring'] as const;
export const TIERS = ['Adopt the concept', 'License the know-how', 'Project partnership', 'Not sure yet'] as const;
export const LAND_ANSWERS = ['Yes', 'Not yet'] as const;

export const REASON_LIMIT = 500;
/** Room for a design with everything chosen. */
export const DESIGN_LIMIT = 1200;

export type LeadMode = (typeof LEAD_MODES)[number];

export const MODE_LABELS: Record<LeadMode, string> = { member: 'Wants to live here', dev: 'Wants to build one' };
/** Returns an Indian mobile number as +91XXXXXXXXXX, or null when it is not a 10-digit number. */
export function normalisePhone(value: string): string | null {
  let digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits.length === 10 ? `+91${digits}` : null;
}

/** A trimmed address, or null when it is not one. Deliberately stricter than the email standard. */
export function normaliseEmail(value: string): string | null {
  const email = value.trim();
  return email.length <= 254 && /^[a-z0-9._%+'-]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(email) ? email : null;
}
