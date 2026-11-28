import nodemailer from 'nodemailer';
import { handleContact } from '@/lib/contact';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  return handleContact(request, async (message) => {
    const password = process.env.SMTP_PASSWORD;
    if (!password) throw new Error('Email is not configured');
    const transport = nodemailer.createTransport({
      host: 'mail.privateemail.com', port: 465, secure: true,
      auth: { user: 'hello@seniorlivingplus.com', pass: password },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000,
      disableFileAccess: true, disableUrlAccess: true,
    });
    const result = await transport.sendMail(message);
    if (!result.accepted.some(address => String(address).toLowerCase() === 'hello@seniorlivingplus.com')) {
      throw new Error('Recipient was not accepted');
    }
  });
}
