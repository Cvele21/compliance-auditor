import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = 'Veridat <noreply@compliancecore.io>'

export interface SendEmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: SendEmailOptions) {
  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html,
    })

    if (error) {
      console.error('Email send error:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Email send exception:', error)
    return { success: false, error }
  }
}

export async function sendWelcomeEmail(to: string, name: string) {
  return sendEmail({
    to,
    subject: 'Welcome to Veridat — Let\'s Get You CMMC Ready',
    html: welcomeTemplate(name),
  })
}

export async function sendAssessmentCompleteEmail(to: string, name: string, score: number, totalControls: number) {
  return sendEmail({
    to,
    subject: `Your CMMC Assessment is Complete — Score: ${score}/${totalControls}`,
    html: assessmentCompleteTemplate(name, score, totalControls),
  })
}

export async function sendDocumentReadyEmail(to: string, name: string, documentType: string) {
  return sendEmail({
    to,
    subject: 'Your SSP Document is Ready to Download',
    html: documentReadyTemplate(name, documentType),
  })
}

export async function sendPaymentFailedEmail(to: string, name: string) {
  return sendEmail({
    to,
    subject: 'Action Required — Payment Failed for Veridat',
    html: paymentFailedTemplate(name),
  })
}

export async function sendMonthlyReminderEmail(to: string, name: string, companyName: string, score: number) {
  return sendEmail({
    to,
    subject: `${companyName} — Your Monthly CMMC Status Update`,
    html: monthlyReminderTemplate(name, companyName, score),
  })
}

function baseLayout(content: string) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#0a0f1e;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:40px 20px;">
    <div style="text-align:center;margin-bottom:32px;">
      <span style="font-size:24px;font-weight:bold;color:#ffffff;">&#x1F6E1; Veridat</span>
      <p style="color:#94a3b8;font-size:12px;margin:4px 0 0;">by Compliance Core</p>
    </div>
    <div style="background-color:#0d1526;border:1px solid #1e293b;border-radius:8px;padding:32px;">
      ${content}
    </div>
    <div style="text-align:center;margin-top:24px;">
      <p style="color:#64748b;font-size:12px;">&copy; ${new Date().getFullYear()} Compliance Core. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`
}

function ctaButton(text: string, url: string) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  return `<div style="text-align:center;margin:24px 0;">
    <a href="${appUrl}${url}" style="display:inline-block;background-color:#0066ff;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;">${text}</a>
  </div>`
}

function welcomeTemplate(name: string) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:22px;margin:0 0 16px;">Welcome to Veridat, ${name}!</h1>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 24px;">
      You've taken the first step toward CMMC Level 2 compliance. Here's how to get started:
    </p>
    <div style="margin-bottom:24px;">
      <div style="display:flex;align-items:flex-start;margin-bottom:16px;">
        <span style="background-color:#0066ff;color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:bold;margin-right:12px;flex-shrink:0;">1</span>
        <p style="color:#94a3b8;font-size:14px;margin:0;"><strong style="color:#fff;">Complete your assessment</strong> — Answer plain-English questions about your security practices.</p>
      </div>
      <div style="display:flex;align-items:flex-start;margin-bottom:16px;">
        <span style="background-color:#0066ff;color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:bold;margin-right:12px;flex-shrink:0;">2</span>
        <p style="color:#94a3b8;font-size:14px;margin:0;"><strong style="color:#fff;">Review your score</strong> — See which controls you pass and which need work.</p>
      </div>
      <div style="display:flex;align-items:flex-start;">
        <span style="background-color:#0066ff;color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:bold;margin-right:12px;flex-shrink:0;">3</span>
        <p style="color:#94a3b8;font-size:14px;margin:0;"><strong style="color:#fff;">Generate your SSP</strong> — Download an audit-ready System Security Plan.</p>
      </div>
    </div>
    ${ctaButton('Start Your Assessment', '/assessment')}
  `)
}

function assessmentCompleteTemplate(name: string, score: number, totalControls: number) {
  const percentage = Math.round((score / totalControls) * 100)
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:22px;margin:0 0 16px;">Assessment Complete!</h1>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 24px;">
      Great work, ${name}. Your CMMC Level 2 assessment has been submitted.
    </p>
    <div style="text-align:center;padding:24px;background-color:#1a2332;border-radius:8px;margin-bottom:24px;">
      <p style="font-size:48px;font-weight:bold;color:#ffffff;margin:0;">${score}<span style="font-size:20px;color:#94a3b8;">/${totalControls}</span></p>
      <p style="color:#94a3b8;font-size:14px;margin:8px 0 0;">${percentage}% compliant</p>
    </div>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 8px;">
      Your next step is to download your System Security Plan (SSP) document.
    </p>
    ${ctaButton('Download Your SSP', '/documents')}
  `)
}

function documentReadyTemplate(name: string, documentType: string) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:22px;margin:0 0 16px;">Your ${documentType} is Ready</h1>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 24px;">
      ${name}, your ${documentType} document has been generated and is ready for download.
    </p>
    <div style="padding:16px;background-color:#1a2332;border-radius:8px;margin-bottom:24px;">
      <p style="color:#ffffff;font-size:14px;font-weight:600;margin:0 0 8px;">Audit Tips:</p>
      <ul style="color:#94a3b8;font-size:13px;line-height:1.8;margin:0;padding-left:20px;">
        <li>Review all control implementation descriptions for accuracy</li>
        <li>Complete the hardware and software inventory tables</li>
        <li>Have your ISSO review before finalizing</li>
      </ul>
    </div>
    ${ctaButton('Download Now', '/documents')}
  `)
}

function paymentFailedTemplate(name: string) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:22px;margin:0 0 16px;">Payment Failed</h1>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 24px;">
      ${name}, we were unable to process your payment for Veridat. 
      Please update your payment method to continue accessing your compliance tools.
    </p>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 24px;">
      Your subscription will remain active for a grace period, but features may be 
      restricted if payment is not updated.
    </p>
    ${ctaButton('Update Payment Method', '/settings/billing')}
  `)
}

function monthlyReminderTemplate(name: string, companyName: string, score: number) {
  return baseLayout(`
    <h1 style="color:#ffffff;font-size:22px;margin:0 0 16px;">Monthly CMMC Status Update</h1>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 24px;">
      ${name}, here's your monthly compliance snapshot for ${companyName}.
    </p>
    <div style="text-align:center;padding:24px;background-color:#1a2332;border-radius:8px;margin-bottom:24px;">
      <p style="font-size:36px;font-weight:bold;color:#ffffff;margin:0;">Score: ${score}/110</p>
      <p style="color:#94a3b8;font-size:13px;margin:8px 0 0;">Last updated this month</p>
    </div>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;margin:0 0 8px;">
      We recommend updating your assessment quarterly or whenever you make 
      significant changes to your IT environment.
    </p>
    ${ctaButton('Update Assessment', '/assessment')}
  `)
}
