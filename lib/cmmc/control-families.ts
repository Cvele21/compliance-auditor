import type { ControlFamily } from '@/lib/types'

export const CONTROL_FAMILIES: ControlFamily[] = [
  {
    id: 'AC',
    name: 'Access Control',
    shortName: 'AC',
    controlCount: 22,
    description: 'Limit system access to authorized users and the types of transactions and functions authorized users are permitted to execute.',
    questions: [
      { id: 'AC.1', text: 'Do you control who can access your company\'s systems and data?', controlRef: 'AC.1.001' },
      { id: 'AC.2', text: 'Do employees only have access to the information they need for their job (least privilege)?', controlRef: 'AC.1.002' },
      { id: 'AC.3', text: 'Do you use unique usernames for every employee (no shared logins)?', controlRef: 'AC.2.005' },
      { id: 'AC.4', text: 'Do you require multi-factor authentication (MFA) to log into systems?', controlRef: 'AC.3.012' },
      { id: 'AC.5', text: 'Do you have a process to immediately remove access when someone leaves the company?', controlRef: 'AC.2.006' },
      { id: 'AC.6', text: 'Do you control access for remote workers and contractors separately from internal employees?', controlRef: 'AC.2.007' },
      { id: 'AC.7', text: 'Do you limit access to sensitive data on mobile or personal devices?', controlRef: 'AC.3.019' },
    ],
  },
  {
    id: 'AT',
    name: 'Awareness & Training',
    shortName: 'AT',
    controlCount: 3,
    description: 'Ensure personnel are aware of security risks and are trained to carry out their responsibilities.',
    questions: [
      { id: 'AT.1', text: 'Do you train employees on cybersecurity threats and best practices at least annually?', controlRef: 'AT.2.056' },
      { id: 'AT.2', text: 'Do employees receive security training before accessing sensitive systems?', controlRef: 'AT.2.057' },
      { id: 'AT.3', text: 'Do you train staff specifically on how to handle Controlled Unclassified Information (CUI)?', controlRef: 'AT.3.058' },
    ],
  },
  {
    id: 'AU',
    name: 'Audit & Accountability',
    shortName: 'AU',
    controlCount: 9,
    description: 'Create and retain system audit logs to enable detection, investigation, and reporting of unlawful activity.',
    questions: [
      { id: 'AU.1', text: 'Do your systems automatically log who accesses what and when?', controlRef: 'AU.2.041' },
      { id: 'AU.2', text: 'Do you review security logs regularly for suspicious activity?', controlRef: 'AU.2.042' },
      { id: 'AU.3', text: 'Are your logs protected from being tampered with or deleted?', controlRef: 'AU.3.045' },
      { id: 'AU.4', text: 'Do you retain security logs for at least 90 days?', controlRef: 'AU.3.046' },
      { id: 'AU.5', text: 'Do you have alerts set up for unusual or unauthorized access attempts?', controlRef: 'AU.3.048' },
    ],
  },
  {
    id: 'CM',
    name: 'Configuration Management',
    shortName: 'CM',
    controlCount: 9,
    description: 'Establish and maintain baseline configurations and inventories of your systems.',
    questions: [
      { id: 'CM.1', text: 'Do you maintain a list (inventory) of all hardware and software used in your company?', controlRef: 'CM.2.061' },
      { id: 'CM.2', text: 'Do you have a standard secure configuration (hardening baseline) for all company devices?', controlRef: 'CM.2.062' },
      { id: 'CM.3', text: 'Do you control which software employees are allowed to install (application whitelisting)?', controlRef: 'CM.3.068' },
      { id: 'CM.4', text: 'Do you track and approve all changes made to your IT systems (change management)?', controlRef: 'CM.3.069' },
      { id: 'CM.5', text: 'Do you regularly scan systems for unauthorized software or configuration changes?', controlRef: 'CM.2.064' },
    ],
  },
  {
    id: 'IA',
    name: 'Identification & Authentication',
    shortName: 'IA',
    controlCount: 11,
    description: 'Identify system users, processes, and devices and authenticate their identities before granting access.',
    questions: [
      { id: 'IA.1', text: 'Does every user and device have a unique ID to access your systems?', controlRef: 'IA.1.076' },
      { id: 'IA.2', text: 'Do you enforce strong password requirements (minimum length, complexity)?', controlRef: 'IA.1.077' },
      { id: 'IA.3', text: 'Do passwords expire and require regular changes?', controlRef: 'IA.2.078' },
      { id: 'IA.4', text: 'Do you use multi-factor authentication (MFA) for all privileged/admin accounts?', controlRef: 'IA.3.083' },
      { id: 'IA.5', text: 'Do you have a process for securely managing and storing passwords (password manager or PAM tool)?', controlRef: 'IA.2.079' },
    ],
  },
  {
    id: 'IR',
    name: 'Incident Response',
    shortName: 'IR',
    controlCount: 3,
    description: 'Establish operational incident-handling capabilities for your systems.',
    questions: [
      { id: 'IR.1', text: 'Do you have a written incident response plan for security breaches?', controlRef: 'IR.2.092' },
      { id: 'IR.2', text: 'Do you test your incident response plan at least once per year?', controlRef: 'IR.2.093' },
      { id: 'IR.3', text: 'Do you have a process to report security incidents to the appropriate parties (e.g., DoD, prime contractor)?', controlRef: 'IR.2.093' },
    ],
  },
  {
    id: 'MA',
    name: 'Maintenance',
    shortName: 'MA',
    controlCount: 6,
    description: 'Perform maintenance on your systems and provide controls on the tools and personnel performing that maintenance.',
    questions: [
      { id: 'MA.1', text: 'Do you have a scheduled maintenance program for IT systems?', controlRef: 'MA.2.111' },
      { id: 'MA.2', text: 'Is remote maintenance performed securely with monitored and recorded sessions?', controlRef: 'MA.2.112' },
      { id: 'MA.3', text: 'Do you control and log who performs maintenance on your systems?', controlRef: 'MA.3.115' },
    ],
  },
  {
    id: 'MP',
    name: 'Media Protection',
    shortName: 'MP',
    controlCount: 9,
    description: 'Protect system media containing CUI, both paper and digital.',
    questions: [
      { id: 'MP.1', text: 'Do you control who can access removable media (USB drives, external hard drives)?', controlRef: 'MP.2.119' },
      { id: 'MP.2', text: 'Do you sanitize (wipe) or destroy media before disposal or reuse?', controlRef: 'MP.2.120' },
      { id: 'MP.3', text: 'Do you mark and label media that contains sensitive information?', controlRef: 'MP.2.121' },
      { id: 'MP.4', text: 'Do you encrypt data stored on portable devices and removable media?', controlRef: 'MP.3.122' },
    ],
  },
  {
    id: 'PS',
    name: 'Personnel Security',
    shortName: 'PS',
    controlCount: 2,
    description: 'Screen individuals prior to authorizing access and ensure ongoing compliance.',
    questions: [
      { id: 'PS.1', text: 'Do you screen (background check) employees before giving access to sensitive systems or CUI?', controlRef: 'PS.2.127' },
      { id: 'PS.2', text: 'Do you have a formal process to immediately revoke all access when someone is terminated?', controlRef: 'PS.2.128' },
    ],
  },
  {
    id: 'PE',
    name: 'Physical Protection',
    shortName: 'PE',
    controlCount: 6,
    description: 'Limit physical access to your systems and the facilities in which they reside.',
    questions: [
      { id: 'PE.1', text: 'Do you control physical access to your servers and IT infrastructure (locked room, badge access)?', controlRef: 'PE.1.131' },
      { id: 'PE.2', text: 'Do you monitor and log physical access to sensitive areas?', controlRef: 'PE.2.135' },
      { id: 'PE.3', text: 'Do you protect systems from environmental threats (fire suppression, UPS, flood protection)?', controlRef: 'PE.1.133' },
      { id: 'PE.4', text: 'Do you have a visitor escort and sign-in policy for areas with sensitive equipment?', controlRef: 'PE.1.132' },
    ],
  },
  {
    id: 'RA',
    name: 'Risk Assessment',
    shortName: 'RA',
    controlCount: 3,
    description: 'Periodically assess the risk to your operations, assets, and individuals.',
    questions: [
      { id: 'RA.1', text: 'Do you regularly assess cybersecurity risks to your organization (formal risk assessment)?', controlRef: 'RA.2.141' },
      { id: 'RA.2', text: 'Do you scan your systems for known vulnerabilities regularly (vulnerability scanning)?', controlRef: 'RA.2.142' },
      { id: 'RA.3', text: 'Do you have a process to remediate vulnerabilities based on risk level and timelines?', controlRef: 'RA.3.144' },
    ],
  },
  {
    id: 'CA',
    name: 'Security Assessment',
    shortName: 'CA',
    controlCount: 4,
    description: 'Periodically assess security controls to determine effectiveness and develop plans of action.',
    questions: [
      { id: 'CA.1', text: 'Do you periodically assess the effectiveness of your security controls?', controlRef: 'CA.2.157' },
      { id: 'CA.2', text: 'Do you have a Plan of Action & Milestones (POA&M) to fix identified security weaknesses?', controlRef: 'CA.2.158' },
      { id: 'CA.3', text: 'Do you monitor your systems continuously for security issues?', controlRef: 'CA.3.161' },
      { id: 'CA.4', text: 'Do you have a written System Security Plan (SSP) for your environment?', controlRef: 'CA.2.157' },
    ],
  },
  {
    id: 'SC',
    name: 'System & Communications Protection',
    shortName: 'SC',
    controlCount: 16,
    description: 'Monitor, control, and protect communications at external boundaries and key internal boundaries.',
    questions: [
      { id: 'SC.1', text: 'Do you separate your network into segments/zones to limit access between systems (network segmentation)?', controlRef: 'SC.1.175' },
      { id: 'SC.2', text: 'Do you encrypt all data transmitted over public networks (HTTPS, TLS, VPN)?', controlRef: 'SC.3.177' },
      { id: 'SC.3', text: 'Do you use firewalls to control inbound and outbound network traffic?', controlRef: 'SC.1.176' },
      { id: 'SC.4', text: 'Do you monitor network traffic for suspicious or unauthorized activity (IDS/IPS)?', controlRef: 'SC.3.180' },
      { id: 'SC.5', text: 'Do you manage and secure all remote access connections with encryption (VPN, zero trust)?', controlRef: 'SC.3.185' },
      { id: 'SC.6', text: 'Do you use DNS filtering or web proxies to block access to malicious sites?', controlRef: 'SC.3.192' },
    ],
  },
  {
    id: 'SI',
    name: 'System & Information Integrity',
    shortName: 'SI',
    controlCount: 7,
    description: 'Identify, report, and correct information and system flaws in a timely manner.',
    questions: [
      { id: 'SI.1', text: 'Do you use antivirus or endpoint protection on all company devices?', controlRef: 'SI.1.210' },
      { id: 'SI.2', text: 'Do you keep all software and operating systems updated with security patches?', controlRef: 'SI.1.211' },
      { id: 'SI.3', text: 'Do you monitor systems for unauthorized changes or suspicious activity (file integrity monitoring)?', controlRef: 'SI.2.214' },
      { id: 'SI.4', text: 'Do you have spam filtering and email security controls in place?', controlRef: 'SI.1.213' },
      { id: 'SI.5', text: 'Do you alert staff to new security threats and vulnerabilities relevant to your systems?', controlRef: 'SI.2.217' },
    ],
  },
]

export const TOTAL_QUESTIONS = CONTROL_FAMILIES.reduce(
  (acc, family) => acc + family.questions.length,
  0
)

export function calculateScore(answers: Record<string, { answer: string }>): number {
  let score = 0
  for (const { answer } of Object.values(answers)) {
    if (answer === 'yes') score += 1
    else if (answer === 'partial') score += 0.5
  }
  return Math.round(score)
}
