import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = 'Veridat <noreply@compliancecore.io>'
const REPLY_TO = 'support@compliancecore.io'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://veridat.compliancecore.io'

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

interface EmailLogEntry {
  user_id: string
  template: EmailTemplate
  sent_at: string
  status: 'sent' | 'failed'
  error?: string
}

function getWelcomeHtml(name: string, companyName: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:560px;margin:40px auto;padding:0 20px;">
    <div style="text-align:center;margin-bottom:32px;">
      <div style="display:inline-flex;align-items:center;gap:8px;padding:8px 16px;background:rgba(0,102,255,0.1);border-radius:8px;border:1px solid rgba(0,102,255,0.2);">
        <span style="font-size:20px;">🛡️</span>
        <span style="color:#fff;font-weight:700;font-size:18px;">Veridat</span>
        <span style="color:#60a5fa;font-size:12px;">by Compliance Core</span>
      </div>
    </div>
    <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:40px;">
      <h1 style="color:#fff;font-size:24px;font-weight:700;margin:0 0 8px;">Welcome to Veridat, ${name}!</h1>
      <p style="color:#94a3b8;font-size:15px;margin:0 0 24px;">You've taken the first step toward CMMC compliance for ${companyName}. Here's how to get started:</p>
      
      <div style="space-y:16px;">
        ${[
          ['1', 'Start Your Assessment', 'Answer plain English questions about your security controls — takes about 2 hours.'],
          ['2', 'Review Your Score', 'See your compliance score and identify which gaps to fix first.'],
          ['3', 'Download Your SSP', 'Auto-generate your System Security Plan, ready for your CMMC assessor.'],
        ].map(([num, title, desc]) => `
        <div style="display:flex;gap:16px;padding:16px;background:rgba(255,255,255,0.04);border-radius:8px;margin-bottom:12px;">
          <div style="width:28px;height:28px;border-radius:50%;background:rgba(0,102,255,0.2);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <span style="color:#0066ff;font-weight:700;font-size:13px;">${num}</span>
          </div>
          <div>
            <p style="color:#fff;font-weight:600;font-size:14px;margin:0 0 4px;">${title}</p>
            <p style="color:#64748b;font-size:13px;margin:0;">${desc}</p>
          </div>
        </div>`).join('')}
      </div>
      
      <a href="${APP_URL}/assessment" style="display:block;text-align:center;background:#0066ff;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 24px;border-radius:8px;margin-top:24px;">
        Start Your Assessment →
      </a>
    </div>
    <p style="text-align:center;color:#334155;font-size:12px;margin-top:24px;">
      Veridat by Compliance Core · <a href="${APP_URL}" style="color:#475569;">compliancecore.io</a>
    </p>
  </div>
</body>
</html>`
}

function getAssessmentCompleteHtml(name: string, score: number, totalControls: number): string {
  const percent = Math.round((score / totalControls) * 100)
  const scoreColor = percent >= 80 ? '#4ade80' : percent >= 50 ? '#fbbf24' : '#f87171'

  return `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:560px;margin:40px auto;padding:0 20px;">
    <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:40px;">
      <h1 style="color:#fff;font-size:24px;font-weight:700;margin:0 0 8px;">Assessment Complete, ${name}!</h1>
      
      <div style="text-align:center;padding:24px;background:rgba(0,102,255,0.06);border-radius:8px;margin:24px 0;">
        <div style="font-size:48px;font-weight:700;color:${scoreColor};">${score}<span style="font-size:24px;color:#64748b;">/${totalControls}</span></div>
        <div style="color:#94a3b8;font-size:14px;margin-top:4px;">Controls Passed · ${percent}% Compliant</div>
      </div>
      
      <p style="color:#94a3b8;font-size:14px;margin:0 0 24px;">Your System Security Plan is ready to generate. Download your SSP to get audit-ready documentation for your CMMC assessment.</p>
      
      <a href="${APP_URL}/documents" style="display:block;text-align:center;background:#0066ff;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 24px;border-radius:8px;">
        Download Your SSP →
      </a>
    </div>
  </div>
</body>
</html>`
}

function getDocumentReadyHtml(name: string, docType: string): string {
  return `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:560px;margin:40px auto;padding:0 20px;">
    <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:40px;">
      <h1 style="color:#fff;font-size:24px;font-weight:700;margin:0 0 8px;">Your ${docType} is Ready</h1>
      <p style="color:#94a3b8;font-size:14px;margin:0 0 24px;">Hi ${name}, your ${docType} document has been generated and is ready for download. This document has been formatted to meet CMMC assessor requirements.</p>
      
      <a href="${APP_URL}/documents" style="display:block;text-align:center;background:#0066ff;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 24px;border-radius:8px;">
        Download Now →
      </a>
    </div>
  </div>
</body>
</html>`
}

function getPaymentFailedHtml(name: string): string {
  return `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:560px;margin:40px auto;padding:0 20px;">
    <div style="background:#0d1526;border:1px solid rgba(239,68,68,0.3);border-radius:12px;padding:40px;">
      <div style="width:48px;height:48px;background:rgba(239,68,68,0.15);border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:16px;">
        <span style="color:#f87171;font-size:20px;">⚠️</span>
      </div>
      <h1 style="color:#fff;font-size:24px;font-weight:700;margin:0 0 8px;">Action Required: Payment Failed</h1>
      <p style="color:#94a3b8;font-size:14px;margin:0 0 16px;">Hi ${name}, we were unable to process your Veridat subscription payment. Please update your payment method to continue accessing your compliance documents.</p>
      
      <a href="${APP_URL}/settings?tab=billing" style="display:block;text-align:center;background:#ef4444;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 24px;border-radius:8px;">
        Update Payment Method →
      </a>
    </div>
  </div>
</body>
</html>`
}

function getMonthlyReminderHtml(name: string, companyName: string, score: number): string {
  const percent = Math.round((score / 110) * 100)
  return `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0a0f1e;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:560px;margin:40px auto;padding:0 20px;">
    <div style="background:#0d1526;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:40px;">
      <h1 style="color:#fff;font-size:20px;font-weight:700;margin:0 0 8px;">${companyName} — Monthly CMMC Status</h1>
      <p style="color:#94a3b8;font-size:14px;margin:0 0 20px;">Hi ${name}, here's your monthly compliance check-in.</p>
      
      <div style="background:rgba(0,102,255,0.06);border-radius:8px;padding:16px;margin-bottom:20px;">
        <div style="color:#60a5fa;font-size:12px;margin-bottom:4px;">Current Compliance Score</div>
        <div style="color:#fff;font-size:28px;font-weight:700;">${score}/110 <span style="font-size:14px;color:#64748b;">(${percent}%)</span></div>
      </div>
      
      <p style="color:#94a3b8;font-size:14px;margin:0 0 20px;">Cyber threats evolve. Update your assessment to ensure your compliance documentation stays current.</p>
      
      <a href="${APP_URL}/dashboard" style="display:block;text-align:center;background:#0066ff;color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 24px;border-radius:8px;">
        View Dashboard →
      </a>
    </div>
  </div>
</body>
</html>`
}

function getEmailSubject(template: EmailTemplate, data: Record<string, string | number>): string {
  switch (template) {
    case 'welcome':
      return 'Welcome to Veridat — Let\'s Get You CMMC Ready'
    case 'assessment_complete':
      return `Your CMMC Assessment is Complete — Score: ${data.score}/110`
    case 'document_ready':
      return `Your ${data.docType} Document is Ready to Download`
    case 'payment_failed':
      return 'Action Required — Payment Failed for Veridat'
    case 'monthly_reminder':
      return `${data.companyName} — Your Monthly CMMC Status Update`
    default:
      return 'Veridat Notification'
  }
}

function getEmailHtml(template: EmailTemplate, data: Record<string, string | number>): string {
  switch (template) {
    case 'welcome':
      return getWelcomeHtml(String(data.name), String(data.companyName || 'your organization'))
    case 'assessment_complete':
      return getAssessmentCompleteHtml(String(data.name), Number(data.score), Number(data.totalControls || 110))
    case 'document_ready':
      return getDocumentReadyHtml(String(data.name), String(data.docType || 'SSP'))
    case 'payment_failed':
      return getPaymentFailedHtml(String(data.name))
    case 'monthly_reminder':
      return getMonthlyReminderHtml(String(data.name), String(data.companyName), Number(data.score || 0))
    default:
      return '<p>Veridat notification</p>'
  }
}

export async function sendEmail({ to, template, data }: SendEmailOptions): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      reply_to: REPLY_TO,
      to,
      subject: getEmailSubject(template, data),
      html: getEmailHtml(template, data),
    })

    if (error) {
      console.error('Resend error:', error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('Email send error:', message)
    return { success: false, error: message }
  }
}
