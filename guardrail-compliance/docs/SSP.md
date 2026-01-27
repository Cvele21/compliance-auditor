# System Security Plan (SSP)

## Guardrail Compliance Platform

**Document Version:** 1.0  
**Classification:** Controlled Unclassified Information (CUI)  
**Last Updated:** January 2026  
**Status:** DRAFT

---

## 1. System Identification

### 1.1 System Name
**Guardrail Compliance** - AI-Powered Cybersecurity Compliance Platform

### 1.2 System Categorization
- **Information Type:** Controlled Unclassified Information (CUI)
- **Impact Level:** Moderate
- **Applicable Framework:** NIST SP 800-171 Rev. 2

### 1.3 System Owner
[Organization Name]  
[Contact Information]

### 1.4 Authorizing Official
[Name and Title]

---

## 2. System Description

### 2.1 Purpose
Guardrail Compliance is a web-based platform that enables organizations to:
- Upload policy documents for automated compliance analysis
- Assess documents against NIST 800-171, CMMC 2.0, FedRAMP, and other frameworks
- Track compliance posture through real-time dashboards
- Maintain tamper-proof audit trails for regulatory requirements

### 2.2 System Functions
| Function | Description |
|----------|-------------|
| Document Upload | Secure ingestion of PDF, DOCX, and TXT files |
| AI Analysis | Automated compliance gap identification using GPT-4 |
| Risk Assessment | Severity scoring and control family mapping |
| Audit Logging | Immutable record of all user actions |
| Reporting | Compliance dashboards and export capabilities |

---

## 3. System Boundary

### 3.1 Authorization Boundary Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        GUARDRAIL COMPLIANCE BOUNDARY                         │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                         PRESENTATION TIER                            │   │
│  │                                                                      │   │
│  │   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐         │   │
│  │   │   Vercel     │    │   Next.js    │    │   React      │         │   │
│  │   │   Edge       │◄──►│   App Router │◄──►│   Components │         │   │
│  │   │   Network    │    │   (SSR)      │    │   (CSR)      │         │   │
│  │   └──────────────┘    └──────────────┘    └──────────────┘         │   │
│  │         │                    │                                      │   │
│  │         │ HTTPS/TLS 1.3     │ Server Actions                       │   │
│  │         ▼                    ▼                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                 │                                           │
│                                 │ Authenticated API Calls                   │
│                                 ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                          DATA TIER                                   │   │
│  │                                                                      │   │
│  │   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐         │   │
│  │   │   Supabase   │    │   Supabase   │    │   Supabase   │         │   │
│  │   │   Auth       │◄──►│   PostgreSQL │◄──►│   Storage    │         │   │
│  │   │   (JWT)      │    │   (RLS)      │    │   (Private)  │         │   │
│  │   └──────────────┘    └──────────────┘    └──────────────┘         │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                 │                                           │
│                                 │ API Calls (Server-Side Only)              │
│                                 ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                       EXTERNAL SERVICES                              │   │
│  │                                                                      │   │
│  │   ┌──────────────┐                                                  │   │
│  │   │   OpenAI     │  ◄── Taint API Protected                        │   │
│  │   │   GPT-4      │      API Key Never Exposed to Client            │   │
│  │   │   API        │                                                  │   │
│  │   └──────────────┘                                                  │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

