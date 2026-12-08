import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getEnv, resetEnvCache } from '@/lib/env';

describe('Environment validation', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
    resetEnvCache();
  });

  afterEach(() => {
    process.env = originalEnv;
    resetEnvCache();
  });

  it('validates required environment variables with defaults', () => {
    // Set minimal required env vars
    process.env.NODE_ENV = 'development';
    process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000';
    process.env.POSTGRES_HOST = 'localhost';
    process.env.POSTGRES_PORT = '5433';
    process.env.POSTGRES_USER = 'titis_dev';
    process.env.POSTGRES_PASSWORD = 'titis_dev_password';
    process.env.POSTGRES_DB = 'titis_dev';

    const env = getEnv();

    expect(env.NODE_ENV).toBe('development');
    expect(env.NEXT_PUBLIC_APP_URL).toBe('http://localhost:3000');
    expect(env.POSTGRES_HOST).toBe('localhost');
    expect(env.POSTGRES_PORT).toBe(5433);
    expect(env.POSTGRES_USER).toBe('titis_dev');
    expect(env.POSTGRES_DB).toBe('titis_dev');
  });

  it('uses defaults when optional variables are not set', () => {
    process.env.NODE_ENV = 'development';
    process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000';

    const env = getEnv();

    expect(env.POSTGRES_HOST).toBe('localhost');
    expect(env.POSTGRES_PORT).toBe(5433);
    expect(env.POSTGRES_USER).toBe('titis_dev');
    expect(env.POSTGRES_PASSWORD).toBe('titis_dev_password');
    expect(env.POSTGRES_DB).toBe('titis_dev');
  });

  it('rejects invalid NODE_ENV', () => {
    process.env.NODE_ENV = 'invalid';
    process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000';

    expect(() => getEnv()).toThrow('Invalid environment variables');
  });

  it('rejects invalid URL for NEXT_PUBLIC_APP_URL', () => {
    process.env.NODE_ENV = 'development';
    process.env.NEXT_PUBLIC_APP_URL = 'not-a-url';

    expect(() => getEnv()).toThrow('Invalid environment variables');
  });

  it('rejects invalid PORT', () => {
    process.env.NODE_ENV = 'development';
    process.env.NEXT_PUBLIC_APP_URL = 'http://localhost:3000';
    process.env.POSTGRES_PORT = 'invalid';

    expect(() => getEnv()).toThrow('Invalid environment variables');
  });
});