import { useAuth as useOidcAuth } from 'react-oidc-context';

/**
 * Wrapper around react-oidc-context's useAuth
 * This provides a simpler interface for our app
 */
export function useAuth() {
  const oidcAuth = useOidcAuth();

  return {
    isAuthenticated: oidcAuth.isAuthenticated,
    isLoading: oidcAuth.isLoading,
    user: oidcAuth.user?.profile || null,
    login: () => oidcAuth.signinRedirect(),
    logout: () => oidcAuth.removeUser(),
  };
}
