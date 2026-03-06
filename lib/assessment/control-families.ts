import { ControlFamily } from '@/lib/types'

export const CONTROL_FAMILIES: ControlFamily[] = [
  {
    id: 'ac',
    name: 'Access Control',
    abbreviation: 'AC',
    controlCount: 22,
    questions: [
      { id: 'ac-1', controlId: 'AC.1.001', text: 'Do you control who can access your company\'s systems and data?', controlFamily: 'AC' },
      { id: 'ac-2', controlId: 'AC.1.002', text: 'Do employees only have access to the information they need for their job?', controlFamily: 'AC' },
      { id: 'ac-3', controlId: 'AC.1.003', text: 'Do you use unique usernames for every employee (no shared logins)?', controlFamily: 'AC' },
      { id: 'ac-4', controlId: 'AC.1.004', text: 'Do you require multi-factor authentication (MFA) to log into systems?', controlFamily: 'AC' },
      { id: 'ac-5', controlId: 'AC.2.005', text: 'Do you have a process to immediately remove access when someone leaves?', controlFamily: 'AC' },
      { id: 'ac-6', controlId: 'AC.2.006', text: 'Do you control access for remote workers and contractors separately?', controlFamily: 'AC' },
      { id: 'ac-7', controlId: 'AC.2.007', text: 'Do you limit access to sensitive data on mobile or personal devices?', controlFamily: 'AC' },
    ],
  },
  {
    id: 'at',
    name: 'Awareness and Training',
    abbreviation: 'AT',
    controlCount: 3,
    questions: [
      { id: 'at-1', controlId: 'AT.2.056', text: 'Do you train employees on cybersecurity threats and best practices?', controlFamily: 'AT' },
      { id: 'at-2', controlId: 'AT.2.057', text: 'Do employees receive training before accessing sensitive systems?', controlFamily: 'AT' },
      { id: 'at-3', controlId: 'AT.3.058', text: 'Do you train staff specifically on how to handle controlled information (CUI)?', controlFamily: 'AT' },
    ],
  },
  {
    id: 'au',
    name: 'Audit and Accountability',
    abbreviation: 'AU',
    controlCount: 9,
    questions: [
      { id: 'au-1', controlId: 'AU.2.041', text: 'Do your systems automatically log who accesses what and when?', controlFamily: 'AU' },
      { id: 'au-2', controlId: 'AU.2.042', text: 'Do you review security logs regularly for suspicious activity?', controlFamily: 'AU' },
      { id: 'au-3', controlId: 'AU.2.043', text: 'Are your logs protected from being tampered with or deleted?', controlFamily: 'AU' },
      { id: 'au-4', controlId: 'AU.2.044', text: 'Do you retain logs for at least 90 days?', controlFamily: 'AU' },
      { id: 'au-5', controlId: 'AU.3.045', text: 'Do you have alerts set up for unusual or unauthorized access attempts?', controlFamily: 'AU' },
    ],
  },
  {
    id: 'cm',
    name: 'Configuration Management',
    abbreviation: 'CM',
    controlCount: 9,
    questions: [
      { id: 'cm-1', controlId: 'CM.2.061', text: 'Do you maintain a list of all hardware and software used in your company?', controlFamily: 'CM' },
      { id: 'cm-2', controlId: 'CM.2.062', text: 'Do you have a standard secure configuration for all company devices?', controlFamily: 'CM' },
      { id: 'cm-3', controlId: 'CM.2.063', text: 'Do you control which software employees are allowed to install?', controlFamily: 'CM' },
      { id: 'cm-4', controlId: 'CM.2.064', text: 'Do you track and approve all changes made to your IT systems?', controlFamily: 'CM' },
      { id: 'cm-5', controlId: 'CM.3.067', text: 'Do you regularly scan systems for unauthorized software or changes?', controlFamily: 'CM' },
    ],
  },
  {
    id: 'ia',
    name: 'Identification and Authentication',
    abbreviation: 'IA',
    controlCount: 11,
    questions: [
      { id: 'ia-1', controlId: 'IA.1.076', text: 'Does every user and device have a unique ID to access your systems?', controlFamily: 'IA' },
      { id: 'ia-2', controlId: 'IA.1.077', text: 'Do you enforce strong password requirements (length, complexity)?', controlFamily: 'IA' },
      { id: 'ia-3', controlId: 'IA.2.078', text: 'Do passwords expire and require regular changes?', controlFamily: 'IA' },
      { id: 'ia-4', controlId: 'IA.2.079', text: 'Do you use multi-factor authentication for all privileged accounts?', controlFamily: 'IA' },
      { id: 'ia-5', controlId: 'IA.2.081', text: 'Do you have a process for securely managing and storing passwords?', controlFamily: 'IA' },
    ],
  },
  {
    id: 'ir',
    name: 'Incident Response',
    abbreviation: 'IR',
    controlCount: 3,
    questions: [
      { id: 'ir-1', controlId: 'IR.2.092', text: 'Do you have a written incident response plan for security breaches?', controlFamily: 'IR' },
      { id: 'ir-2', controlId: 'IR.2.093', text: 'Do you test your incident response plan at least once per year?', controlFamily: 'IR' },
      { id: 'ir-3', controlId: 'IR.2.094', text: 'Do you have a process to report security incidents to appropriate parties?', controlFamily: 'IR' },
    ],
  },
  {
    id: 'ma',
    name: 'Maintenance',
    abbreviation: 'MA',
    controlCount: 6,
    questions: [
      { id: 'ma-1', controlId: 'MA.2.111', text: 'Do you have a schedule for regular maintenance of IT systems?', controlFamily: 'MA' },
      { id: 'ma-2', controlId: 'MA.2.112', text: 'Is remote maintenance performed securely with monitored sessions?', controlFamily: 'MA' },
      { id: 'ma-3', controlId: 'MA.2.113', text: 'Do you control and log who performs maintenance on your systems?', controlFamily: 'MA' },
    ],
  },
  {
    id: 'mp',
    name: 'Media Protection',
    abbreviation: 'MP',
    controlCount: 9,
    questions: [
      { id: 'mp-1', controlId: 'MP.1.118', text: 'Do you control who can access removable media (USB drives, hard drives)?', controlFamily: 'MP' },
      { id: 'mp-2', controlId: 'MP.2.119', text: 'Do you sanitize or destroy media before disposal or reuse?', controlFamily: 'MP' },
      { id: 'mp-3', controlId: 'MP.2.120', text: 'Do you mark and label media that contains sensitive information?', controlFamily: 'MP' },
      { id: 'mp-4', controlId: 'MP.3.122', text: 'Do you encrypt data stored on portable devices and removable media?', controlFamily: 'MP' },
    ],
  },
  {
    id: 'ps',
    name: 'Personnel Security',
    abbreviation: 'PS',
    controlCount: 2,
    questions: [
      { id: 'ps-1', controlId: 'PS.2.127', text: 'Do you screen employees before giving access to sensitive systems?', controlFamily: 'PS' },
      { id: 'ps-2', controlId: 'PS.2.128', text: 'Do you have a process to immediately revoke access when someone is terminated?', controlFamily: 'PS' },
    ],
  },
  {
    id: 'pe',
    name: 'Physical Protection',
    abbreviation: 'PE',
    controlCount: 6,
    questions: [
      { id: 'pe-1', controlId: 'PE.1.131', text: 'Do you control physical access to your servers and IT infrastructure?', controlFamily: 'PE' },
      { id: 'pe-2', controlId: 'PE.1.132', text: 'Do you monitor and log physical access to sensitive areas?', controlFamily: 'PE' },
      { id: 'pe-3', controlId: 'PE.2.135', text: 'Do you protect systems from environmental threats (fire, flood, power)?', controlFamily: 'PE' },
      { id: 'pe-4', controlId: 'PE.3.136', text: 'Do you have a visitor policy for areas with sensitive equipment?', controlFamily: 'PE' },
    ],
  },
  {
    id: 'ra',
    name: 'Risk Assessment',
    abbreviation: 'RA',
    controlCount: 3,
    questions: [
      { id: 'ra-1', controlId: 'RA.2.141', text: 'Do you regularly assess cybersecurity risks to your organization?', controlFamily: 'RA' },
      { id: 'ra-2', controlId: 'RA.2.142', text: 'Do you scan your systems for known vulnerabilities regularly?', controlFamily: 'RA' },
      { id: 'ra-3', controlId: 'RA.3.144', text: 'Do you have a process to remediate vulnerabilities based on risk level?', controlFamily: 'RA' },
    ],
  },
  {
    id: 'ca',
    name: 'Security Assessment',
    abbreviation: 'CA',
    controlCount: 4,
    questions: [
      { id: 'ca-1', controlId: 'CA.2.157', text: 'Do you periodically assess the effectiveness of your security controls?', controlFamily: 'CA' },
      { id: 'ca-2', controlId: 'CA.2.158', text: 'Do you have a plan of action to fix identified security weaknesses?', controlFamily: 'CA' },
      { id: 'ca-3', controlId: 'CA.2.159', text: 'Do you monitor your systems continuously for security issues?', controlFamily: 'CA' },
      { id: 'ca-4', controlId: 'CA.3.161', text: 'Do you have a written system security plan (SSP) for your environment?', controlFamily: 'CA' },
    ],
  },
  {
    id: 'sc',
    name: 'System and Communications Protection',
    abbreviation: 'SC',
    controlCount: 16,
    questions: [
      { id: 'sc-1', controlId: 'SC.1.175', text: 'Do you separate your network into zones to limit access between systems?', controlFamily: 'SC' },
      { id: 'sc-2', controlId: 'SC.1.176', text: 'Do you encrypt data transmitted over public networks (HTTPS, VPN)?', controlFamily: 'SC' },
      { id: 'sc-3', controlId: 'SC.2.178', text: 'Do you use firewalls to control network traffic?', controlFamily: 'SC' },
      { id: 'sc-4', controlId: 'SC.2.179', text: 'Do you monitor network traffic for suspicious or unauthorized activity?', controlFamily: 'SC' },
      { id: 'sc-5', controlId: 'SC.3.180', text: 'Do you manage and secure all remote access connections with encryption?', controlFamily: 'SC' },
      { id: 'sc-6', controlId: 'SC.3.190', text: 'Do you use DNS filtering or web proxies to block malicious sites?', controlFamily: 'SC' },
    ],
  },
  {
    id: 'si',
    name: 'System and Information Integrity',
    abbreviation: 'SI',
    controlCount: 7,
    questions: [
      { id: 'si-1', controlId: 'SI.1.210', text: 'Do you use antivirus or endpoint protection on all company devices?', controlFamily: 'SI' },
      { id: 'si-2', controlId: 'SI.1.211', text: 'Do you keep all software and operating systems updated with patches?', controlFamily: 'SI' },
      { id: 'si-3', controlId: 'SI.2.214', text: 'Do you monitor systems for unauthorized changes or suspicious activity?', controlFamily: 'SI' },
      { id: 'si-4', controlId: 'SI.2.216', text: 'Do you have spam filtering and email security controls in place?', controlFamily: 'SI' },
      { id: 'si-5', controlId: 'SI.2.217', text: 'Do you alert staff to new security threats relevant to your systems?', controlFamily: 'SI' },
    ],
  },
]

export const TOTAL_CONTROLS = 110

export function calculateScore(answers: { answer: string }[]): {
  score: number
  total: number
  percentage: number
  gaps: number
} {
  let score = 0
  let applicable = 0
  let gaps = 0

  for (const a of answers) {
    if (a.answer === 'na') continue
    applicable++
    if (a.answer === 'yes') score++
    else if (a.answer === 'partial') score += 0.5
    else gaps++
  }

  return {
    score: Math.round(score),
    total: applicable,
    percentage: applicable > 0 ? Math.round((score / applicable) * 100) : 0,
    gaps,
  }
}
