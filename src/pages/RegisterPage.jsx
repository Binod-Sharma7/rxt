import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import AuthPanel from '../components/AuthPanel';
import { ArrowRight } from 'lucide-react';

const RegisterPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await register(form.name, form.email, form.password, form.phone, form.address);
      addToast('Account created successfully', 'success');
      navigate('/dashboard');
    } catch (registrationError) {
      setError(registrationError.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-layout">
      <AuthPanel
        eyebrow="Create your account"
        title="Keep your projects and purchases in one place."
        description="Create an account to place orders and manage your ReforgedX profile."
      />
      <div className="auth-form-panel">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Get started</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">Create an account</h1>
        <p className="mt-2 text-sm leading-6 text-stone-600">Enter your details to set up your customer profile.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
          {['name', 'email', 'password'].map((field) => (
            <label key={field} className="block space-y-1.5">
              <span className="text-sm font-medium text-stone-700">{field === 'name' ? 'Full name' : field.charAt(0).toUpperCase() + field.slice(1)} *</span>
              <input
                name={field}
                type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                autoComplete={field === 'name' ? 'name' : field === 'email' ? 'email' : 'new-password'}
                value={form[field]}
                onChange={handleChange}
                required
                className="brand-field"
              />
            </label>
          ))}
          <details className="rounded-xl border border-stone-200 px-4 py-3">
            <summary className="cursor-pointer text-sm font-medium text-stone-700">Add contact details <span className="font-normal text-stone-500">(optional)</span></summary>
            <div className="mt-4 space-y-4">
              <label className="block space-y-1.5 text-sm font-medium text-stone-700">Phone
                <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} className="brand-field" />
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-stone-700">Address
                <input name="address" autoComplete="street-address" value={form.address} onChange={handleChange} className="brand-field" />
              </label>
            </div>
          </details>
          <button type="submit" disabled={loading} className="brand-btn brand-btn-primary w-full">
            {loading ? 'Creating account...' : 'Create account'} <ArrowRight size={16} />
          </button>
        </form>
        <p className="mt-6 text-sm text-stone-600">Already have an account? <Link to="/login" className="font-semibold text-emerald-700">Sign in</Link>.</p>
      </div>
    </div>
  );
};

export default RegisterPage;