LEGEND:
───────
◄──► = Bidirectional Data Flow
─── = Unidirectional Data Flow
[ ] = System Component
```

### 3.2 Boundary Components

| Component | Provider | Location | Data Processed |
|-----------|----------|----------|----------------|
| **Web Application** | Vercel | Edge Network (Global) | User sessions, UI rendering |
| **Authentication** | Supabase Auth | AWS (us-east-1) | User credentials, JWT tokens |
| **Database** | Supabase PostgreSQL | AWS (us-east-1) | Documents, analyses, audit logs |
| **File Storage** | Supabase Storage | AWS (us-east-1) | Uploaded documents |
| **AI Processing** | OpenAI API | Azure (External) | Document text for analysis |

### 3.3 Data Flow Description

1. **User Authentication Flow**
   - User submits credentials via HTTPS
   - Supabase Auth validates and issues JWT
   - JWT stored in secure HTTP-only cookie
   - All subsequent requests include JWT for verification

2. **Document Upload Flow**
   - User uploads file via secure form
   - Server Action validates file type/size
   - File stored in private Supabase bucket
   - Database record created with user_id
   - Audit log entry inserted

3. **Analysis Flow**
   - Server retrieves document from storage
   - Text extracted server-side (never client)
   - OpenAI API called with compliance prompt
   - Response tainted to prevent client exposure
   - Sanitized results saved to database
   - Audit log entries for start/complete/fail

### 3.4 External Connections

| Connection | Purpose | Protocol | Authentication |
|------------|---------|----------|----------------|
| Vercel ↔ User Browser | Web application access | HTTPS/TLS 1.3 | Session cookie |
| Vercel ↔ Supabase | Database operations | HTTPS/TLS 1.2+ | Service key + RLS |
| Vercel ↔ OpenAI | AI analysis | HTTPS/TLS 1.2+ | API key (tainted) |

---

## 4. Security Control Implementation

### 4.1 Control 3.1.1 - Limit System Access to Authorized Users

**Requirement:** Limit information system access to authorized users, processes acting on behalf of authorized users, or devices (including other information systems).

**Implementation:**

#### 4.1.1 Authentication Layer (Supabase Auth)

```typescript
// All authenticated routes require valid session
export async function middleware(request: NextRequest) {
  const supabase = createServerClient(/* config */);
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user && isProtectedRoute(request.pathname)) {
    return NextResponse.redirect('/login');
  }
}
```

**Controls Applied:**
- Email/password authentication with NIST-compliant password policy
- JWT tokens with configurable expiration
- Secure HTTP-only cookies prevent XSS token theft
- Session refresh handled automatically

#### 4.1.2 Authorization Layer (Row Level Security)

```sql
-- Every table enforces user isolation
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only access own documents"
  ON documents FOR ALL
  USING (auth.uid() = user_id);
```

**Controls Applied:**
- Database-level enforcement (cannot be bypassed by application bugs)
- User ID extracted from verified JWT
- Applies to SELECT, INSERT, UPDATE, DELETE operations
- No cross-user data access possible

#### 4.1.3 Process Authorization

```typescript
// Data Access Layer enforces authentication
export async function getDocuments(): Promise<ApiResponse<Document[]>> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { success: false, error: 'Unauthorized' };
  }
  
  // RLS automatically filters to user's data
  const { data, error } = await supabase.from('documents').select('*');
  return { success: true, data };
}
```

**Verification Evidence:**
- [ ] Authentication logs show all access attempts
- [ ] RLS policies tested with cross-user queries
- [ ] Penetration test confirms no unauthorized access

---

### 4.2 Control 3.1.11 - Session Termination

**Requirement:** Terminate (automatically) a user session after a defined condition.

**Implementation:**

```typescript
// middleware.ts - 15-minute inactivity timeout
const SESSION_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes

export async function middleware(request: NextRequest) {
  const lastActivity = getLastActivityTimestamp(request);
  const now = Date.now();
  
  if (lastActivity && (now - lastActivity) > SESSION_TIMEOUT_MS) {
    // Force session termination
    await supabase.auth.signOut();
    return redirectToLogin('Session expired due to inactivity');
  }
  
  // Update activity timestamp
  response.cookies.set('last_activity', now.toString(), {
    httpOnly: true,
    secure: true,
    sameSite: 'strict'
  });
}
```

**Session Timeout Policy:**
| Condition | Action | Timeout |
|-----------|--------|---------|
| User inactivity | Auto logout | 15 minutes |
| Browser close | Session ends | Immediate |
| Manual logout | Session invalidated | Immediate |
| Token expiration | Force re-auth | 1 hour |

---

### 4.3 Control 3.3.1 - Audit Events

**Requirement:** Create, protect, and retain information system audit records.

**Implementation:**

```typescript
// Immutable audit logging
export const AUDIT_ACTIONS = {
  UPLOAD_DOC: 'UPLOAD_DOC',
  START_ANALYSIS: 'START_ANALYSIS',
  COMPLETE_ANALYSIS: 'COMPLETE_ANALYSIS',
  FAIL_ANALYSIS: 'FAIL_ANALYSIS',
  // ... hardcoded action types
} as const;

// No UPDATE or DELETE RLS policies on audit_logs
CREATE POLICY "Insert only for audit logs"
  ON audit_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);
-- Note: No UPDATE or DELETE policies = tamper-proof
```

**Audit Record Contents:**
- User ID (who)
- Action type (what)
- Resource ID (which object)
- Timestamp (when)
- IP address (where)
- Risk level (CMMC metadata)

---

### 4.4 Control 3.5.3 - Multi-Factor Authentication

**Requirement:** Use multifactor authentication for local and network access to privileged accounts.

**Implementation Status:** PLANNED

**MFA Implementation Plan:**

```typescript
// lib/auth/mfa.ts - TOTP Setup
interface TOTPSetup {
  secret: string;
  qrCodeUrl: string;
  backupCodes: string[];
}

