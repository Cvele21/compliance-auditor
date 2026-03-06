import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = 'Veridat <noreply@compliancecore.io>'

export interface SendEmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail(options: SendEmailOptions) {
  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    })

    if (error) {
      console.error('Resend error:', error)
      return { success: false, error }
    }

    return { success: true, id: data?.id }
  } catch (err) {
    console.error('Email send error:', err)
    return { success: false, error: err }
  }
}

export async function sendWelcomeEmail({
  to,
  fullName,
  companyName,
}: {
  to: string
  fullName: string
  companyName: string
}) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.compliancecore.io'

  return sendEmail({
    to,
    subject: 'Welcome to Veridat — Let\'s Get You CMMC Ready',
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Veridat</title>
</head>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:'Inter',Arial,sans-serif;color:#f5f8ff;">
  <div style="max-width:600px;margin:0 auto;padding:40px 24px;">
    <!-- Logo -->
    <div style="margin-bottom:32px;">
      <span style="font-size:22px;font-weight:700;color:#ffffff;">Veri<span style="color:#0066ff;">dat</span></span>
      <span style="font-size:13px;color:#64748b;margin-left:8px;">by Compliance Core</span>
    </div>

    <!-- Hero -->
    <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:32px;margin-bottom:24px;">
      <h1 style="font-size:24px;font-weight:700;color:#ffffff;margin:0 0 12px 0;">
        Welcome to Veridat, ${fullName}! 🎉
      </h1>
      <p style="color:#94a3b8;margin:0 0 24px 0;line-height:1.6;">
        You've taken the first step toward CMMC Level 2 compliance for ${companyName}. 
        We're here to guide you every step of the way.
      </p>

      <h2 style="font-size:16px;font-weight:600;color:#ffffff;margin:0 0 16px 0;">Get started in 3 steps:</h2>

      <div style="background:rgba(255,255,255,0.03);border-radius:8px;padding:16px;margin-bottom:12px;">
        <div style="font-weight:600;color:#0066ff;font-size:13px;margin-bottom:4px;">STEP 1</div>
        <div style="font-weight:600;color:#ffffff;margin-bottom:4px;">Complete your CMMC Assessment</div>
        <div style="color:#94a3b8;font-size:13px;">Answer 60+ plain-English questions across 14 control families.</div>
      </div>

      <div style="background:rgba(255,255,255,0.03);border-radius:8px;padding:16px;margin-bottom:12px;">
        <div style="font-weight:600;color:#0066ff;font-size:13px;margin-bottom:4px;">STEP 2</div>
        <div style="font-weight:600;color:#ffffff;margin-bottom:4px;">Review your compliance score</div>
        <div style="color:#94a3b8;font-size:13px;">See exactly where you stand against all 110 NIST 800-171 controls.</div>
      </div>

      <div style="background:rgba(255,255,255,0.03);border-radius:8px;padding:16px;margin-bottom:24px;">
        <div style="font-weight:600;color:#0066ff;font-size:13px;margin-bottom:4px;">STEP 3</div>
        <div style="font-weight:600;color:#ffffff;margin-bottom:4px;">Download your SSP and POA&amp;M</div>
        <div style="color:#94a3b8;font-size:13px;">Generate audit-ready documents instantly.</div>
      </div>

      <a href="${appUrl}/assessment" style="display:inline-block;background:#0066ff;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;">
        Start Your Assessment →
      </a>
    </div>

    <!-- Footer -->
    <div style="text-align:center;color:#475569;font-size:12px;">
      <p>Veridat by Compliance Core | <a href="${appUrl}" style="color:#0066ff;text-decoration:none;">compliancecore.io</a></p>
      <p>You're receiving this because you created a Veridat account.</p>
    </div>
  </div>
</body>
</html>
    `,
  })
}

export async function sendAssessmentCompleteEmail({
  to,
  fullName,
  score,
}: {
  to: string
  fullName: string
  score: number
}) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.compliancecore.io'
  const scoreColor = score >= 80 ? '#22c55e' : score >= 50 ? '#eab308' : '#ef4444'

  return sendEmail({
    to,
    subject: `Your CMMC Assessment is Complete — Score: ${score}/100`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:'Inter',Arial,sans-serif;color:#f5f8ff;">
  <div style="max-width:600px;margin:0 auto;padding:40px 24px;">
    <div style="margin-bottom:32px;">
      <span style="font-size:22px;font-weight:700;color:#ffffff;">Veri<span style="color:#0066ff;">dat</span></span>
    </div>

    <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:32px;">
      <h1 style="font-size:22px;font-weight:700;color:#ffffff;margin:0 0 8px 0;">
        Assessment Complete, ${fullName}!
      </h1>
      <p style="color:#94a3b8;margin:0 0 24px 0;">Your CMMC Level 2 self-assessment results are ready.</p>

      <div style="text-align:center;padding:24px;background:rgba(255,255,255,0.03);border-radius:8px;margin-bottom:24px;">
        <div style="font-size:56px;font-weight:700;color:${scoreColor};">${score}%</div>
        <div style="color:#94a3b8;font-size:14px;margin-top:4px;">Compliance Score</div>
      </div>

      <p style="color:#94a3b8;margin:0 0 24px 0;font-size:14px;">
        ${score >= 80
          ? 'Great work! You\'re on track for CMMC compliance. Generate your SSP to prepare for your audit.'
          : score >= 50
          ? 'You\'re making progress. Review your gaps and download your POA&M to track remediation.'
          : 'There are significant gaps to address. Start with your POA&M to prioritize remediation.'}
      </p>

      <a href="${appUrl}/documents" style="display:inline-block;background:#0066ff;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;">
        Download Your SSP →
      </a>
    </div>

    <div style="text-align:center;color:#475569;font-size:12px;margin-top:24px;">
      <p>Veridat by Compliance Core</p>
    </div>
  </div>
</body>
</html>
    `,
  })
}

export async function sendPaymentFailedEmail({
  to,
  fullName,
}: {
  to: string
  fullName: string
}) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.compliancecore.io'

  return sendEmail({
    to,
    subject: 'Action Required — Payment Failed for Veridat',
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:'Inter',Arial,sans-serif;color:#f5f8ff;">
  <div style="max-width:600px;margin:0 auto;padding:40px 24px;">
    <div style="margin-bottom:32px;">
      <span style="font-size:22px;font-weight:700;color:#ffffff;">Veri<span style="color:#0066ff;">dat</span></span>
    </div>

    <div style="background:#0d1526;border:1px solid rgba(239,68,68,0.3);border-radius:12px;padding:32px;">
      <h1 style="font-size:22px;font-weight:700;color:#ffffff;margin:0 0 8px 0;">
        Payment Failed, ${fullName}
      </h1>
      <p style="color:#94a3b8;margin:0 0 20px 0;">
        We were unable to process your payment for your Veridat subscription. 
        Your account access may be affected if this isn't resolved.
      </p>
      <p style="color:#94a3b8;margin:0 0 24px 0;font-size:14px;">
        Please update your payment method to continue using Veridat without interruption.
      </p>
      <a href="${appUrl}/settings/billing" style="display:inline-block;background:#ef4444;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;">
        Update Payment Method →
      </a>
    </div>

    <div style="text-align:center;color:#475569;font-size:12px;margin-top:24px;">
      <p>Veridat by Compliance Core | Questions? Contact support@compliancecore.io</p>
    </div>
  </div>
</body>
</html>
    `,
  })
}
