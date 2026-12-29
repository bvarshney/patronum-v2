import fetch from 'isomorphic-unfetch';
import { getContact, readSubmission } from '@/lib/form-submissions';
import { verifyTurnstile } from '@/lib/verify-turnstile';

export default async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const submission = readSubmission(req, res);
  if (!submission) return;

  if (!(await verifyTurnstile(req, res, 'mail_chimp'))) return;

  const { email, name, company, countryName, pageURL, tag } = getContact(submission);

  try {
    const AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;
    const API_KEY = process.env.MAILCHIMP_API_KEY;
    const DATACENTER = process.env.MAILCHIMP_API_SERVER;
    
    // Split full name into first name and last name
    const fullName = name.trim(); // Trim to remove leading/trailing spaces
    const spaceIndex = fullName.indexOf(' ');
    const firstName = spaceIndex !== -1 ? fullName.substring(0, spaceIndex) : fullName;
    const lastName = spaceIndex !== -1 ? fullName.substring(spaceIndex + 1) : '';

    const data = {
      email_address: email,
      status: 'subscribed',
      tags: [`${tag}`],
      merge_fields: {
        FNAME: firstName,
        LNAME: lastName,
        COUNTRY:  countryName,
        COMPANY: company,
        POPUPREQ: pageURL,
      },
    };

    const response = await fetch(
      `https://${DATACENTER}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`,
      {
        body: JSON.stringify(data),
        headers: {
          Authorization: `apikey ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        method: 'POST',
      }
    );

    if (response.status >= 400) {
      const { title } = await response.json().catch(() => ({}));
      // An existing contact is normal; anything else means the lead is only in the email
      if (title !== 'Member Exists') console.error('[mail-chimp] failed:', response.status, title);
    }

    return res.status(201).json({ error: '' });
  } catch (error) {
    console.error('[mail-chimp] failed:', error.message);
    return res.status(201).json({ error: '' });
  }
};
