import { NextResponse } from 'next/server';
import { sql } from 'drizzle-orm';
import { db } from '@/lib/server/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const checks = {
    application: 'healthy' as const,
    database: 'unknown' as 'healthy' | 'unhealthy' | 'unknown',
    timestamp: new Date().toISOString(),
  };

  try {
    // Connectivity check only. No business tables are required.
    await db.execute(sql`SELECT 1`);
    checks.database = 'healthy';
  } catch {
    checks.database = 'unhealthy';
    // Structured, non-sensitive log. Do not log connection strings, SQL,
    // credentials, stack traces, or request data.
    console.error(JSON.stringify({ level: 'error', event: 'health_check_failed' }));
  }

  const isHealthy = checks.database === 'healthy';

  return NextResponse.json(
    {
      status: isHealthy ? 'ok' : 'degraded',
      checks,
    },
    {
      status: isHealthy ? 200 : 503,
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
