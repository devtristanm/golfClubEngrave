import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY)

  try {
    const body = await req.formData()
    const name = body.get('name') as string
    const email = body.get('email') as string
    const message = body.get('message') as string

    const toEmail = process.env.RESEND_TO_EMAIL || 'hello@forgedfairway.com'

    await resend.emails.send({
      from: 'Engrave Contact Form <onboarding@resend.dev>',
      to: toEmail,
      replyTo: email,
      subject: `Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #333; padding: 32px;">
          <h2 style="color: #C9A84C; font-size: 16px;">New Contact Message</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p style="white-space: pre-wrap; color: #555; font-size: 14px; line-height: 1.7;">${message}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[contact/route]', error)
    return NextResponse.json({ error: 'Failed to send.' }, { status: 500 })
  }
}
