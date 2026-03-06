export type AnswerValue = 'yes' | 'no' | 'partial' | 'na' | null

export interface Question {
  id: string
  text: string
  controlId: string
}

export interface ControlFamily {
  id: string
  name: string
  shortName: string
  controlCount: number
  questions: Question[]
}

export interface AssessmentAnswer {
  questionId: string
  value: AnswerValue
  notes: string
}

export interface Assessment {
  id: string
  user_id: string
  status: 'draft' | 'completed'
  answers: Record<string, AssessmentAnswer>
  score: number | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export const CONTROL_FAMILIES: ControlFamily[] = [
  {
    id: 'AC',
    name: 'Access Control',
    shortName: 'AC',
    controlCount: 22,
    questions: [
      { id: 'AC-1', controlId: 'AC.1.001', text: 'Do you control who can access your company\'s systems and data?' },
      { id: 'AC-2', controlId: 'AC.1.002', text: 'Do employees only have access to the information they need for their job?' },
      { id: 'AC-3', controlId: 'AC.2.005', text: 'Do you use unique usernames for every employee (no shared logins)?' },
      { id: 'AC-4', controlId: 'AC.2.006', text: 'Do you require multi-factor authentication (MFA) to log into systems?' },
      { id: 'AC-5', controlId: 'AC.2.007', text: 'Do you have a process to immediately remove access when someone leaves?' },
      { id: 'AC-6', controlId: 'AC.2.013', text: 'Do you control access for remote workers and contractors separately?' },
      { id: 'AC-7', controlId: 'AC.2.016', text: 'Do you limit access to sensitive data on mobile or personal devices?' },
    ],
  },
  {
    id: 'AT',
    name: 'Awareness & Training',
    shortName: 'AT',
    controlCount: 3,
    questions: [
      { id: 'AT-1', controlId: 'AT.2.056', text: 'Do you train employees on cybersecurity threats and best practices?' },
      { id: 'AT-2', controlId: 'AT.2.057', text: 'Do employees receive training before accessing sensitive systems?' },
      { id: 'AT-3', controlId: 'AT.3.058', text: 'Do you train staff specifically on how to handle controlled information (CUI)?' },
    ],
  },
  {
    id: 'AU',
    name: 'Audit & Accountability',
    shortName: 'AU',
    controlCount: 9,
    questions: [
      { id: 'AU-1', controlId: 'AU.2.041', text: 'Do your systems automatically log who accesses what and when?' },
      { id: 'AU-2', controlId: 'AU.2.042', text: 'Do you review security logs regularly for suspicious activity?' },
      { id: 'AU-3', controlId: 'AU.3.045', text: 'Are your logs protected from being tampered with or deleted?' },
      { id: 'AU-4', controlId: 'AU.3.046', text: 'Do you retain logs for at least 90 days?' },
      { id: 'AU-5', controlId: 'AU.3.048', text: 'Do you have alerts set up for unusual or unauthorized access attempts?' },
    ],
  },
  {
    id: 'CM',
    name: 'Configuration Management',
    shortName: 'CM',
    controlCount: 9,
    questions: [
      { id: 'CM-1', controlId: 'CM.2.061', text: 'Do you maintain a list of all hardware and software used in your company?' },
      { id: 'CM-2', controlId: 'CM.2.062', text: 'Do you have a standard secure configuration for all company devices?' },
      { id: 'CM-3', controlId: 'CM.2.063', text: 'Do you control which software employees are allowed to install?' },
      { id: 'CM-4', controlId: 'CM.2.064', text: 'Do you track and approve all changes made to your IT systems?' },
      { id: 'CM-5', controlId: 'CM.3.068', text: 'Do you regularly scan systems for unauthorized software or changes?' },
    ],
  },
  {
    id: 'IA',
    name: 'Identification & Authentication',
    shortName: 'IA',
    controlCount: 11,
    questions: [
      { id: 'IA-1', controlId: 'IA.1.076', text: 'Does every user and device have a unique ID to access your systems?' },
      { id: 'IA-2', controlId: 'IA.1.077', text: 'Do you enforce strong password requirements (length, complexity)?' },
      { id: 'IA-3', controlId: 'IA.3.083', text: 'Do passwords expire and require regular changes?' },
      { id: 'IA-4', controlId: 'IA.3.085', text: 'Do you use multi-factor authentication for all privileged accounts?' },
      { id: 'IA-5', controlId: 'IA.3.086', text: 'Do you have a process for securely managing and storing passwords?' },
    ],
  },
  {
    id: 'IR',
    name: 'Incident Response',
    shortName: 'IR',
    controlCount: 3,
    questions: [
      { id: 'IR-1', controlId: 'IR.2.092', text: 'Do you have a written incident response plan for security breaches?' },
      { id: 'IR-2', controlId: 'IR.2.093', text: 'Do you test your incident response plan at least once per year?' },
      { id: 'IR-3', controlId: 'IR.3.098', text: 'Do you have a process to report security incidents to appropriate parties?' },
    ],
  },
  {
    id: 'MA',
    name: 'Maintenance',
    shortName: 'MA',
    controlCount: 6,
    questions: [
      { id: 'MA-1', controlId: 'MA.2.111', text: 'Do you have a schedule for regular maintenance of IT systems?' },
      { id: 'MA-2', controlId: 'MA.2.112', text: 'Is remote maintenance performed securely with monitored sessions?' },
      { id: 'MA-3', controlId: 'MA.2.113', text: 'Do you control and log who performs maintenance on your systems?' },
    ],
  },
  {
    id: 'MP',
    name: 'Media Protection',
    shortName: 'MP',
    controlCount: 9,
    questions: [
      { id: 'MP-1', controlId: 'MP.1.118', text: 'Do you control who can access removable media (USB drives, hard drives)?' },
      { id: 'MP-2', controlId: 'MP.2.120', text: 'Do you sanitize or destroy media before disposal or reuse?' },
      { id: 'MP-3', controlId: 'MP.2.121', text: 'Do you mark and label media that contains sensitive information?' },
      { id: 'MP-4', controlId: 'MP.3.122', text: 'Do you encrypt data stored on portable devices and removable media?' },
    ],
  },
  {
    id: 'PS',
    name: 'Personnel Security',
    shortName: 'PS',
    controlCount: 2,
    questions: [
      { id: 'PS-1', controlId: 'PS.2.127', text: 'Do you screen employees before giving access to sensitive systems?' },
      { id: 'PS-2', controlId: 'PS.3.132', text: 'Do you have a process to immediately revoke access when someone is terminated?' },
    ],
  },
  {
    id: 'PE',
    name: 'Physical Protection',
    shortName: 'PE',
    controlCount: 6,
    questions: [
      { id: 'PE-1', controlId: 'PE.1.131', text: 'Do you control physical access to your servers and IT infrastructure?' },
      { id: 'PE-2', controlId: 'PE.2.135', text: 'Do you monitor and log physical access to sensitive areas?' },
      { id: 'PE-3', controlId: 'PE.3.136', text: 'Do you protect systems from environmental threats (fire, flood, power)?' },
      { id: 'PE-4', controlId: 'PE.3.137', text: 'Do you have a visitor policy for areas with sensitive equipment?' },
    ],
  },
  {
    id: 'RA',
    name: 'Risk Assessment',
    shortName: 'RA',
    controlCount: 3,
    questions: [
      { id: 'RA-1', controlId: 'RA.2.141', text: 'Do you regularly assess cybersecurity risks to your organization?' },
      { id: 'RA-2', controlId: 'RA.2.142', text: 'Do you scan your systems for known vulnerabilities regularly?' },
      { id: 'RA-3', controlId: 'RA.3.144', text: 'Do you have a process to remediate vulnerabilities based on risk level?' },
    ],
  },
  {
    id: 'CA',
    name: 'Security Assessment',
    shortName: 'CA',
    controlCount: 4,
    questions: [
      { id: 'CA-1', controlId: 'CA.2.157', text: 'Do you periodically assess the effectiveness of your security controls?' },
      { id: 'CA-2', controlId: 'CA.2.158', text: 'Do you have a plan of action to fix identified security weaknesses?' },
      { id: 'CA-3', controlId: 'CA.2.159', text: 'Do you monitor your systems continuously for security issues?' },
      { id: 'CA-4', controlId: 'CA.3.161', text: 'Do you have a written system security plan (SSP) for your environment?' },
    ],
  },
  {
    id: 'SC',
    name: 'System & Communications Protection',
    shortName: 'SC',
    controlCount: 16,
    questions: [
      { id: 'SC-1', controlId: 'SC.1.175', text: 'Do you separate your network into zones to limit access between systems?' },
      { id: 'SC-2', controlId: 'SC.3.177', text: 'Do you encrypt data transmitted over public networks (HTTPS, VPN)?' },
      { id: 'SC-3', controlId: 'SC.3.180', text: 'Do you use firewalls to control network traffic?' },
      { id: 'SC-4', controlId: 'SC.3.181', text: 'Do you monitor network traffic for suspicious or unauthorized activity?' },
      { id: 'SC-5', controlId: 'SC.3.182', text: 'Do you manage and secure all remote access connections with encryption?' },
      { id: 'SC-6', controlId: 'SC.3.185', text: 'Do you use DNS filtering or web proxies to block malicious sites?' },
    ],
  },
  {
    id: 'SI',
    name: 'System & Information Integrity',
    shortName: 'SI',
    controlCount: 7,
    questions: [
      { id: 'SI-1', controlId: 'SI.1.210', text: 'Do you use antivirus or endpoint protection on all company devices?' },
      { id: 'SI-2', controlId: 'SI.1.211', text: 'Do you keep all software and operating systems updated with patches?' },
      { id: 'SI-3', controlId: 'SI.2.214', text: 'Do you monitor systems for unauthorized changes or suspicious activity?' },
      { id: 'SI-4', controlId: 'SI.2.216', text: 'Do you have spam filtering and email security controls in place?' },
      { id: 'SI-5', controlId: 'SI.3.218', text: 'Do you alert staff to new security threats relevant to your systems?' },
    ],
  },
]

export function calculateScore(answers: Record<string, AssessmentAnswer>): number {
  let totalPoints = 0
  let applicableControls = 0

  CONTROL_FAMILIES.forEach(family => {
    family.questions.forEach(question => {
      const answer = answers[question.id]
      if (!answer || answer.value === null) return
      if (answer.value === 'na') return

      applicableControls++
      if (answer.value === 'yes') totalPoints += 1
      if (answer.value === 'partial') totalPoints += 0.5
    })
  })

  if (applicableControls === 0) return 0
  return Math.round((totalPoints / applicableControls) * 100)
}
