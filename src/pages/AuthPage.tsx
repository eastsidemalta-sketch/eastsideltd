import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/i18n/LanguageContext';
import { Alert, AlertDescription } from '@/components/ui/alert';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            setError(language === 'it' ? 'Credenziali non valide' : 
                    language === 'en' ? 'Invalid credentials' :
                    language === 'fr' ? 'Identifiants invalides' :
                    'Credenciales inválidas');
          } else {
            setError(error.message);
          }
        } else {
          navigate('/admin');
        }
      } else {
        const { error } = await signUp(email, password, fullName);
        if (error) {
          if (error.message.includes('already registered')) {
            setError(language === 'it' ? 'Email già registrata' :
                    language === 'en' ? 'Email already registered' :
                    language === 'fr' ? 'Email déjà enregistré' :
                    'Email ya registrado');
          } else {
            setError(error.message);
          }
        } else {
          navigate('/admin');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="card-elevated p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">S</span>
              </div>
            </Link>
            <h1 className="text-2xl font-display font-bold text-foreground">
              {isLogin ? t('login') : t('signUp')}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {isLogin 
                ? (language === 'it' ? 'Accedi al pannello di amministrazione' :
                   language === 'en' ? 'Access the admin panel' :
                   language === 'fr' ? 'Accédez au panneau d\'administration' :
                   'Accede al panel de administración')
                : (language === 'it' ? 'Crea un nuovo account' :
                   language === 'en' ? 'Create a new account' :
                   language === 'fr' ? 'Créez un nouveau compte' :
                   'Crea una nueva cuenta')
              }
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="fullName">{t('name')}</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={language === 'it' ? 'Mario Rossi' : 'John Doe'}
                  className="input-styled"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="input-styled pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t('password')}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-styled pl-10 pr-10"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full btn-primary" disabled={loading}>
              {loading ? t('loading') : (isLogin ? t('login') : t('signUp'))}
            </Button>
          </form>

          {/* Toggle */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {isLogin
                ? (language === 'it' ? 'Non hai un account? Registrati' :
                   language === 'en' ? "Don't have an account? Sign up" :
                   language === 'fr' ? "Pas de compte? Inscrivez-vous" :
                   '¿No tienes cuenta? Regístrate')
                : (language === 'it' ? 'Hai già un account? Accedi' :
                   language === 'en' ? 'Already have an account? Sign in' :
                   language === 'fr' ? 'Déjà un compte? Connectez-vous' :
                   '¿Ya tienes cuenta? Inicia sesión')
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
