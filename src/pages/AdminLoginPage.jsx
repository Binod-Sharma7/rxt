import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import AuthPanel from '../components/AuthPanel';

const AdminLoginPage = () => {
  const { user, loginAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user?.role === 'admin') return <Navigate to="/admin" replace />;
  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await loginAdmin(email, password);
      addToast('Admin login successful', 'success');
      navigate('/admin', { replace: true });
    } catch (loginError) {
      setError(loginError.response?.data?.message || 'Admin authentication failed.');
    }
  };

  return (
    <div className="auth-layout">
      <AuthPanel
        eyebrow="ReforgedX workspace"
        title="Manage the work behind every product."
        description="Administrator access for managing the catalog, orders, and customer reviews."
      />
      <div className="auth-form-panel">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Restricted access</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Administrator sign in</h1>
        <p className="mt-2 text-sm leading-6 text-stone-600">Sign in with an authorized administrator account.</p>
        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {error ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-stone-700">Email</span>
            <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required className="brand-field" />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-stone-700">Password</span>
            <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required className="brand-field" />
          </label>
          <button type="submit" disabled={loading} className="brand-btn brand-btn-primary w-full">{loading ? 'Signing in...' : 'Sign in'}</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;