export async function enableMFA(userId: string): Promise<TOTPSetup> {
  // Generate TOTP secret
  const secret = generateTOTPSecret();
  
  // Generate QR code for authenticator app
  const qrCodeUrl = generateQRCode(secret, userEmail);
  
  // Generate backup codes
  const backupCodes = generateBackupCodes(10);
  
  // Store encrypted in user profile
  await storeUserMFAConfig(userId, {
    totpSecret: encrypt(secret),
    backupCodes: hashAll(backupCodes),
    enabledAt: new Date()
  });
  
  return { secret, qrCodeUrl, backupCodes };
}

export async function verifyMFA(userId: string, code: string): Promise<boolean> {
  const config = await getUserMFAConfig(userId);
  
  // Verify TOTP code
  if (verifyTOTP(config.totpSecret, code)) {
    return true;
  }
  
  // Check backup codes
  if (await verifyBackupCode(userId, code)) {
    return true;
  }
  
  // Log failed attempt
  await logAuditEvent({
    action: AUDIT_ACTIONS.MFA_FAILED,
    userId,
    details: { reason: 'Invalid code' }
  });
  
  return false;
}
```

**MFA Enforcement Rules:**
| User Type | MFA Required | Enforcement |
|-----------|--------------|-------------|
| Standard User | Recommended | Optional |
| Admin User | Required | Enforced |
| API Access | Required | Enforced |

---

## 5. Risk Assessment Summary

### 5.1 Identified Risks

| Risk ID | Description | Likelihood | Impact | Mitigation |
|---------|-------------|------------|--------|------------|
| R-001 | Unauthorized data access | Low | High | RLS + Auth |
| R-002 | API key exposure | Low | Critical | Taint API |
| R-003 | Audit log tampering | Very Low | High | INSERT-only RLS |
| R-004 | Session hijacking | Low | High | HTTP-only cookies |
| R-005 | AI data leakage | Medium | Medium | Server-side only |

### 5.2 Residual Risks

| Risk ID | Description | Accepted By | Date |
|---------|-------------|-------------|------|
| R-005 | OpenAI processes document text | [Pending] | [Pending] |

---

## 6. Continuous Monitoring

### 6.1 Monitoring Activities

| Activity | Frequency | Responsible Party |
|----------|-----------|-------------------|
| Audit log review | Daily | Security Team |
| Access control review | Monthly | System Owner |
| Vulnerability scanning | Weekly | DevSecOps |
| Penetration testing | Annually | Third Party |
| Security training | Annually | All Users |

### 6.2 Metrics

| Metric | Target | Current |
|--------|--------|---------|
| Failed login attempts | < 100/day | Monitoring |
| Audit log coverage | 100% | 100% |
| Session timeout compliance | 100% | Implementing |
| MFA adoption | > 90% | Planned |

---

## 7. Plan of Action and Milestones (POA&M)

| ID | Weakness | Control | Target Date | Status |
|----|----------|---------|-------------|--------|
| POA-001 | MFA not enforced | 3.5.3 | Q2 2026 | Planned |
| POA-002 | No vulnerability scanning | 3.11.2 | Q1 2026 | Planned |
| POA-003 | Backup procedures | 3.8.9 | Q1 2026 | Planned |

---

## 8. Signature Page

### System Owner Authorization

I have reviewed this System Security Plan and authorize the operation of Guardrail Compliance.

**System Owner:**  
Name: _______________________  
Signature: ___________________  
Date: _______________________

### Authorizing Official Approval

I have reviewed this System Security Plan and approve the security posture of Guardrail Compliance.

**Authorizing Official:**  
Name: _______________________  
Signature: ___________________  
Date: _______________________

---

## Appendices

### Appendix A: Acronyms

| Acronym | Definition |
|---------|------------|
| CUI | Controlled Unclassified Information |
| DAL | Data Access Layer |
| JWT | JSON Web Token |
| MFA | Multi-Factor Authentication |
| POA&M | Plan of Action and Milestones |
| RLS | Row Level Security |
| SSP | System Security Plan |
| TOTP | Time-based One-Time Password |

### Appendix B: References

- NIST SP 800-171 Rev. 2
- CMMC 2.0 Assessment Guide
- Supabase Security Documentation
- Vercel Security Whitepaper

### Appendix C: Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Jan 2026 | System | Initial draft |
