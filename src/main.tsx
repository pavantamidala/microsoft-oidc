import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from 'react-oidc-context'
import './index.css'
import App from './App.tsx'

const clientId = import.meta.env.VITE_MICROSOT_CLIENT_ID;
const tenantId = import.meta.env.VITE_MICROSOT_TENANT_ID;
const redirectUri = `${window.location.origin}/callback`;

const oidcConfig = {
  authority: `https://login.microsoftonline.com/${tenantId}/v2.0`,
  client_id: clientId,
  redirect_uri: redirectUri,
  scope: 'openid profile email',
  automaticSilentRenew: false,
  loadUserInfo: true,
  // Use authorization code flow with PKCE
  response_type: 'code',
  filterProtocolClaims: true,
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider {...oidcConfig}>
      <App />
    </AuthProvider>
  </StrictMode>,
)
