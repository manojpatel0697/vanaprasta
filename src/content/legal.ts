import { ANALYTICS_ID, PIXEL_ID } from '@/lib/consent';
import { BUSINESS, CONTACT_EMAIL, PREVIEW } from './site';

export type LegalSection = { title: string; paragraphs?: string[]; list?: string[] };
type LegalPage = { title: string; description: string; sections: LegalSection[] };

export const LEGAL_UPDATED = '20 December 2026';

const us = BUSINESS.legalName;
/** Only the tools that this copy of the website really loads. */
const trackers = [PIXEL_ID && 'Meta', ANALYTICS_ID && 'Google'].filter(Boolean).join(' and ');
const contact = `Write to ${CONTACT_EMAIL}.`;

/** For the copy that is reviewed before launch. It has no database, email or tracking of its own. */
const PREVIEW_PRIVACY: LegalSection[] = [
  { title: 'This is a preview', paragraphs: [`This copy of the website is for review before launch. It is run by ${us}. ${contact} The full privacy policy will replace this page at launch.`] },
  { title: 'What the forms do', paragraphs: ['The enquiry forms on this preview do not send or save your answers. The button opens your own email app with your answers written out, and nothing reaches us unless you send that email.'] },
  { title: 'If you send us an email', paragraphs: ['We use what you write only to answer you and to contact you about Vanaprastha. It stays in our email account while we are in conversation with you. We do not sell your details.'] },
  { title: 'Hosting and tracking', paragraphs: ['Vercel hosts this preview, and uses your internet address to deliver the pages and protect the site. No advertising or analytics tools are loaded.'] },
  { title: 'Your choices', paragraphs: [`You can ask to see, correct or delete what you have sent us. Email ${CONTACT_EMAIL} with the subject "Delete my details", or "Grievance" if you have a complaint.`] },
];

export const PRIVACY: LegalPage = {
  title: 'Privacy policy',
  description: 'What we collect when you visit or contact Vanaprastha, why, and the choices you have.',
  sections: PREVIEW ? PREVIEW_PRIVACY : [
    { title: 'Who we are', paragraphs: [`This website is run by ${us}. In this policy, "we" means ${us}. ${contact}`] },
    { title: 'What we collect', list: [
      'What you enter in an enquiry form: your name and mobile number, and, if you give them, your email address, city, age group, when you may move, the support you are interested in, whether you have land, what draws you to Vanaprastha, and the farm or home you designed in our studios.',
      'Which page you sent the form from, and the labels in the link that brought you here, such as the name of an ad.',
      ...(trackers ? [`If you accept cookies, information about your visit collected by ${trackers}. Our cookie policy explains this.`] : []),
      'Your internet address, which our hosting provider uses to deliver the pages and protect the site. When you send a form, we also keep a scrambled copy of it, and of your email address, for a few days to stop repeated or automated enquiries.',
    ] },
    { title: 'Why we use it', paragraphs: ['We use your enquiry only to contact you about Vanaprastha, to answer your questions and to understand which of our links and pages are useful. We do this with the consent you give by ticking the box on the form. You can withdraw it at any time. We do not sell your details.'] },
    { title: 'Who else handles it', list: [
      'Amazon Web Services hosts this website, stores a copy of your enquiry and sends our emails.',
      'Our email provider holds the enquiry emails that our team receives.',
      ...(trackers ? [`${trackers} ${PIXEL_ID && ANALYTICS_ID ? 'receive' : 'receives'} information about your visit, but only if you accept cookies. We do not send them your name, mobile number or email address.`] : []),
    ], paragraphs: ['These companies handle information for us, sometimes outside India. We may also share information when the law requires it.'] },
    { title: 'How long we keep it', paragraphs: ['We keep your enquiry while we are in conversation with you about Vanaprastha. We delete it when you ask us to, unless the law requires us to keep it. Deleted details can remain in automatic backups for up to 35 days.'] },
    { title: 'Your choices and rights', paragraphs: [`You can ask to see, correct or delete your details, withdraw your consent, or name someone to act for you if you die or cannot act yourself. ${contact} If you are not satisfied with our answer, you can complain to the Data Protection Board of India.`] },
    { title: 'How to have your details deleted', paragraphs: [`Email ${CONTACT_EMAIL} with the subject "Delete my details" and the mobile number you used in the form, so that we can find your enquiry. We will confirm when it is done.`] },
    { title: 'Complaints', paragraphs: [`If you have a complaint about how we handle your details, email ${CONTACT_EMAIL} with the subject "Grievance".`] },
    { title: 'Enquiring for someone else', paragraphs: ['If you enquire for a parent or relative, please give your own contact details, and tell us about them only with their agreement. This website is meant for adults.'] },
    { title: 'Security and changes', paragraphs: ['Details are encrypted when they are sent to this website and when they are stored in our database. If we change this policy, we will publish the new version here with a new date.'] },
  ],
};

