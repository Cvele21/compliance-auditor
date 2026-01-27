/**
 * Data Access Layer (DAL) - Server-Side Only
 * 
 * CMMC Level 2 Compliance: All database access MUST go through this layer.
 * This ensures:
 * - Server-side authentication checks on every query
 * - No direct database calls from client components
 * - Centralized audit logging
 * - Consistent error handling
 * 
 * IMPORTANT: Never import these functions in 'use client' components.
 */

export * from './documents'
export * from './analyses'
export * from './audit'
export * from './users'
