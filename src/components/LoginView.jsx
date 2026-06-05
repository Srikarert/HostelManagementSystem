import React, { useState } from 'react';
import { Lock, Mail, ShieldAlert, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function LoginView({ onLogin }) {
  const [email, setEmail] = useState('admin@hostelhive.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate login
    setTimeout(() => {
      if (email === 'admin@hostelhive.com' && password === 'admin123') {
        onLogin();
      } else {
        setError('Invalid email or password. Use demo credentials below.');
        setLoading(false);
      }
    }, 1000);
  };

  const handleQuickLogin = (role) => {
    setEmail('admin@hostelhive.com');
    setPassword('admin123');
    setError('');
  };

  return (
    <div className="min-h-screen flex bg-charcoal-50 dark:bg-charcoal-950 font-sans text-charcoal-900 dark:text-charcoal-50">
      {/* Left Pane - Brand Banner */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-charcoal-900 items-center justify-center overflow-hidden p-12">
        {/* Abstract decorative elements */}
        <div className="absolute top-[-20%] left-[-20%] w-[70%] h-[70%] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-charcoal-800/50 rounded-full pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-charcoal-800/30 rounded-full pointer-events-none"></div>

        <div className="z-10 max-w-lg text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-charcoal-800/80 border border-charcoal-700/50 text-brand-400 text-xs font-semibold mb-8 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping"></span>
            Hostel Management Reimagined
          </div>
          
          <h1 className="text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Seamlessly Manage Your <br />
            <span className="bg-gradient-to-r from-brand-400 to-emerald-400 text-transparent bg-clip-text">
              Hostel Community.
            </span>
          </h1>
          
          <p className="text-charcoal-400 text-lg mb-12 font-light leading-relaxed">
            HostelHive offers an elegant dashboard to coordinate room allocations, track student registers, process monthly fee transactions, and resolve complaints instantly.
          </p>

          {/* Testimonial / Tech Stack Widget */}
          <div className="bg-charcoal-800/30 border border-charcoal-800 backdrop-blur-md rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 font-bold">
                HH
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold">Premium SaaS Interface</h4>
                <p className="text-charcoal-500 text-xs">Vercel & Linear design language</p>
              </div>
            </div>
            <p className="text-charcoal-300 text-sm italic font-light">
              "Managing hundreds of student rooms and monthly billing has never been this smooth. The visual overview of occupied spaces saves hours of spreadsheet tracking."
            </p>
          </div>
        </div>

        {/* Branding Footer */}
        <div className="absolute bottom-8 left-12 right-12 flex justify-between items-center text-charcoal-500 text-xs">
          <span>© 2026 HostelHive Technologies</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
            v1.0.0 Stable
          </span>
        </div>
      </div>

      {/* Right Pane - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 relative">
        <div className="absolute top-6 right-6 lg:top-12 lg:right-12">
          {/* Subtle logo placeholder for mobile */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white font-bold shadow-md shadow-brand-500/10">
              H
            </div>
            <span className="text-lg font-bold tracking-tight text-charcoal-900 dark:text-white font-heading">
              Hostel<span className="text-brand-500">Hive</span>
            </span>
          </div>
        </div>

        <div className="w-full max-w-md animate-fade-in">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-charcoal-900 dark:text-white">
              Welcome back
            </h2>
            <p className="text-charcoal-500 dark:text-charcoal-400 mt-2 text-sm">
              Please enter your credentials to access the admin panel.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-charcoal-500 uppercase tracking-wider mb-2">
                Admin Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-charcoal-900 dark:text-white"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs text-brand-500 hover:text-brand-600 font-medium"
                  onClick={() => alert('Demo admin credentials are shown in the bottom section!')}
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-charcoal-900 dark:text-white"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-600 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-charcoal-900 hover:bg-charcoal-800 dark:bg-brand-500 dark:hover:bg-brand-600 text-white dark:text-charcoal-950 font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group text-sm"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white dark:border-charcoal-950 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  Sign in to Portal
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials Section */}
          <div className="mt-8 pt-8 border-t border-charcoal-200 dark:border-charcoal-900">
            <h4 className="text-xs font-semibold text-charcoal-400 uppercase tracking-wider mb-3 text-center lg:text-left">
              Quick Sandbox Credentials
            </h4>
            <button
              onClick={() => handleQuickLogin('admin')}
              className="w-full flex items-center justify-between p-3.5 bg-charcoal-100 dark:bg-charcoal-900/40 hover:bg-charcoal-200 dark:hover:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 rounded-xl transition-all cursor-pointer text-left"
            >
              <div>
                <p className="text-xs font-semibold text-charcoal-700 dark:text-charcoal-300">Administrator Credentials</p>
                <p className="text-[11px] text-charcoal-400 font-mono mt-0.5">admin@hostelhive.com / admin123</p>
              </div>
              <span className="text-xs text-brand-600 dark:text-brand-400 font-semibold flex items-center gap-1">
                Autofill
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
