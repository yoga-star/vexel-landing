import { Resend } from 'resend';

let _client: Resend | null = null;
export function resend(): Resend {
  if (!_client) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not set');
    }
    _client = new Resend(process.env.RESEND_API_KEY);
  }
  return _client;
}

export interface SendMailInput {
  to: string | string[];
  subject: string;
  html: string;
}

export async function sendMail({ to, subject, html }: SendMailInput) {
  const from = process.env.RESEND_FROM_EMAIL || 'portal@vexelmedia.in';
  const replyTo = process.env.RESEND_REPLY_TO || 'hello@vexelmedia.in';
  try {
    const { data, error } = await resend().emails.send({
      from: `Vexel Media <${from}>`,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      replyTo,
    });
    if (error) {
      console.error('[resend] send error:', error);
      return { ok: false, error };
    }
    return { ok: true, data };
  } catch (e) {
    console.error('[resend] unexpected error:', e);
    return { ok: false, error: e };
  }
}
