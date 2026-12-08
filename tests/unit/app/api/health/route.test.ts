import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { GET } from '@/app/api/health/route';
import { db } from '@/lib/server/db';

// Mock the database
vi.mock('@/lib/server/db', () => ({
  db: {
    execute: vi.fn(),
  },
}));

describe('GET /api/health', () => {
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.clearAllMocks();
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
    vi.resetAllMocks();
  });

  it('returns healthy status when database is accessible', async () => {
    vi.mocked(db.execute).mockResolvedValueOnce({ rows: [{ '?column?': 1 }] } as never);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(data.status).toBe('ok');
    expect(data.checks.application).toBe('healthy');
    expect(data.checks.database).toBe('healthy');
    expect(data.checks.timestamp).toBeDefined();
  });

  it('returns degraded status when database is unavailable', async () => {
    vi.mocked(db.execute).mockRejectedValueOnce(new Error('Connection refused'));

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(503);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(data.status).toBe('degraded');
    expect(data.checks.application).toBe('healthy');
    expect(data.checks.database).toBe('unhealthy');
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      JSON.stringify({ level: 'error', event: 'health_check_failed' })
    );
  });

  it('does not expose sensitive information', async () => {
    vi.mocked(db.execute).mockResolvedValueOnce({ rows: [{ '?column?': 1 }] } as never);

    const response = await GET();
    const data = await response.json();
    const serialized = JSON.stringify(data);

    expect(serialized).not.toContain('password');
    expect(serialized).not.toContain('secret');
    expect(serialized).not.toContain('POSTGRES');
    expect(serialized).not.toContain('stack');
    expect(serialized).not.toContain('localhost');
  });
});
