// Server only: validates form submissions and builds the emails for src/pages/api.
// The browser sends { form, fields }; subjects, layout and Mailchimp tags are decided here.
import { z } from 'zod';
import { COUNTRIES } from '@/lib/countries';
import domainBlock from '../../public/domainBlock.json';

const BLOCKED_DOMAINS = new Set(domainBlock.map((item) => Object.values(item)[0]));

// One line of text: line breaks, control characters and repeated spaces are collapsed
const line = (label, max = 150) =>
  z
    .string({ message: `${label} is required.` })
    .transform((value) => value.replace(/[\s\p{Cc}]+/gu, ' ').trim())
    .pipe(
      z
        .string()
        .min(1, { message: `${label} is required.` })
        .max(max, { message: `${label} must be ${max} characters or fewer.` })
    );

const businessEmail = z
  .string({ message: 'Email is required.' })
  .max(254, { message: 'Email is too long.' })
  .email({ message: 'Invalid email format.' })
  .refine((email) => !BLOCKED_DOMAINS.has(email.split('@')[1]?.toLowerCase()), {
    message: 'Please enter a valid business email.',
  });

const message = z
  .string({ message: 'Message is required.' })
  .trim()
  .min(1, { message: 'Message is required.' })
  .max(5000, { message: 'Message must be 5000 characters or fewer.' });

// The selector sends a country code; emails and Mailchimp use its name
const country = z
  .string({ message: 'Country is required.' })
  .refine((code) => COUNTRIES.some((c) => c.value === code), { message: 'Please select a valid country.' })
  .transform((code) => COUNTRIES.find((c) => c.value === code)?.title);

// Long tracking parameters are cut rather than losing the lead
const pageURL = z
  .string({ message: 'Page URL is required.' })
  .refine((value) => /^https?:\/\//i.test(value) && URL.canParse(value), { message: 'Invalid page URL.' })
  .transform((value) => value.slice(0, 1000));

const person = {
  name: line('Name'),
  email: businessEmail,
  company: line('Company Name'),
  terms: z.literal(true, { message: 'You must agree to the terms.' }),
  pageURL,
};

const withPhone = (shape) =>
  z
    .object({
      ...shape,
      country,
      phoneNumber: z.string().regex(/^[\d+() -]{0,30}$/, { message: 'Please enter a valid number.' }).default(''),
    })
    .refine((f) => f.country !== 'India' || /^[6-9]\d{9}$/.test(f.phoneNumber), {
      message: 'Please enter a valid number.',
    });

const TERMS_ROW = ['Terms Agreement', 'Agreed'];

const lead = (subject, heading, tag) => ({
  subject,
  heading,
  tag,
  schema: withPhone(person),
  sections: (f) => [
    {
      rows: [
        ['Name', f.name],
        ['Email', f.email],
        ['Company Name', f.company],
        ['Country', f.country],
        ['Phone Number', f.phoneNumber],
        ['Page URL', f.pageURL],
        TERMS_ROW,
      ],
    },
  ],
});

const FORMS = {
  contact: lead('Contact Page Form Submission', 'New Contact Page Form Submission', 'Patronum Interest'),
  'free-trial': lead('Free Trial Patronum Form Submission', 'Free Trial Patronum Form Submission', 'Free Trial'),
  install: lead('Install Patronum Form Submission', 'New Install Patronum Form Submission', 'Patronum Interest'),
  partner: {
    subject: 'Become Partner Form Submission',
    heading: 'Become Partner Form Submission',
    tag: 'Partner Request',
    schema: withPhone({ ...person, textarea: message }),
    sections: (f) => [
      {
        rows: [
          ['Name', f.name],
          ['Email', f.email],
          ['Organization Name', f.company],
          ['Country', f.country],
          ['Phone Number', f.phoneNumber],
          ['Message', f.textarea],
          TERMS_ROW,
        ],
      },
    ],
  },
  'refer-customer': {
    subject: 'Refer Customer Submission',
    heading: 'Refer Customer Form Submission',
    tag: 'Patronum Interest',
    schema: z.object({ ...person, country, textarea: message }),
    sections: (f) => [
      {
        rows: [
          ['Name', f.name],
          ['Email', f.email],
          ['Organization Name', f.company],
          ['Country', f.country],
          ['Message', f.textarea],
          TERMS_ROW,
        ],
      },
    ],
  },
  opportunity: {
    subject: 'Opportunity Form Submission',
    heading: 'Register An Opportunity Form Submission',
    tag: 'Patronum Interest',
    schema: z.object({
      ...person,
      country: line('Country'), // typed by hand in this form
      clname: line('Client Name'),
      clemail: businessEmail,
      clcompany: line('Client Company Name'),
      clcountry: country,
      cldomain: line('Client Google Workspace Domain', 255),
      cluser: line('Client Number of Licensed User', 50),
      textarea: message,
    }),
    // Mailchimp gets the client, not the partner who filled in the form
    contact: (f) => ({ name: f.clname, email: f.clemail, company: f.clcompany, country: f.clcountry }),
    sections: (f) => [
      {
        title: 'Partner Details:',
        rows: [
          ['Partner Name', f.name],
          ['Partner Email', f.email],
          ['Partner Organization Name', f.company],
          ['Partner Country', f.country],
        ],
      },
      {
        title: 'Opportunity Details:',
        rows: [
          ['Client Name', f.clname],
          ['Client Email', f.clemail],
          ['Client Organization Name', f.clcompany],
          ['Partner Country', f.clcountry],
          ['Client Google Workspace Domain', f.cldomain],
          ['Client Number of Licensed User', f.cluser],
          ['Message', f.textarea],
          TERMS_ROW,
        ],
      },
    ],
  },
};

const newsletterSchema = z.object({ email: businessEmail, pageURL });

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ESCAPES[char]);

function parse(schema, input, res) {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  res.status(400).json({ error: result.error.issues[0].message });
  return null;
}

/**
 * Validates { form, fields } from the request body.
 * Returns { name, definition, fields }, or null when it has already sent the error response.
 */
export function readSubmission(req, res) {
  const { form, fields } = req.body || {};

  if (typeof form !== 'string' || !Object.hasOwn(FORMS, form)) {
    res.status(400).json({ error: 'Unknown form.' });
    return null;
  }

  const definition = FORMS[form];
  const data = parse(definition.schema, fields, res);
  return data && { name: form, definition, fields: data };
}

/** Returns { email, pageURL }, or null when it has already sent the error response. */
export function readNewsletter(req, res) {
  return parse(newsletterSchema, req.body || {}, res);
}

/** The person to add to Mailchimp for a submission. */
export function getContact({ definition, fields }) {
  const { name, email, company, country: countryName } = definition.contact?.(fields) ?? fields;
  return { name, email, company, countryName, pageURL: fields.pageURL, tag: definition.tag };
}

/** The email for a submission. Every visitor-supplied value is escaped. */
export function buildEmail({ definition, fields }) {
  const sections = definition.sections(fields).map(({ title, rows }) => {
    const lines = rows.map(
      ([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value).replace(/\r?\n/g, '<br>')}</p>`
    );
    return [title && `<h3>${title}</h3>`, ...lines].filter(Boolean).join('\n');
  });

  return { subject: definition.subject, html: [`<h1>${definition.heading}</h1>`, ...sections].join('\n') };
}
