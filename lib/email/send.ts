import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM = 'Veridat <noreply@compliancecore.io>'

export type EmailTemplate =
  | 'welcome'
  | 'assessment_complete'
  | 'document_ready'
  | 'payment_failed'
  | 'monthly_reminder'

interface SendEmailOptions {
  to: string
  template: EmailTemplate
  data: Record<string, string | number>
}

export async function sendEmail({ to, template, data }: SendEmailOptions) {
  const { subject, html } = buildEmail(template, data)

  try {
    const result = await resend.emails.send({ from: FROM, to, subject, html })
    return { success: true, id: result.data?.id }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error }
  }
}

function buildEmail(template: EmailTemplate, data: Record<string, string | number>) {
  const base = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; background: #0a0f1e; color: #ffffff; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
        .header { text-align: center; margin-bottom: 32px; }
        .logo { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 8px; }
        .logo-icon { width: 40px; height: 40px; background: #0066ff; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        .logo-text { font-size: 20px; font-weight: 700; color: #ffffff; }
        .card { background: #0d1526; border: 1px solid #1e2d4a; border-radius: 8px; padding: 32px; margin-bottom: 24px; }
        h1 { font-size: 24px; font-weight: 700; color: #ffffff; margin: 0 0 16px; }
        p { color: #94a3b8; line-height: 1.6; margin: 0 0 16px; }
        .btn { display: inline-block; background: #0066ff; color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 600; font-size: 14px; }
        .score { font-size: 48px; font-weight: 900; color: #0066ff; text-align: center; display: block; margin: 16px 0; }
        .footer { text-align: center; color: #64748b; font-size: 12px; margin-top: 32px; }
        .badge { display: inline-block; background: #0066ff20; border: 1px solid #0066ff30; color: #60a5fa; font-size: 12px; padding: 4px 12px; border-radius: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">
            <span class="logo-text">Veridat</span>
          </div>
          <div class="badge">by Compliance Core</div>
        </div>
        CONTENT_PLACEHOLDER
        <div class="footer">
          <p>© ${new Date().getFullYear()} Compliance Core. All rights reserved.<br>
          You're receiving this because you have a Veridat account.</p>
        </div>
      </div>
    </body>
    </html>
  `

  const templates: Record<EmailTemplate, { subject: string; content: string }> = {
    welcome: {
      subject: 'Welcome to Veridat — Let\'s Get You CMMC Ready',
      content: `
        <div class="card">
          <h1>Welcome to Veridat, ${data.firstName}! 👋</h1>
          <p>You've taken the first step toward CMMC Level 2 compliance. We're here to make the process simple.</p>
          <p>Here's how to get started:</p>
          <p><strong style="color:#ffffff">1.</strong> Complete your CMMC assessment (takes about 45 minutes)<br>
          <strong style="color:#ffffff">2.</strong> Review your compliance score and gaps<br>
          <strong style="color:#ffffff">3.</strong> Download your auto-generated System Security Plan</p>
          <br>
          <a href="${data.appUrl}/assessment" class="btn">Start Your Assessment →</a>
        </div>
      `,
    },
    assessment_complete: {
      subject: `Your CMMC Assessment is Complete — Score: ${data.score}/110`,
      content: `
        <div class="card">
          <h1>Assessment Complete!</h1>
          <p>Great work, ${data.firstName}. Here's your compliance summary for ${data.companyName}:</p>
          <span class="score">${data.score}%</span>
          <p style="text-align:center; color:#94a3b8">${data.controlsPassed} of 110 controls implemented</p>
          <p>Your top 3 priorities:</p>
          <p style="color:#ffffff">${data.topGaps || 'Review your gaps in the dashboard.'}</p>
          <br>
          <a href="${data.appUrl}/documents" class="btn">Download Your SSP →</a>
        </div>
      `,
    },
    document_ready: {
      subject: 'Your SSP Document is Ready to Download',
      content: `
        <div class="card">
          <h1>Your SSP is Ready</h1>
          <p>Your System Security Plan for <strong style="color:#ffffff">${data.companyName}</strong> has been generated and is ready for download.</p>
          <p>Your SSP includes:</p>
          <p style="color:#ffffff">✓ Complete control implementation matrix<br>✓ POA&M with all open gaps<br>✓ Signature blocks for assessor submission</p>
          <br>
          <a href="${data.appUrl}/documents" class="btn">Download Your SSP →</a>
        </div>
      `,
    },
    payment_failed: {
      subject: 'Action Required — Payment Failed for Veridat',
      content: `
        <div class="card">
          <h1>Payment Issue</h1>
          <p>We were unable to process your payment for your Veridat ${data.plan} subscription.</p>
          <p>To avoid losing access to your compliance documents and assessment data, please update your payment method as soon as possible.</p>
          <br>
          <a href="${data.appUrl}/settings/billing" class="btn">Update Payment Method →</a>
        </div>
      `,
    },
    monthly_reminder: {
      subject: `${data.companyName} — Your Monthly CMMC Status Update`,
      content: `
        <div class="card">
          <h1>Monthly Compliance Update</h1>
          <p>Here's your CMMC compliance status for <strong style="color:#ffffff">${data.companyName}</strong>:</p>
          <span class="score">${data.score}%</span>
          <p style="text-align:center">Current compliance score · ${data.openGaps} open gaps</p>
          <p>We recommend reviewing your assessment monthly to stay on track for your CMMC certification.</p>
          <br>
          <a href="${data.appUrl}/dashboard" class="btn">View Dashboard →</a>
        </div>
      `,
    },
  }

  const { subject, content } = templates[template]
  const html = base.replace('CONTENT_PLACEHOLDER', content)
  return { subject, html }
}
