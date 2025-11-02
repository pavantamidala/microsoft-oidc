import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth as useOidcAuth } from 'react-oidc-context';

export default function CallbackPage() {
  const navigate = useNavigate();
  const auth = useOidcAuth();

  useEffect(() => {
    // react-oidc-context handles the callback automatically
    // Just check if we're authenticated and redirect
    if (auth.isAuthenticated) {
      navigate('/private');
    }
  }, [auth.isAuthenticated, navigate]);

  if (auth.error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Authentication Error</h2>
        <p>{auth.error.message}</p>
        <button onClick={() => navigate('/')}>Go to Home</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Completing sign-in...</h2>
    </div>
  );
}
