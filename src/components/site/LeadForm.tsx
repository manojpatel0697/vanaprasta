'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { CONTACT_EMAIL, PREVIEW } from '@/content/site';
import { DEFAULT_PLOT, farmText, homeText } from '@/content/studio';
import { campaignTags } from '@/lib/campaign';
import { saveDesign, useDesign } from '@/lib/design';
import { enquiryMail } from '@/lib/enquiry-mail';
import { AGE_GROUPS, LAND_ANSWERS, MODE_LABELS, MOVE_TIMES, REASON_LIMIT, TIERS, normaliseEmail, normalisePhone, type LeadMode } from '@/lib/lead-fields';

declare global {
  interface Window { fbq?: (...args: unknown[]) => void; gtag?: (...args: unknown[]) => void }
}

const PHONE_HELP = 'Enter a 10-digit mobile number, for example 98765 43210.';
const EMAIL_HELP = 'Please check this email address.';
const SEND_FAILED = 'We could not send your details. Please check your connection and try again.';
const CONSENT_HELP = 'Please tick this box so that we may contact you.';
const TOO_MANY = 'You have sent several enquiries already. Please try again in an hour, or email us.';
const CHECKED = ['name', 'phone', 'email', 'city'] as const;
type CheckedField = (typeof CHECKED)[number];
type Errors = Partial<Record<CheckedField | 'consent', string>>;

type Props = {
  /** `both` lets the visitor choose, the others are fixed. */
  variant: 'both' | LeadMode;
  title?: string;
  /** The words on the button, when the usual ones do not fit. */
  button?: string;
};

function check(field: CheckedField, value: string): string | undefined {
  if (field === 'phone') return normalisePhone(value) ? undefined : PHONE_HELP;
  if (field === 'email') return !value.trim() || normaliseEmail(value) ? undefined : EMAIL_HELP;
  return value.trim() ? undefined : 'Please fill this in.';
}

/** Returns false when this visitor has sent too many. */
async function send(lead: Record<string, unknown>): Promise<boolean> {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(20_000),
  });
  if (response.status === 429) return false;
  if (!response.ok) throw new Error(`Lead rejected with ${response.status}`);
  return true;
}

let pressing = false;
if (typeof document !== 'undefined') {
  document.addEventListener('mousedown', () => { pressing = true; }, true);
  document.addEventListener('mouseup', () => { pressing = false; }, true);
}

/** Waits for a click in progress to finish: a message appearing now would move what is being clicked. */
function afterPress(action: () => void) {
  if (pressing) document.addEventListener('mouseup', () => setTimeout(action), { once: true });
  else action();
}

