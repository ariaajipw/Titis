import { test, expect } from '@playwright/test';

test.describe('Health endpoint', () => {
  test('returns healthy status', async ({ request }) => {
    const response = await request.get('/api/health');
    expect(response.ok()).toBeTruthy();

    const data = await response.json();
    expect(data.status).toBe('ok');
    expect(data.checks).toBeDefined();
    expect(data.checks.application).toBe('healthy');
    expect(data.checks.database).toBeDefined();
    expect(data.checks.timestamp).toBeDefined();
    expect(response.headers()['cache-control']).toBe('no-store');
  });

  test('does not expose sensitive information', async ({ request }) => {
    const response = await request.get('/api/health');
    const body = await response.text();

    expect(body).not.toContain('password');
    expect(body).not.toContain('secret');
    expect(body).not.toContain('POSTGRES');
    expect(body).not.toContain('stack');
    expect(body).not.toContain('localhost');
  });
});
