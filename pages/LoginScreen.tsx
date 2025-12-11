import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Dumbbell, ArrowRight, Lock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const LoginScreen: React.FC = () => {
  const { login } = useAuth();
  const { t } = useLanguage();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(code);
    if (!success) {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-gym-bg flex items-center justify-center p-4 transition-colors duration-300 relative">
      <div className="bg-gym-card w-full max-w-md p-8 rounded-3xl border border-gym-border shadow-2xl relative overflow-hidden z-10">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gym-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gym-accent/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

        <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-gym-primary/20 rounded-2xl flex items-center justify-center mb-6 text-gym-primary">
                <Dumbbell size={32} />
            </div>

            <h1 className="text-3xl font-black text-gym-text uppercase tracking-tighter mb-2">IronPulse</h1>
            <p className="text-gym-muted text-sm mb-8 text-center">{t('login_subtitle')}</p>

            <form onSubmit={handleLogin} className="w-full space-y-4">
                <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gym-muted">
                        <Lock size={18} />
                    </div>
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => { setCode(e.target.value); setError(false); }}
                        placeholder={t('access_code_placeholder')}
                        className={`w-full bg-gym-input border ${error ? 'border-gym-accent' : 'border-gym-border focus:border-gym-primary'} rounded-xl py-4 pl-12 pr-4 text-gym-text placeholder-gym-muted outline-none transition-all font-mono`}
                    />
                </div>
                
                {error && (
                    <p className="text-gym-accent text-xs font-bold text-center animate-pulse">{t('invalid_code')}</p>
                )}

                <button 
                    type="submit"
                    className="w-full bg-gym-primary text-white dark:text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all"
                >
                    {t('enter_gym')} <ArrowRight size={20} />
                </button>
            </form>
        </div>
      </div>

      {/* Copyright Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-gym-muted/50 text-xs font-mono">
            © {new Date().getFullYear()} Developed by <span className="text-gym-primary/70 font-bold">Ilyas Modni</span>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;