export const COOKIES: LegalPage = {
  title: 'Cookie policy',
  description: 'What this website stores on your device, and how to change your choice.',
  sections: [
    { title: 'What is stored without asking', paragraphs: ['This website sets no cookies of its own. It can store these small notes in your browser:'], list: [
      ...(trackers ? ['Your cookie choice, so that we do not ask on every page. It stays until you clear your browser data.'] : []),
      `The labels in the link that brought you here, such as the name of an ad. ${PREVIEW ? 'They are' : 'They are added to your enquiry if you send one, and are'} removed when you close the tab.`,
      'The plot, farm and home you choose in our studios, so that your choices stay as you move between pages. They are added to your enquiry if you send one, unless you leave them out, and are removed when you close the tab.',
    ] },
    ...(trackers ? [] : [{ title: 'Advertising and analytics', paragraphs: ['This website does not load any advertising or analytics tools now, so there is nothing to accept or reject. If we add them, we will ask you first and update this page.'] }]),
    ...(PIXEL_ID ? [{ title: 'What is stored only if you accept', paragraphs: ['If you accept, we load the Meta Pixel, which tells us which of our Facebook and Instagram ads lead to enquiries. Meta learns which pages you open, which buttons you press and that a form was sent, and may link this to your Facebook or Instagram account and use it to show you ads. It sets these cookies:'], list: [
      '_fbp tells browsers apart. It lasts about 90 days.',
      '_fbc remembers the ad you clicked. It lasts about 90 days.',
      'Meta may also use its own cookies on facebook.com, which its own cookie policy covers.',
    ] }] : []),
    ...(ANALYTICS_ID ? [{ title: 'Google Analytics', paragraphs: ['If you accept, we also load Google Analytics, which counts visits and shows which pages people read. It sets these cookies:'], list: [
      '_ga, and a second cookie that starts with _ga_, tell browsers and visits apart. They last up to two years.',
    ] }] : []),
    ...(trackers ? [{ title: 'How to change your choice', paragraphs: ['Choose "Cookie settings" at the bottom of any page with a footer. If you change to Reject, we remove the cookies listed above and stop loading the tools that set them. You can also clear cookies in your browser settings.'] }] : []),
    { title: 'Questions', paragraphs: [contact] },
  ],
};

export const TERMS: LegalPage = {
  title: 'Terms and disclaimer',
  description: 'What the information on this website is, and what it is not.',
  sections: [
    { title: 'A concept at the planning stage', paragraphs: ['This website describes the Vanaprastha concept and the communities, retreat and clinic planned under it. Plans, sizes, services, locations and dates can change, and may depend on approvals that have not yet been given.'] },
    { title: 'Not an offer', paragraphs: ['Nothing here is an offer, an invitation to book or buy, or a promise of any return. Sending a form only tells us that you are interested. It does not reserve a place or create a contract, and we take no payment through this website. Any agreement will be in a separate written document. Please read it and take your own legal and financial advice before you commit.'] },
    { title: 'Payments, cancellations and refunds', paragraphs: ['We sell nothing and take no payment through this website, so there is nothing to cancel, deliver or refund here. If you later sign an agreement with us, its own payment, cancellation and refund terms will apply.'] },
    { title: 'Illustrative images', paragraphs: ['Images on this website are illustrative, and many are computer-generated. They show the intended way of life. They do not show a finished project, real residents or real staff.'] },
    { title: 'Health information', paragraphs: ['Information about the proposed Namma Clinic is general. It is not medical advice, and this website cannot help in an emergency.'] },
    { title: 'Using this website', paragraphs: ['The Vanaprastha name, logo, text and concept may not be copied or used commercially without our written permission. We are not responsible for other websites that we link to. The laws of India apply to these terms.'] },
    { title: 'Contact', paragraphs: [`This website is run by ${us}. ${contact}`] },
  ],
};
