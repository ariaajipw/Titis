import { z } from 'zod';

/**
 * Environment variable validation using Zod 4.
 * Server-only validation for secrets.
 * Do not duplicate schemas unnecessarily.
 */

const envSchema = z.object({
  // Application
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),

  // Database (PostgreSQL 18.7 for local development)
  POSTGRES_HOST: z.string().default('localhost'),
  POSTGRES_PORT: z.coerce.number().int().positive().default(5433),
  POSTGRES_USER: z.string().min(1).default('titis_dev'),
  POSTGRES_PASSWORD: z.string().min(1).default('titis_dev_password'),
  POSTGRES_DB: z.string().min(1).default('titis_dev'),

  // Security (server-only secrets)
  // Add more secrets here as needed - they stay server-only
});

export type Env = z.infer<typeof envSchema>;

let cachedEnv: Env | null = null;

export function getEnv(): Env {
  if (cachedEnv) return cachedEnv;

  // Allow cache bypass in test environment
  if (process.env.NODE_ENV === 'test' && process.env.TEST_BYPASS_ENV_CACHE === '1') {
    const parsed = envSchema.safeParse(process.env);
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      const message = Object.entries(errors)
        .map(([key, value]) => `${key}: ${value.join(', ')}`)
        .join('\n');
      throw new Error(`Invalid environment variables:\n${message}`);
    }
    return parsed.data;
  }

  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    const message = Object.entries(errors)
      .map(([key, value]) => `${key}: ${value.join(', ')}`)
      .join('\n');

    throw new Error(`Invalid environment variables:\n${message}`);
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}

export function resetEnvCache(): void {
  cachedEnv = null;
}

// Validate on import in non-test environments
if (process.env.NODE_ENV !== 'test') {
  getEnv();
}
