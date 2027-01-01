import { createAuthClient } from '@neon/auth';
import { BetterAuthReactAdapter } from '@neon/auth/react/adapters';

const authUrl = import.meta.env.VITE_NEON_AUTH_URL;

if (!authUrl) {
  console.warn('VITE_NEON_AUTH_URL is not configured. Neon email authentication is unavailable.');
}

export const authClient = createAuthClient(authUrl || '', {
  adapter: BetterAuthReactAdapter(),
});
