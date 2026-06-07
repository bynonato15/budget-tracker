import { useState } from 'react';
import { Wallet, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const AUTH_KEY = 'budget-tracker-auth-hash';
const SALT    = 'bt-ph-v1';

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password + SALT);
  const buf  = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

interface Props {
  onAuthenticated: () => void;
}

export default function AuthPage({ onAuthenticated }: Props) {
  const isFirstTime = !localStorage.getItem(AUTH_KEY);
  const [mode, setMode]       = useState<'login' | 'setup'>(isFirstTime ? 'setup' : 'login');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleLogin = async () => {
    if (!password) return;
    setLoading(true);
    const hash = await hashPassword(password);
    if (hash === localStorage.getItem(AUTH_KEY)) {
      onAuthenticated();
    } else {
      setError('Incorrect password. Please try again.');
      setPassword('');
    }
    setLoading(false);
  };

  const handleSetup = async () => {
    if (password.length < 4) { setError('Password must be at least 4 characters.'); return; }
    if (password !== confirm)  { setError('Passwords do not match.'); return; }
    setLoading(true);
    const hash = await hashPassword(password);
    localStorage.setItem(AUTH_KEY, hash);
    onAuthenticated();
    setLoading(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') mode === 'login' ? handleLogin() : handleSetup();
  };

  const inputClass =
    'w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
        {/* Top banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 px-8 py-8 text-center">
          <div className="inline-flex items-center justify-center bg-white/20 rounded-2xl p-3 mb-3">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">BudgetTracker</h1>
          <p className="text-indigo-200 text-xs mt-1">Personal Finance Manager</p>
        </div>

        <div className="px-8 py-7 space-y-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              {mode === 'setup' ? 'Create your access password' : 'Enter your password to continue'}
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              {mode === 'setup' ? 'New Password (min. 4 characters)' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPwd ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                onKeyDown={onKey}
                placeholder="••••••••"
                autoFocus
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm password — setup only */}
          {mode === 'setup' && (
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => { setConfirm(e.target.value); setError(''); }}
                  onKeyDown={onKey}
                  placeholder="••••••••"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {error && (
            <p className="text-red-500 text-xs text-center bg-red-50 py-2 px-3 rounded-lg">{error}</p>
          )}

          <button
            onClick={mode === 'login' ? handleLogin : handleSetup}
            disabled={loading || !password || (mode === 'setup' && !confirm)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            {loading ? 'Please wait…' : mode === 'login' ? 'Unlock App' : 'Set Password & Enter'}
          </button>

          {/* Switch between login and reset (only if password exists) */}
          {!isFirstTime && mode === 'login' && (
            <p className="text-center text-xs text-gray-400">
              Forgot your password?{' '}
              <button
                onClick={() => {
                  if (window.confirm('Reset password? This will clear your saved password. Your budget data is NOT deleted.')) {
                    localStorage.removeItem(AUTH_KEY);
                    setMode('setup');
                    setPassword('');
                    setConfirm('');
                    setError('');
                  }
                }}
                className="text-indigo-500 hover:text-indigo-700 underline"
              >
                Reset it
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
