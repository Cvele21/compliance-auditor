import type { ControlFamily } from '@/lib/types'

export const CONTROL_FAMILIES: ControlFamily[] = [
  {
    id: 'AC',
    name: 'Access Control',
    abbreviation: 'AC',
    controlCount: 22,
    questions: [
      'Do you control who can access your company\'s systems and data?',
      'Do employees only have access to the information they need for their job?',
      'Do you use unique usernames for every employee (no shared logins)?',
      'Do you require multi-factor authentication (MFA) to log into systems?',
      'Do you have a process to immediately remove access when someone leaves?',
      'Do you control access for remote workers and contractors separately?',
      'Do you limit access to sensitive data on mobile or personal devices?',
    ],
  },
  {
    id: 'AT',
    name: 'Awareness and Training',
    abbreviation: 'AT',
    controlCount: 3,
    questions: [
      'Do you train employees on cybersecurity threats and best practices?',
      'Do employees receive training before accessing sensitive systems?',
      'Do you train staff specifically on how to handle controlled information (CUI)?',
    ],
  },
  {
    id: 'AU',
    name: 'Audit and Accountability',
    abbreviation: 'AU',
    controlCount: 9,
    questions: [
      'Do your systems automatically log who accesses what and when?',
      'Do you review security logs regularly for suspicious activity?',
      'Are your logs protected from being tampered with or deleted?',
      'Do you retain logs for at least 90 days?',
      'Do you have alerts set up for unusual or unauthorized access attempts?',
    ],
  },
  {
    id: 'CM',
    name: 'Configuration Management',
    abbreviation: 'CM',
    controlCount: 9,
    questions: [
      'Do you maintain a list of all hardware and software used in your company?',
      'Do you have a standard secure configuration for all company devices?',
      'Do you control which software employees are allowed to install?',
      'Do you track and approve all changes made to your IT systems?',
      'Do you regularly scan systems for unauthorized software or changes?',
    ],
  },
  {
    id: 'IA',
    name: 'Identification and Authentication',
    abbreviation: 'IA',
    controlCount: 11,
    questions: [
      'Does every user and device have a unique ID to access your systems?',
      'Do you enforce strong password requirements (length, complexity)?',
      'Do passwords expire and require regular changes?',
      'Do you use multi-factor authentication for all privileged accounts?',
      'Do you have a process for securely managing and storing passwords?',
    ],
  },
  {
    id: 'IR',
    name: 'Incident Response',
    abbreviation: 'IR',
    controlCount: 3,
    questions: [
      'Do you have a written incident response plan for security breaches?',
      'Do you test your incident response plan at least once per year?',
      'Do you have a process to report security incidents to appropriate parties?',
    ],
  },
  {
    id: 'MA',
    name: 'Maintenance',
    abbreviation: 'MA',
    controlCount: 6,
    questions: [
      'Do you have a schedule for regular maintenance of IT systems?',
      'Is remote maintenance performed securely with monitored sessions?',
      'Do you control and log who performs maintenance on your systems?',
    ],
  },
  {
    id: 'MP',
    name: 'Media Protection',
    abbreviation: 'MP',
    controlCount: 9,
    questions: [
      'Do you control who can access removable media (USB drives, hard drives)?',
      'Do you sanitize or destroy media before disposal or reuse?',
      'Do you mark and label media that contains sensitive information?',
      'Do you encrypt data stored on portable devices and removable media?',
    ],
  },
  {
    id: 'PS',
    name: 'Personnel Security',
    abbreviation: 'PS',
    controlCount: 2,
    questions: [
      'Do you screen employees before giving access to sensitive systems?',
      'Do you have a process to immediately revoke access when someone is terminated?',
    ],
  },
  {
    id: 'PE',
    name: 'Physical Protection',
    abbreviation: 'PE',
    controlCount: 6,
    questions: [
      'Do you control physical access to your servers and IT infrastructure?',
      'Do you monitor and log physical access to sensitive areas?',
      'Do you protect systems from environmental threats (fire, flood, power)?',
      'Do you have a visitor policy for areas with sensitive equipment?',
    ],
  },
  {
    id: 'RA',
    name: 'Risk Assessment',
    abbreviation: 'RA',
    controlCount: 3,
    questions: [
      'Do you regularly assess cybersecurity risks to your organization?',
      'Do you scan your systems for known vulnerabilities regularly?',
      'Do you have a process to remediate vulnerabilities based on risk level?',
    ],
  },
  {
    id: 'CA',
    name: 'Security Assessment',
    abbreviation: 'CA',
    controlCount: 4,
    questions: [
      'Do you periodically assess the effectiveness of your security controls?',
      'Do you have a plan of action to fix identified security weaknesses?',
      'Do you monitor your systems continuously for security issues?',
      'Do you have a written system security plan (SSP) for your environment?',
    ],
  },
  {
    id: 'SC',
    name: 'System and Communications Protection',
    abbreviation: 'SC',
    controlCount: 16,
    questions: [
      'Do you separate your network into zones to limit access between systems?',
      'Do you encrypt data transmitted over public networks (HTTPS, VPN)?',
      'Do you use firewalls to control network traffic?',
      'Do you monitor network traffic for suspicious or unauthorized activity?',
      'Do you manage and secure all remote access connections with encryption?',
      'Do you use DNS filtering or web proxies to block malicious sites?',
    ],
  },
  {
    id: 'SI',
    name: 'System and Information Integrity',
    abbreviation: 'SI',
    controlCount: 7,
    questions: [
      'Do you use antivirus or endpoint protection on all company devices?',
      'Do you keep all software and operating systems updated with patches?',
      'Do you monitor systems for unauthorized changes or suspicious activity?',
      'Do you have spam filtering and email security controls in place?',
      'Do you alert staff to new security threats relevant to your systems?',
    ],
  },
]

export const TOTAL_CONTROLS = CONTROL_FAMILIES.reduce((sum, f) => sum + f.controlCount, 0)
export const TOTAL_QUESTIONS = CONTROL_FAMILIES.reduce((sum, f) => sum + f.questions.length, 0)
