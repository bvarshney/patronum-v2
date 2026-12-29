import mail from '@sendgrid/mail';
import { buildEmail, readSubmission } from '@/lib/form-submissions';
import { verifyTurnstile } from '@/lib/verify-turnstile';

mail.setApiKey(process.env.SENDGRID_API_KEY);

export default async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const submission = readSubmission(req, res);
  if (!submission) return;

  if (!(await verifyTurnstile(req, res, 'mail'))) return;

  try {
    await mail.send({
      to: ['paul.lees@bespinlabs.com', 'b@weareenigma.com', 'sales@bespinlabs.com'],
      from: {
        name: 'Patronum Webforms',
        email: 'webforms@patronum.io',
      },
      ...buildEmail(submission),
    });

    // No personal details in the logs, only which form was used
    console.log(`[mail] sent: ${submission.name}`);
    return res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error(`[mail] failed: ${submission.name}:`, error.message);
    return res.status(500).json({ error: 'Email could not be sent. Please try again later.' });
  }
};
