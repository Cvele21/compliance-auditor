import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = 'Veridat <noreply@compliancecore.io>'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.compliancecore.io'

export interface EmailResult {
  success: boolean
  id?: string
  error?: string
}

async function sendEmail(to: string, subject: string, html: string): Promise<EmailResult> {
  try {
    const { data, error } = await resend.emails.send({ from: FROM_EMAIL, to, subject, html })
    if (error) throw error
    return { success: true, id: data?.id }
  } catch (err) {
    console.error('Email send error:', err)
    return { success: false, error: String(err) }
  }
}

export async function sendWelcomeEmail(to: string, firstName: string, companyName: string) {
  return sendEmail(
    to,
    'Welcome to Veridat — Let\'s Get You CMMC Ready',
    `
    <div style="font-family:Inter,sans-serif;background:#0a0f1e;color:#f1f5f9;padding:40px;max-width:600px;margin:0 auto;border-radius:12px;">
      <div style="text-align:center;margin-bottom:32px;">
        <div style="background:#0066ff;width:48px;height:48px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px;">
          <span style="color:#fff;font-size:24px;">🛡️</span>
        </div>
        <h1 style="color:#fff;font-size:24px;margin:0;">Welcome to Veridat, ${firstName}!</h1>
        <p style="color:#94a3b8;margin-top:8px;">${companyName}</p>
      </div>
      <p style="color:#94a3b8;line-height:1.6;">You're now set up to streamline your CMMC Level 2 compliance process. Here's how to get started:</p>
      <div style="margin:24px 0;">
        <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:20px;margin-bottom:12px;">
          <span style="color:#0066ff;font-weight:600;">1. Start Your Assessment</span>
          <p style="color:#94a3b8;margin:4px 0 0;font-size:14px;">Complete the 14-domain CMMC questionnaire in plain English.</p>
        </div>
        <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:20px;margin-bottom:12px;">
          <span style="color:#0066ff;font-weight:600;">2. Get Your Score</span>
          <p style="color:#94a3b8;margin:4px 0 0;font-size:14px;">See how you stack up against all 110 NIST 800-171 controls.</p>
        </div>
        <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:20px;">
          <span style="color:#0066ff;font-weight:600;">3. Generate Your SSP</span>
          <p style="color:#94a3b8;margin:4px 0 0;font-size:14px;">Download your audit-ready System Security Plan automatically.</p>
        </div>
      </div>
      <div style="text-align:center;margin-top:32px;">
        <a href="${APP_URL}/assessment" style="background:#0066ff;color:#fff;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:600;display:inline-block;">Start Your Assessment →</a>
      </div>
      <p style="color:#475569;font-size:12px;text-align:center;margin-top:32px;">Veridat by Compliance Core · CMMC Level 2 Platform</p>
    </div>
    `
  )
}

export async function sendAssessmentCompleteEmail(
  to: string,
  firstName: string,
  score: number,
  topGaps: string[]
) {
  const scoreColor = score >= 80 ? '#22c55e' : score >= 50 ? '#eab308' : '#ef4444'
  const gapsHtml = topGaps.slice(0, 3).map(g =>
    `<li style="color:#94a3b8;padding:4px 0;">${g}</li>`
  ).join('')

  return sendEmail(
    to,
    `Your CMMC Assessment is Complete — Score: ${score}/100`,
    `
    <div style="font-family:Inter,sans-serif;background:#0a0f1e;color:#f1f5f9;padding:40px;max-width:600px;margin:0 auto;border-radius:12px;">
      <h1 style="color:#fff;font-size:24px;text-align:center;">Assessment Complete!</h1>
      <div style="background:#0d1526;border-radius:12px;padding:24px;text-align:center;margin:24px 0;">
        <p style="color:#94a3b8;font-size:14px;margin-bottom:8px;">Your Compliance Score</p>
        <p style="color:${scoreColor};font-size:56px;font-weight:bold;margin:0;">${score}%</p>
        <p style="color:#64748b;font-size:12px;">of applicable controls implemented</p>
      </div>
      ${topGaps.length > 0 ? `
      <div style="margin-bottom:24px;">
        <h3 style="color:#94a3b8;font-size:14px;font-weight:600;margin-bottom:8px;">Top Gaps to Address:</h3>
        <ul style="padding-left:20px;">${gapsHtml}</ul>
      </div>` : ''}
      <div style="text-align:center;">
        <a href="${APP_URL}/documents" style="background:#0066ff;color:#fff;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:600;display:inline-block;">Download Your SSP →</a>
      </div>
      <p style="color:#475569;font-size:12px;text-align:center;margin-top:32px;">Veridat by Compliance Core</p>
    </div>
    `
  )
}

export async function sendDocumentReadyEmail(to: string, firstName: string, docType: string) {
  return sendEmail(
    to,
    `Your ${docType} Document is Ready to Download`,
    `
    <div style="font-family:Inter,sans-serif;background:#0a0f1e;color:#f1f5f9;padding:40px;max-width:600px;margin:0 auto;border-radius:12px;">
      <h1 style="color:#fff;text-align:center;">Your ${docType} is Ready</h1>
      <p style="color:#94a3b8;text-align:center;line-height:1.6;">Your audit-ready document has been generated and is available for download.</p>
      <div style="text-align:center;margin:32px 0;">
        <a href="${APP_URL}/documents" style="background:#0066ff;color:#fff;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:600;display:inline-block;">Download Now →</a>
      </div>
      <p style="color:#475569;font-size:12px;text-align:center;margin-top:32px;">Veridat by Compliance Core</p>
    </div>
    `
  )
}

export async function sendPaymentFailedEmail(to: string, firstName: string) {
  return sendEmail(
    to,
    'Action Required — Payment Failed for Veridat',
    `
    <div style="font-family:Inter,sans-serif;background:#0a0f1e;color:#f1f5f9;padding:40px;max-width:600px;margin:0 auto;border-radius:12px;">
      <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);border-radius:10px;padding:16px;margin-bottom:24px;text-align:center;">
        <p style="color:#ef4444;font-weight:600;margin:0;">⚠️ Payment Failed</p>
      </div>
      <h1 style="color:#fff;text-align:center;">Hi ${firstName}, your payment didn't go through</h1>
      <p style="color:#94a3b8;text-align:center;line-height:1.6;">Your Veridat subscription payment failed. Please update your payment method to keep access to your compliance tools.</p>
      <div style="text-align:center;margin:32px 0;">
        <a href="${APP_URL}/settings/billing" style="background:#ef4444;color:#fff;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:600;display:inline-block;">Update Payment Method →</a>
      </div>
      <p style="color:#475569;font-size:12px;text-align:center;margin-top:32px;">Veridat by Compliance Core</p>
    </div>
    `
  )
}
