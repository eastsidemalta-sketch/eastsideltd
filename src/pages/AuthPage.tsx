import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/i18n/LanguageContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { supabase } from '@/integrations/supabase/client';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  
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

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const redirectUrl = `${window.location.origin}/reset-password`;
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

      if (error) {
        setError(error.message);
      } else {
        setResetEmailSent(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    if (isForgotPassword) {
      return language === 'it' ? 'Recupera Password' :
             language === 'en' ? 'Reset Password' :
             language === 'fr' ? 'Réinitialiser le mot de passe' :
             'Recuperar contraseña';
    }
    return isLogin ? t('login') : t('signUp');
  };

  const getSubtitle = () => {
    if (isForgotPassword) {
      return language === 'it' ? 'Inserisci la tua email per ricevere il link di recupero' :
             language === 'en' ? 'Enter your email to receive the reset link' :
             language === 'fr' ? 'Entrez votre email pour recevoir le lien de réinitialisation' :
             'Ingresa tu email para recibir el enlace de recuperación';
    }
    if (isLogin) {
      return language === 'it' ? 'Accedi al pannello di amministrazione' :
             language === 'en' ? 'Access the admin panel' :
             language === 'fr' ? 'Accédez au panneau d\'administration' :
             'Accede al panel de administración';
    }
    return language === 'it' ? 'Crea un nuovo account' :
           language === 'en' ? 'Create a new account' :
           language === 'fr' ? 'Créez un nouveau compte' :
           'Crea una nueva cuenta';
  };

  if (resetEmailSent) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="card-elevated p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground mb-4">
              {language === 'it' ? 'Email inviata!' :
               language === 'en' ? 'Email sent!' :
               language === 'fr' ? 'Email envoyé!' :
               '¡Email enviado!'}
            </h1>
            <p className="text-muted-foreground mb-6">
              {language === 'it' ? 'Controlla la tua casella di posta e clicca sul link per reimpostare la password.' :
               language === 'en' ? 'Check your inbox and click the link to reset your password.' :
               language === 'fr' ? 'Vérifiez votre boîte de réception et cliquez sur le lien pour réinitialiser votre mot de passe.' :
               'Revisa tu bandeja de entrada y haz clic en el enlace para restablecer tu contraseña.'}
            </p>
            <Button
              onClick={() => {
                setResetEmailSent(false);
                setIsForgotPassword(false);
                setEmail('');
              }}
              className="w-full btn-primary"
            >
              {language === 'it' ? 'Torna al login' :
               language === 'en' ? 'Back to login' :
               language === 'fr' ? 'Retour à la connexion' :
               'Volver al inicio de sesión'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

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
              {getTitle()}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {getSubtitle()}
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Forgot Password Form */}
          {isForgotPassword ? (
            <form onSubmit={handleForgotPassword} className="space-y-4">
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

              <Button type="submit" className="w-full btn-primary" disabled={loading}>
                {loading ? t('loading') : (
                  language === 'it' ? 'Invia link di recupero' :
                  language === 'en' ? 'Send reset link' :
                  language === 'fr' ? 'Envoyer le lien' :
                  'Enviar enlace'
                )}
              </Button>

              <button
                type="button"
                onClick={() => {
                  setIsForgotPassword(false);
                  setError(null);
                }}
                className="flex items-center justify-center gap-2 w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {language === 'it' ? 'Torna al login' :
                 language === 'en' ? 'Back to login' :
                 language === 'fr' ? 'Retour à la connexion' :
                 'Volver al inicio de sesión'}
              </button>
            </form>
          ) : (
            <>
              {/* Login/Signup Form */}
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">{t('password')}</Label>
                    {isLogin && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsForgotPassword(true);
                          setError(null);
                        }}
                        className="text-xs text-primary hover:text-primary/80 transition-colors"
                      >
                        {t('forgotPassword')}
                      </button>
                    )}
                  </div>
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
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
