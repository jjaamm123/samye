import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AlertCircle, Lock, Shield } from 'lucide-react';

function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        { email, password }
      );
      localStorage.setItem('samye_admin_token', data.token);
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-navy px-4 py-8">
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-ivory shadow-xl">
        <div className="bg-royal px-8 py-7 text-center text-white">
          <div className="mx-auto mb-3.5 flex size-12 items-center justify-center rounded-xl bg-white/15">
            <Shield className="size-6" aria-hidden="true" />
          </div>
            <h1 className="font-serif text-2xl font-normal text-white text-balance">
              Admin Portal
            </h1>
            <p className="mt-1 text-sm text-white/80">
              Samye Travels — Restricted Access
            </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-8">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              autoFocus
              placeholder="admin@samyetravels.com"
              className="w-full rounded-lg border border-sand bg-cream/60 px-3.5 py-2.5 text-sm text-navy focus-visible:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-sand bg-cream/60 px-3.5 py-2.5 text-sm text-navy focus-visible:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-crimson">
              <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-royal py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-royal-hover disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <Lock className="size-4" aria-hidden="true" />
            {loading ? 'Authenticating...' : 'Sign In to Admin Panel'}
          </button>
        </form>

        <div className="border-t border-sand/60 px-8 py-4 text-center text-xs text-muted-ink tabular-nums">
          This area is restricted to authorised personnel only.
          <br />
          Samye Travels © {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