export function LeadForm({ variant, title, button }: Props) {
  const id = useId();
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<LeadMode>(variant === 'dev' ? 'dev' : 'member');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'too-many'>('idle');
  const [mail, setMail] = useState<string>(); // used on the preview only

  const design = useDesign();
  const plot = design.plot ?? DEFAULT_PLOT;
  const farm = design.plants && farmText(plot, design.plants);
  const home = design.home && homeText(plot, design.home);

  // Links to the form move focus to its first field once the page has scrolled there.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest('a[href$="#join"]')) return;
      timer = setTimeout(() => {
        const name = document.querySelector<HTMLInputElement>('form.form input[name=name]');
        if (name && name === form.current?.elements.namedItem('name') && name.getBoundingClientRect().top < window.innerHeight) {
          name.focus({ preventScroll: true });
        }
      }, 650);
    };
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('click', onClick); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (status !== 'sent') return;
    thanks.current?.focus({ preventScroll: true });
    const timer = setTimeout(() => router.push('/thanks'), 1200);
    return () => clearTimeout(timer);
  }, [status, router]);

  const setError = (field: keyof Errors, message?: string) => setErrors((e) => ({ ...e, [field]: message }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const fields = CHECKED.filter((field) => field in data);
    const found: Errors = Object.fromEntries(fields.map((field) => [field, check(field, data[field] ?? '')]));
    if (!data.consent) found.consent = CONSENT_HELP;
    setErrors(found);
    const firstBad = [...fields, 'consent' as const].find((field) => found[field]);
    if (firstBad) {
      (e.currentTarget.elements.namedItem(firstBad) as HTMLInputElement).focus();
      return;
    }

    if (PREVIEW) {
      const link = enquiryMail({ ...data, farm, home }, MODE_LABELS[mode]);
      setMail(link);
      window.location.href = link;
      return;
    }

    setStatus('sending');
    try {
      if (!await send({ ...data, consent: true, mode, farm, home, page: window.location.pathname, ...campaignTags() })) {
        setStatus('too-many');
        return;
      }
      window.fbq?.('track', 'Lead', { content_name: window.location.pathname, mode });
      window.gtag?.('event', 'generate_lead', { mode });
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  function textField(field: CheckedField, label: string, props: React.ComponentProps<'input'>) {
    const inputId = `${field}-${id}`;
    return (
      <div className="field">
        <label htmlFor={inputId}>{label}</label>
        <input
          id={inputId} name={field} required aria-invalid={Boolean(errors[field])} aria-describedby={`${inputId}-error`}
          onBlur={(e) => {
            const input = e.target;
            afterPress(() => { if (input.value.trim()) setError(field, check(field, input.value)); });
          }}
          onInput={(e) => {
            const input = e.currentTarget;
            if (field === 'phone') input.value = input.value.replace(/[^\d+\s]/g, '');
            if (errors[field] && !check(field, input.value)) setError(field);
          }}
          {...props}
        />
        <div className="err" id={`${inputId}-error`}>{errors[field]}</div>
      </div>
    );
  }

  function selectField(name: string, label: string, options: readonly string[], shownTo: 'is-member' | 'is-dev') {
    return (
      <div className={`field ${shownTo}`}>
        <label htmlFor={`${name}-${id}`}>{label}</label>
        <select id={`${name}-${id}`} name={name}>
          <option value="">Choose</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
    );
  }

  const modeSwitch: ReactNode = (
    <div className="seg" role="radiogroup" aria-label="I am interested in">
      {([['member', 'I want to live here'], ['dev', 'I want to build one']] as const).map(([value, label]) => (
        <ModeOption key={value} id={`${value}-${id}`} name={`who-${id}`} value={value} label={label} checked={mode === value} onSelect={setMode} />
      ))}
    </div>
  );
  const name = textField('name', 'Full name', { autoComplete: 'name' });
  const phone = textField('phone', 'Mobile number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '+91' });
  const email = textField('email', 'Email (optional, for a confirmation)', { type: 'email', autoComplete: 'email', required: false });

  const reason = (
    <div className="field">
      <label htmlFor={`reason-${id}`}>What attracts or draws you to Vanaprastha? (optional)</label>
      <textarea id={`reason-${id}`} name="reason" rows={3} maxLength={REASON_LIMIT} />
    </div>
  );

  const submit = (
    <>
      {(farm || home) && (
        <div className="designs">
          <b>{farm && home ? 'Your farm and home designs' : farm ? 'Your farm design' : 'Your home design'}</b> will be sent with your details.{' '}
          <button type="button" onClick={() => saveDesign({ plot: undefined, plants: undefined, home: undefined })}>Leave it out</button>
        </div>
      )}
      <div className="consent">
        <input
          id={`consent-${id}`} name="consent" type="checkbox" required aria-invalid={Boolean(errors.consent)} aria-describedby={`consent-${id}-error`}
          onChange={(e) => { if (e.target.checked) setError('consent'); }}
        />
        <label htmlFor={`consent-${id}`}>I agree that the Vanaprastha team may contact me by phone, WhatsApp or email about my enquiry, as the <Link href="/privacy">privacy policy</Link> explains.</label>
        <div className="err" id={`consent-${id}-error`}>{errors.consent}</div>
      </div>
      {PREVIEW && <p className="preview-note">This website is still a preview, so the form does not send or save anything itself. The button opens your email app with your answers written out, for you to check and send to our team.</p>}
      <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
        {PREVIEW ? 'Write to our team' : status === 'sending' ? <><span className="spin" aria-hidden="true" /> Sending</>
          : button ?? (variant === 'member' ? 'Join the interest list' : 'Send my details')}
      </button>
      {mail && <p className="preview-note" role="status">If no email opened, <a href={mail}>try again</a> or write to {CONTACT_EMAIL}.</p>}
      {status === 'failed' && <div className="err" role="alert">{SEND_FAILED}</div>}
      {status === 'too-many' && <div className="err" role="alert">{TOO_MANY}</div>}
    </>
  );

  return (
    // method="post" keeps personal details out of the address bar if JavaScript has not loaded yet.
    <form ref={form} className={status === 'sent' ? 'form sent' : 'form'} data-mode={mode} method="post" noValidate onSubmit={onSubmit} onFocus={() => router.prefetch('/thanks')}>
      {/* Only bots fill this in; the server ignores those submissions. */}
      <input className="sr" name="vp_check" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="fields">
        {title && <h2>{title}</h2>}
        {variant === 'both' && modeSwitch}
        {name}
        {phone}
        {email}
        {reason}
        <div className="row">
          {textField('city', 'City', { autoComplete: 'address-level2' })}
          {selectField('age', 'Age group', AGE_GROUPS, 'is-member')}
          {selectField('tier', 'Tier of interest', TIERS, 'is-dev')}
        </div>
        {selectField('when', 'When are you thinking of moving?', MOVE_TIMES, 'is-member')}
        {selectField('land', 'Do you have land?', LAND_ANSWERS, 'is-dev')}
        {submit}
        <small>This does not reserve a plot or commit you to anything.</small>
      </div>
      <div className="thanks" role="status" aria-live="polite" tabIndex={-1} ref={thanks}>
        <h3>Thank you. We have your details.</h3>
        <p>Our team will contact you soon.</p>
      </div>
    </form>
  );
}

type ModeOptionProps = {
  id: string; name: string; value: LeadMode; label: string; checked: boolean; onSelect: (mode: LeadMode) => void;
};

function ModeOption({ id, name, value, label, checked, onSelect }: ModeOptionProps) {
  return (
    <>
      <input type="radio" id={id} name={name} value={value} checked={checked} onChange={() => onSelect(value)} />
      <label htmlFor={id}>{label}</label>
    </>
  );
}
