import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Guardrail Compliance Platform Configuration
   * 
   * SECURITY: Enable experimental React Taint API to prevent
   * sensitive data from being accidentally exposed to client components.
   */
  experimental: {
    /**
     * React Taint API - Marks sensitive server data as "tainted"
     * so it cannot be passed to 'use client' components.
     * 
     * Protected data:
     * - OPENAI_API_KEY
     * - SUPABASE_SERVICE_ROLE_KEY
     * - Raw PII from database
     * - AI analysis responses containing sensitive findings
     */
    taint: true,
  },
  
  /**
   * Security headers for compliance
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
