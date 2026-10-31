import nodemailer from 'nodemailer';

const recipient = 'aiinsmallbusiness@gmail.com';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object') {
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const { name, email, subject, message } = payload as Record<string, unknown>;
  if (
    typeof name !== 'string' || name.trim().length === 0 || name.length > 120 ||
    typeof email !== 'string' || email.trim().length === 0 || email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof subject !== 'string' || subject.trim().length === 0 || subject.length > 200 ||
    typeof message !== 'string' || message.trim().length === 0 || message.length > 5000
  ) {
    return Response.json({ error: 'Please provide valid contact details and a message' }, { status: 400 });
  }

  const gmailAddress = process.env.GMAIL_ADDRESS;
  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!gmailAddress || !appPassword) {
    return Response.json({ error: 'Email service is not configured' }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailAddress,
        pass: appPassword.replace(/\s/g, ''),
      },
    });

    await transporter.sendMail({
      from: `AISB Website <${gmailAddress}>`,
      to: recipient,
      replyTo: email.trim(),
      subject: `Website contact: ${subject.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    });
  } catch (error) {
    console.error('Gmail SMTP delivery failed:', error);
    return Response.json({ error: 'Email delivery failed' }, { status: 502 });
  }

  return Response.json({ success: true });
}