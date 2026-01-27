#!/bin/bash

# ==============================================================================
# NIST 800-171 Configuration Management Security Check
# ==============================================================================
#
# Control 3.4.6: Employ the principle of least functionality
# Control 3.4.7: Restrict, disable, or prevent nonessential programs
# Control 3.4.8: Apply deny-by-exception policy
#
# This script checks for:
# 1. Unused dependencies
# 2. Unprotected API routes
# 3. Hardcoded secrets
# 4. Security misconfigurations
#
# Usage: ./scripts/lockdown-check.sh [--fix]
#
# ==============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Counters
ERRORS=0
WARNINGS=0
PASSED=0

# Fix mode
FIX_MODE=false
if [[ "$1" == "--fix" ]]; then
    FIX_MODE=true
fi

# ==============================================================================
# Helper Functions
# ==============================================================================

print_header() {
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  $1${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
}

print_pass() {
    echo -e "${GREEN}  ✓ PASS:${NC} $1"
    ((PASSED++))
}

print_warn() {
    echo -e "${YELLOW}  ⚠ WARN:${NC} $1"
    ((WARNINGS++))
}

print_fail() {
    echo -e "${RED}  ✗ FAIL:${NC} $1"
    ((ERRORS++))
}

print_info() {
    echo -e "${BLUE}  ℹ INFO:${NC} $1"
}

# ==============================================================================
# Check 1: Unused Dependencies
# ==============================================================================

check_unused_dependencies() {
    print_header "CHECK 1: Unused Dependencies (Control 3.4.6)"
    
    if ! command -v npx &> /dev/null; then
        print_warn "npx not found, skipping dependency check"
        return
    fi
    
    print_info "Running depcheck for unused dependencies..."
    
    # Create temporary depcheck config
    cat > .depcheckrc.json << 'EOF'
{
  "ignorePatterns": ["dist", ".next", "node_modules"],
  "ignoreMatches": [
    "autoprefixer",
    "postcss",
    "tailwindcss",
    "@types/*",
    "eslint*",
    "typescript"
  ]
}
EOF
    
    # Run depcheck
    UNUSED=$(npx depcheck --json 2>/dev/null || echo '{"dependencies":[],"devDependencies":[]}')
    
    # Parse results
    UNUSED_DEPS=$(echo "$UNUSED" | grep -o '"dependencies":\[[^]]*\]' | grep -o '"[^"]*"' | tr -d '"' | grep -v "^dependencies$" || true)
    
    if [[ -z "$UNUSED_DEPS" ]]; then
        print_pass "No unused production dependencies found"
    else
        print_warn "Potentially unused dependencies found:"
        echo "$UNUSED_DEPS" | while read -r dep; do
            echo "         - $dep"
        done
        
        if [[ "$FIX_MODE" == true ]]; then
            print_info "Run 'npm uninstall <package>' to remove unused dependencies"
        fi
    fi
    
    # Cleanup
    rm -f .depcheckrc.json
}

# ==============================================================================
# Check 2: Unprotected API Routes
# ==============================================================================

check_api_routes() {
    print_header "CHECK 2: API Route Protection (Control 3.1.1)"
    
    print_info "Scanning API routes for authentication checks..."
    
    # Find all route.ts files in app/api
    API_ROUTES=$(find app/api -name "route.ts" 2>/dev/null || true)
    
    if [[ -z "$API_ROUTES" ]]; then
        print_info "No API routes found in app/api/"
        return
    fi
    
    UNPROTECTED=0
    
    while IFS= read -r route; do
        # Check if route has authentication
        if ! grep -q "getUser\|getSession\|auth\|supabase\.auth" "$route" 2>/dev/null; then
            # Check if it's a public route (auth callback, etc.)
            if [[ "$route" == *"/auth/"* ]]; then
                print_info "Public auth route (OK): $route"
            else
                print_fail "No auth check found: $route"
                ((UNPROTECTED++))
            fi
        else
            print_pass "Auth protected: $route"
        fi
    done <<< "$API_ROUTES"
    
    if [[ $UNPROTECTED -eq 0 ]]; then
        print_pass "All API routes have authentication checks"
    fi
}

# ==============================================================================
# Check 3: Server Actions Protection
# ==============================================================================

check_server_actions() {
    print_header "CHECK 3: Server Actions Protection"
    
    print_info "Scanning server actions for 'use server' directive..."
    
    # Find all action files
    ACTION_FILES=$(find app -name "*action*.ts" -o -name "*actions*.ts" 2>/dev/null || true)
    
    if [[ -z "$ACTION_FILES" ]]; then
        print_info "No action files found"
        return
    fi
    
    while IFS= read -r action; do
        # Check for 'use server' directive
        if grep -q "'use server'\|\"use server\"" "$action" 2>/dev/null; then
            print_pass "Has 'use server': $action"
        else
            print_fail "Missing 'use server': $action"
        fi
        
        # Check for auth
        if grep -q "getUser\|getSession\|auth\|supabase\.auth" "$action" 2>/dev/null; then
            print_pass "Has auth check: $action"
        else
            print_warn "No visible auth check: $action"
        fi
    done <<< "$ACTION_FILES"
}

# ==============================================================================
# Check 4: Hardcoded Secrets
# ==============================================================================

check_hardcoded_secrets() {
    print_header "CHECK 4: Hardcoded Secrets (Control 3.13.16)"
    
    print_info "Scanning for potential hardcoded secrets..."
    
    # Patterns to search for
    SECRET_PATTERNS=(
        "sk-[a-zA-Z0-9]{20,}"           # OpenAI keys
        "sk_live_[a-zA-Z0-9]{20,}"      # Stripe keys
        "ghp_[a-zA-Z0-9]{36}"           # GitHub tokens
        "eyJ[a-zA-Z0-9_-]*\.[a-zA-Z0-9_-]*\.[a-zA-Z0-9_-]*"  # JWT tokens
        "AKIA[0-9A-Z]{16}"              # AWS access keys
        "password\s*=\s*['\"][^'\"]+['\"]"  # Password assignments
        "secret\s*=\s*['\"][^'\"]+['\"]"    # Secret assignments
        "api_key\s*=\s*['\"][^'\"]+['\"]"   # API key assignments
    )
    
    FOUND_SECRETS=0
    
    # Files to scan (exclude node_modules, .next, etc.)
    FILES_TO_SCAN=$(find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" \) \
        -not -path "./node_modules/*" \
        -not -path "./.next/*" \
        -not -path "./dist/*" \
        -not -path "./.git/*" \
        -not -name "package-lock.json" \
        2>/dev/null)
    
    for pattern in "${SECRET_PATTERNS[@]}"; do
        MATCHES=$(grep -rn -E "$pattern" $FILES_TO_SCAN 2>/dev/null | grep -v "process\.env\|\.env\|example\|placeholder\|your-" || true)
        
        if [[ -n "$MATCHES" ]]; then
            print_fail "Potential secret found matching pattern: $pattern"
            echo "$MATCHES" | head -5 | while read -r match; do
                echo "         $match"
            done
            ((FOUND_SECRETS++))
        fi
    done
    
    if [[ $FOUND_SECRETS -eq 0 ]]; then
        print_pass "No hardcoded secrets detected"
    fi
    
    # Check .env files are gitignored
    if [[ -f ".gitignore" ]]; then
        if grep -q "\.env" .gitignore; then
            print_pass ".env files are in .gitignore"
        else
            print_fail ".env files are NOT in .gitignore"
        fi
    else
        print_warn "No .gitignore file found"
    fi
    
    # Check for .env files that shouldn't be committed
    ENV_FILES=$(find . -maxdepth 2 -name ".env" -o -name ".env.local" -o -name ".env.production" 2>/dev/null | grep -v node_modules || true)
    
    if [[ -n "$ENV_FILES" ]]; then
        while IFS= read -r envfile; do
            if git ls-files --error-unmatch "$envfile" &>/dev/null; then
                print_fail "Env file is tracked by git: $envfile"
            else
                print_pass "Env file not tracked: $envfile"
            fi
        done <<< "$ENV_FILES"
    fi
}

# ==============================================================================
# Check 5: Security Headers
# ==============================================================================

check_security_headers() {
    print_header "CHECK 5: Security Headers (Control 3.13.8)"
    
    print_info "Checking next.config for security headers..."
    
    CONFIG_FILE=""
    if [[ -f "next.config.ts" ]]; then
        CONFIG_FILE="next.config.ts"
    elif [[ -f "next.config.js" ]]; then
        CONFIG_FILE="next.config.js"
    fi
    
    if [[ -z "$CONFIG_FILE" ]]; then
        print_warn "No next.config file found"
        return
    fi
    
    # Check for security headers
    HEADERS_TO_CHECK=(
        "X-Frame-Options"
        "X-Content-Type-Options"
        "X-XSS-Protection"
        "Referrer-Policy"
        "Content-Security-Policy"
        "Strict-Transport-Security"
    )
    
    for header in "${HEADERS_TO_CHECK[@]}"; do
        if grep -q "$header" "$CONFIG_FILE" 2>/dev/null; then
            print_pass "Header configured: $header"
        else
            case "$header" in
                "Content-Security-Policy"|"Strict-Transport-Security")
                    print_warn "Header not found (recommended): $header"
                    ;;
                *)
                    print_fail "Header not found (required): $header"
                    ;;
            esac
        fi
    done
}

# ==============================================================================
# Check 6: Taint API Configuration
# ==============================================================================

check_taint_api() {
    print_header "CHECK 6: React Taint API (Control 3.13.16)"
    
    print_info "Verifying Taint API configuration..."
    
    CONFIG_FILE=""
    if [[ -f "next.config.ts" ]]; then
        CONFIG_FILE="next.config.ts"
    elif [[ -f "next.config.js" ]]; then
        CONFIG_FILE="next.config.js"
    fi
    
    if [[ -z "$CONFIG_FILE" ]]; then
        print_fail "No next.config file found"
        return
    fi
    
    if grep -q "taint.*true\|taint: true" "$CONFIG_FILE" 2>/dev/null; then
        print_pass "Taint API is enabled in $CONFIG_FILE"
    else
        print_fail "Taint API is NOT enabled in $CONFIG_FILE"
    fi
    
    # Check for taint usage in DAL
    if [[ -d "lib/dal" ]]; then
        TAINT_USAGE=$(grep -r "experimental_taint" lib/dal/ 2>/dev/null || true)
        if [[ -n "$TAINT_USAGE" ]]; then
            print_pass "Taint API is being used in DAL"
        else
            print_warn "No Taint API usage found in lib/dal/"
        fi
    fi
}

# ==============================================================================
# Check 7: RLS Policies
# ==============================================================================

check_rls_policies() {
    print_header "CHECK 7: Row Level Security (Control 3.1.1)"
    
    print_info "Checking for RLS policy definitions..."
    
    # Find SQL files
    SQL_FILES=$(find . -name "*.sql" -not -path "./node_modules/*" 2>/dev/null || true)
    
    if [[ -z "$SQL_FILES" ]]; then
        print_warn "No SQL files found"
        return
    fi
    
    # Tables that should have RLS
    TABLES_TO_CHECK=(
        "documents"
        "analyses"
        "audit_logs"
        "users"
    )
    
    for table in "${TABLES_TO_CHECK[@]}"; do
        if grep -rq "ENABLE ROW LEVEL SECURITY.*$table\|$table.*ENABLE ROW LEVEL SECURITY\|ROW LEVEL SECURITY.*ON.*$table" $SQL_FILES 2>/dev/null; then
            print_pass "RLS enabled for table: $table"
        else
            print_warn "RLS not found for table: $table"
        fi
    done
    
    # Check for auth.uid() usage
    if grep -rq "auth\.uid()" $SQL_FILES 2>/dev/null; then
        print_pass "Policies use auth.uid() for user isolation"
    else
        print_fail "No auth.uid() found in RLS policies"
    fi
}

# ==============================================================================
# Check 8: Audit Logging
# ==============================================================================

check_audit_logging() {
    print_header "CHECK 8: Audit Logging (Control 3.3.1)"
    
    print_info "Verifying audit logging implementation..."
    
    if [[ -f "lib/dal/audit.ts" ]]; then
        print_pass "Audit logging module exists: lib/dal/audit.ts"
        
        # Check for hardcoded action types
        if grep -q "AUDIT_ACTIONS\s*=" lib/dal/audit.ts 2>/dev/null; then
            print_pass "Hardcoded AUDIT_ACTIONS found"
        else
            print_warn "No hardcoded AUDIT_ACTIONS constant found"
        fi
        
        # Check for INSERT-only mention
        if grep -q "INSERT.ONLY\|INSERT-ONLY\|insert.only\|tamper" lib/dal/audit.ts 2>/dev/null; then
            print_pass "INSERT-ONLY policy documented"
        else
            print_warn "INSERT-ONLY policy not clearly documented"
        fi
    else
        print_fail "Audit logging module not found: lib/dal/audit.ts"
    fi
}

# ==============================================================================
# Check 9: Session Management
# ==============================================================================

check_session_management() {
    print_header "CHECK 9: Session Management (Control 3.1.11)"
    
    print_info "Checking session timeout configuration..."
    
    if [[ -f "middleware.ts" ]]; then
        # Check for session timeout
        if grep -q "SESSION_TIMEOUT\|inactivity\|timeout\|15.*minute\|900" middleware.ts 2>/dev/null; then
            print_pass "Session timeout configured in middleware.ts"
        else
            print_warn "No session timeout found in middleware.ts"
        fi
        
        # Check for auth check
        if grep -q "getUser\|getSession\|supabase" middleware.ts 2>/dev/null; then
            print_pass "Authentication check in middleware"
        else
            print_fail "No authentication check in middleware"
        fi
    else
        print_fail "middleware.ts not found"
    fi
}

# ==============================================================================
# Summary Report
# ==============================================================================

print_summary() {
    print_header "SECURITY CHECK SUMMARY"
    
    TOTAL=$((PASSED + WARNINGS + ERRORS))
    
    echo ""
    echo -e "  ${GREEN}Passed:${NC}   $PASSED"
    echo -e "  ${YELLOW}Warnings:${NC} $WARNINGS"
    echo -e "  ${RED}Errors:${NC}   $ERRORS"
    echo -e "  ${BLUE}Total:${NC}    $TOTAL checks"
    echo ""
    
    if [[ $ERRORS -gt 0 ]]; then
        echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        echo -e "${RED}  SECURITY CHECK FAILED - $ERRORS error(s) must be resolved${NC}"
        echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        exit 1
    elif [[ $WARNINGS -gt 0 ]]; then
        echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        echo -e "${YELLOW}  SECURITY CHECK PASSED WITH WARNINGS${NC}"
        echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        exit 0
    else
        echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        echo -e "${GREEN}  ALL SECURITY CHECKS PASSED${NC}"
        echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
        exit 0
    fi
}

# ==============================================================================
# Main Execution
# ==============================================================================

main() {
    echo ""
    echo -e "${BLUE}╔══════════════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${BLUE}║     GUARDRAIL COMPLIANCE - NIST 800-171 SECURITY LOCKDOWN CHECK         ║${NC}"
    echo -e "${BLUE}║                                                                          ║${NC}"
    echo -e "${BLUE}║     Configuration Management Controls: 3.4.6, 3.4.7, 3.4.8              ║${NC}"
    echo -e "${BLUE}╚══════════════════════════════════════════════════════════════════════════╝${NC}"
    
    if [[ "$FIX_MODE" == true ]]; then
        echo -e "${YELLOW}Running in FIX MODE - will suggest fixes${NC}"
    fi
    
    # Run all checks
    check_unused_dependencies
    check_api_routes
    check_server_actions
    check_hardcoded_secrets
    check_security_headers
    check_taint_api
    check_rls_policies
    check_audit_logging
    check_session_management
    
    # Print summary
    print_summary
}

# Run main function
main "$@"
