import { NextResponse } from 'next/server'
import { Resend } from 'resend'

/**
 * POST /api/quote
 *
 * Receives the quote form submission and sends a notification email
 * to the business and a confirmation email to the customer.
 *
 * Set RESEND_API_KEY and RESEND_TO_EMAIL in .env.local to activate.
 */
export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY)

  try {
    const body = await req.formData()

    const name = body.get('name') as string
    const email = body.get('email') as string
    const phone = (body.get('phone') as string) || 'Not provided'
    const clubType = body.get('clubType') as string
    const quantity = body.get('quantity') as string
    const engravingText = body.get('engravingText') as string
    const timeline = body.get('timeline') as string
    const budget = body.get('budget') as string
    const notes = (body.get('notes') as string) || 'None'

    const toEmail = process.env.RESEND_TO_EMAIL || 'hello@forgedfairway.com'

    // ── Business notification email ──────────────────────────────────────
    await resend.emails.send({
      from: 'Engrave Quote Form <onboarding@resend.dev>',
      to: toEmail,
      replyTo: email,
      subject: `New Quote Request — ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #333;">
          <h2 style="color: #C9A84C; font-size: 18px; margin-bottom: 24px;">New Quote Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #666; width: 140px; font-size: 13px;">Name</td><td style="padding: 8px 0; font-size: 13px;">${name}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px;">Email</td><td style="padding: 8px 0; font-size: 13px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px;">Phone</td><td style="padding: 8px 0; font-size: 13px;">${phone}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px;">Club Type</td><td style="padding: 8px 0; font-size: 13px;">${clubType}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px;">Quantity</td><td style="padding: 8px 0; font-size: 13px;">${quantity}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px;">Timeline</td><td style="padding: 8px 0; font-size: 13px;">${timeline}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px;">Budget</td><td style="padding: 8px 0; font-size: 13px;">${budget}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px; vertical-align: top;">Engraving Text</td><td style="padding: 8px 0; font-size: 13px;">${engravingText}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; font-size: 13px; vertical-align: top;">Notes</td><td style="padding: 8px 0; font-size: 13px;">${notes}</td></tr>
          </table>
        </div>
      `,
    })

    // ── Customer confirmation email ───────────────────────────────────────
    await resend.emails.send({
      from: 'Engrave <onboarding@resend.dev>',
      to: email,
      subject: 'We received your request — Engrave',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #333; padding: 32px;">
          <p style="font-size: 22px; color: #111; margin-bottom: 8px;">Thank you, ${name.split(' ')[0]}.</p>
          <p style="font-size: 14px; color: #666; line-height: 1.7; margin-bottom: 24px;">
            We've received your commission request and will be in touch within 24 hours.
            If your enquiry is urgent, reply directly to this email.
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
          <p style="font-size: 12px; color: #999;">
            Forged Fairway · Boise, Idaho · hello@forgedfairway.com
          </p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[quote/route]', error)
    return NextResponse.json(
      { error: 'Failed to send. Please email us directly.' },
      { status: 500 },
    )
  }
}
