import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import AuthPanel from '../components/AuthPanel';
import { ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const { loginWithGoogle, loginWithApple, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [error, setError] = useState('');

  const firebaseError = (authError) => {
    const messages = {
      'auth/popup-closed-by-user': 'The sign-in popup was closed.',
      'auth/cancelled-popup-request': 'The sign-in request was cancelled.',
      'auth/account-exists-with-different-credential': 'An account already exists with another sign-in method.',
      'auth/operation-not-allowed': 'This sign-in method is not enabled yet.',
      'auth/too-many-requests': 'Too many attempts. Please wait and try again later.',
      'auth/network-request-failed': 'Network error. Check your connection and try again.'
    };
    return messages[authError.code] || authError.message || 'Authentication failed. Please try again.';
  };

  const runProviderLogin = async (loginMethod) => {
    setError('');
    try {
      await loginMethod();
      addToast('Login successful', 'success');
      navigate('/dashboard');
    } catch (authError) {
      setError(firebaseError(authError));
    }
  };

  return (
    <div className="auth-layout">
      <AuthPanel
        eyebrow="Your ReforgedX account"
        title="Stay connected to what you create."
        description="Sign in to manage your profile, orders, and saved products."
      />
      <div className="auth-form-panel">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Welcome back</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Sign in</h1>
        <p className="mt-2 text-sm leading-6 text-stone-600">Choose a sign-in method to continue to your account.</p>
        <div className="mt-7 space-y-3">
          {error ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
          <button type="button" onClick={() => runProviderLogin(loginWithGoogle)} disabled={loading} className="brand-btn brand-btn-secondary w-full">
            {loading ? 'Connecting...' : 'Continue with Google'}
          </button>
          <button type="button" onClick={() => runProviderLogin(loginWithApple)} disabled={loading} className="brand-btn brand-btn-secondary w-full">
            Continue with Apple
          </button>
        </div>
        <p className="mt-7 text-sm text-stone-600">
          New to ReforgedX? <Link to="/register" className="font-semibold text-emerald-700 hover:text-emerald-800">Create an account <ArrowRight className="inline" size={14} /></Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
