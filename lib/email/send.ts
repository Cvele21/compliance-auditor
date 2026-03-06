import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = 'Veridat <noreply@compliancecore.io>'

export async function sendWelcomeEmail(to: string, name: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Welcome to Veridat — Let's Get You CMMC Ready",
    html: welcomeTemplate(name),
  })
}

export async function sendAssessmentCompleteEmail(to: string, name: string, score: number) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: `Your CMMC Assessment is Complete — Score: ${score}/110`,
    html: assessmentCompleteTemplate(name, score),
  })
}

export async function sendDocumentReadyEmail(to: string, name: string, docType: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Your SSP Document is Ready to Download',
    html: documentReadyTemplate(name, docType),
  })
}

export async function sendPaymentFailedEmail(to: string, name: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: 'Action Required — Payment Failed for Veridat',
    html: paymentFailedTemplate(name),
  })
}

export async function sendMonthlyReminderEmail(to: string, name: string, company: string, score: number) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: `${company} — Your Monthly CMMC Status Update`,
    html: monthlyReminderTemplate(name, company, score),
  })
}

function baseLayout(content: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="margin:0;padding:0;background:#0a0f1e;font-family:'Inter',Arial,sans-serif;">
      <div style="max-width:600px;margin:0 auto;padding:40px 20px;">
        <div style="text-align:center;margin-bottom:32px;">
          <div style="display:inline-flex;align-items:center;gap:8px;">
            <div style="width:32px;height:32px;background:#0066ff;border-radius:8px;display:flex;align-items:center;justify-content:center;">
              <span style="color:#fff;font-size:18px;font-weight:700;">V</span>
            </div>
            <span style="color:#ffffff;font-size:24px;font-weight:700;">Veridat</span>
          </div>
        </div>
        <div style="background:#0d1526;border:1px solid #1e293b;border-radius:8px;padding:32px;">
          ${content}
        </div>
        <div style="text-align:center;margin-top:24px;color:#94a3b8;font-size:12px;">
          <p>Veridat by Compliance Core | compliancecore.io</p>
        </div>
      </div>
    </body>
    </html>
  `
}

function welcomeTemplate(name: string) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:24px;margin:0 0 16px;">Welcome to Veridat, ${name}!</h1>
    <p style="color:#94a3b8;font-size:16px;line-height:1.6;margin:0 0 24px;">
      You're now set up to begin your CMMC Level 2 compliance journey. Here's how to get started:
    </p>
    <div style="margin-bottom:24px;">
      <div style="display:flex;align-items:flex-start;margin-bottom:16px;">
        <span style="background:#0066ff;color:#fff;width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;margin-right:12px;flex-shrink:0;">1</span>
        <span style="color:#e2e8f0;font-size:14px;">Complete the CMMC assessment questionnaire</span>
      </div>
      <div style="display:flex;align-items:flex-start;margin-bottom:16px;">
        <span style="background:#0066ff;color:#fff;width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;margin-right:12px;flex-shrink:0;">2</span>
        <span style="color:#e2e8f0;font-size:14px;">Review your compliance score and identify gaps</span>
      </div>
      <div style="display:flex;align-items:flex-start;margin-bottom:16px;">
        <span style="background:#0066ff;color:#fff;width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;margin-right:12px;flex-shrink:0;">3</span>
        <span style="color:#e2e8f0;font-size:14px;">Generate your audit-ready SSP document</span>
      </div>
    </div>
    <div style="text-align:center;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/assessment" style="background:#0066ff;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;">
        Start Your Assessment
      </a>
    </div>
  `)
}

function assessmentCompleteTemplate(name: string, score: number) {
  const color = score >= 80 ? '#22c55e' : score >= 50 ? '#eab308' : '#ef4444'
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:24px;margin:0 0 16px;">Assessment Complete!</h1>
    <p style="color:#94a3b8;font-size:16px;line-height:1.6;margin:0 0 24px;">
      Great work, ${name}. Your CMMC assessment has been scored.
    </p>
    <div style="text-align:center;margin-bottom:24px;">
      <div style="font-size:48px;font-weight:700;color:${color};">${score}/110</div>
      <p style="color:#94a3b8;font-size:14px;">Controls Compliance Score</p>
    </div>
    <div style="text-align:center;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/documents" style="background:#0066ff;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;">
        Download Your SSP
      </a>
    </div>
  `)
}

function documentReadyTemplate(name: string, docType: string) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:24px;margin:0 0 16px;">Your ${docType} is Ready</h1>
    <p style="color:#94a3b8;font-size:16px;line-height:1.6;margin:0 0 24px;">
      Hi ${name}, your ${docType} document has been generated and is ready for download.
    </p>
    <div style="background:#1a2340;border-radius:8px;padding:16px;margin-bottom:24px;">
      <p style="color:#e2e8f0;font-size:14px;margin:0;">
        <strong>Audit Tip:</strong> Review all sections before submitting to your assessor. 
        Pay special attention to control implementation descriptions.
      </p>
    </div>
    <div style="text-align:center;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/documents" style="background:#0066ff;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;">
        Download Now
      </a>
    </div>
  `)
}

function paymentFailedTemplate(name: string) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:24px;margin:0 0 16px;">Payment Failed</h1>
    <p style="color:#94a3b8;font-size:16px;line-height:1.6;margin:0 0 24px;">
      Hi ${name}, we were unable to process your latest payment for Veridat. 
      Please update your payment method to continue accessing your compliance tools.
    </p>
    <div style="text-align:center;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/settings/billing" style="background:#ef4444;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;">
        Update Payment Method
      </a>
    </div>
  `)
}

function monthlyReminderTemplate(name: string, company: string, score: number) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:24px;margin:0 0 16px;">Monthly Compliance Update</h1>
    <p style="color:#94a3b8;font-size:16px;line-height:1.6;margin:0 0 24px;">
      Hi ${name}, here's your monthly CMMC status update for ${company}.
    </p>
    <div style="text-align:center;margin-bottom:24px;">
      <div style="font-size:36px;font-weight:700;color:#0066ff;">${score}/110</div>
      <p style="color:#94a3b8;font-size:14px;">Current Compliance Score</p>
    </div>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 24px;">
      We recommend reviewing your assessment periodically and updating any controls 
      that have changed since your last evaluation.
    </p>
    <div style="text-align:center;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/assessment" style="background:#0066ff;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;">
        Update Assessment
      </a>
    </div>
  `)
}
