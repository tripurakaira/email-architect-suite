import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { useAuth } from '@getmocha/users-service/react';
import { Mail, Loader2 } from 'lucide-react';

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { exchangeCodeForSessionToken } = useAuth();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const code = searchParams.get('code');
        const error = searchParams.get('error');
        
        if (error) {
          console.error('OAuth error:', error);
          navigate('/?error=auth_failed&reason=' + encodeURIComponent(error));
          return;
        }
        
        if (!code) {
          throw new Error('No authorization code provided');
        }

        // Try direct Google OAuth first
        const response = await fetch('/api/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        });

        if (response.ok) {
          // Direct OAuth succeeded, reload to refresh auth state
          window.location.href = '/';
          return;
        }

        // If direct OAuth failed, show error details
        const errorData = await response.json().catch(() => ({}));
        console.error('OAuth callback failed:', errorData);
        
        // Fall back to Mocha OAuth if available
        if (exchangeCodeForSessionToken) {
          try {
            await exchangeCodeForSessionToken();
            navigate('/dashboard');
          } catch (mochaError) {
            console.error('Mocha OAuth failed:', mochaError);
            navigate('/?error=auth_failed');
          }
        } else {
          navigate('/?error=auth_failed&details=' + encodeURIComponent(errorData.error || 'Unknown error'));
        }
      } catch (error: any) {
        console.error('Authentication failed:', error);
        // Redirect to home page with error
        navigate('/?error=auth_failed&details=' + encodeURIComponent(error.message || 'Unknown error'));
      }
    };

    handleCallback();
  }, [searchParams, exchangeCodeForSessionToken, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
      <div className="text-center p-8">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Mail className="w-10 h-10 text-white" />
        </div>
        
        <div className="flex items-center justify-center gap-3 mb-4">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">
            Completing Authentication
          </h1>
        </div>
        
        <p className="text-gray-600 mb-6">
          Please wait while we finish setting up your account...
        </p>
        
        <div className="w-64 mx-auto bg-gray-200 rounded-full h-2">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full animate-pulse w-3/4"></div>
        </div>
      </div>
    </div>
  );
}
