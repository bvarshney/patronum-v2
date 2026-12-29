import crypto from 'crypto';
import fetch from 'isomorphic-unfetch';
import { readNewsletter } from '@/lib/form-submissions';
import { verifyTurnstile } from '@/lib/verify-turnstile';

function mailchimp(path, method, body) {
  const { MAILCHIMP_API_SERVER, MAILCHIMP_AUDIENCE_ID, MAILCHIMP_API_KEY } = process.env;

  return fetch(`https://${MAILCHIMP_API_SERVER}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members${path}`, {
    method,
    headers: {
      Authorization: `apikey ${MAILCHIMP_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: body && JSON.stringify(body),
  });
}

async function assertOk(response) {
  if (response.ok) return;
  const { title } = await response.json().catch(() => ({}));
  throw new Error(`Mailchimp ${response.status} ${title || ''}`);
}

/** 'pending' makes Mailchimp send its confirmation email; the visitor is subscribed once they click it. */
async function subscribe({ email, pageURL }) {
  const contact = {
    email_address: email,
    merge_fields: { POPUPREQ: pageURL },
    tags: ['Patronum Newsletter'],
  };

  const created = await mailchimp('', 'POST', { ...contact, status: 'pending' });
  if (created.ok) return;

  const error = await created.json().catch(() => ({}));
  if (error.title !== 'Member Exists' && !error.detail?.includes('is already a list member')) {
    throw new Error(`Mailchimp ${created.status} ${error.title || ''}`);
  }

  const path = `/${crypto.createHash('md5').update(email.toLowerCase()).digest('hex')}`;
  const existing = await mailchimp(path, 'GET');
  await assertOk(existing);

  // Current subscribers stay subscribed; everyone else has to confirm
  const { status } = await existing.json();
  await assertOk(
    await mailchimp(path, 'PUT', {
      ...contact,
      status_if_new: 'pending',
      ...(status !== 'subscribed' && { status: 'pending' }),
    })
  );
}

export default async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const fields = readNewsletter(req, res);
  if (!fields) return;

  if (!(await verifyTurnstile(req, res, 'newsletter'))) return;

  try {
    await subscribe(fields);
    return res.status(201).json({ error: '' });
  } catch (error) {
    console.error('[newsletter] failed:', error.message);
    return res.status(502).json({ error: 'Could not subscribe you. Please try again later.' });
  }
};
