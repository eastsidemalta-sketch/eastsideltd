import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/i18n/LanguageContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { supabase } from '@/integrations/supabase/client';

const ResetPasswordPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();
  const { language } = useLanguage();

  useEffect(() => {
    // Check if we have a valid session from the reset link
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        // No session means invalid or expired link
        setError(
          language === 'it' ? 'Link non valido o scaduto. Richiedi un nuovo link di recupero.' :
          language === 'en' ? 'Invalid or expired link. Please request a new reset link.' :
          language === 'fr' ? 'Lien invalide ou expiré. Veuillez demander un nouveau lien.' :
          'Enlace inválido o expirado. Solicita un nuevo enlace de recuperación.'
        );
      }
    };
    checkSession();
  }, [language]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError(
        language === 'it' ? 'Le password non coincidono' :
        language === 'en' ? 'Passwords do not match' :
        language === 'fr' ? 'Les mots de passe ne correspondent pas' :
        'Las contraseñas no coinciden'
      );
      return;
    }

    if (password.length < 6) {
      setError(
        language === 'it' ? 'La password deve essere di almeno 6 caratteri' :
        language === 'en' ? 'Password must be at least 6 characters' :
        language === 'fr' ? 'Le mot de passe doit contenir au moins 6 caractères' :
        'La contraseña debe tener al menos 6 caracteres'
      );
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setError(error.message);
      } else {
        setSuccess(true);
        // Sign out after password reset
        await supabase.auth.signOut();
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="card-elevated p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground mb-4">
              {language === 'it' ? 'Password aggiornata!' :
               language === 'en' ? 'Password updated!' :
               language === 'fr' ? 'Mot de passe mis à jour!' :
               '¡Contraseña actualizada!'}
            </h1>
            <p className="text-muted-foreground mb-6">
              {language === 'it' ? 'La tua password è stata reimpostata con successo. Ora puoi accedere con la nuova password.' :
               language === 'en' ? 'Your password has been reset successfully. You can now log in with your new password.' :
               language === 'fr' ? 'Votre mot de passe a été réinitialisé avec succès. Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.' :
               'Tu contraseña ha sido restablecida con éxito. Ahora puedes iniciar sesión con tu nueva contraseña.'}
            </p>
            <Button
              onClick={() => navigate('/accesso')}
              className="w-full btn-primary"
            >
              {language === 'it' ? 'Vai al login' :
               language === 'en' ? 'Go to login' :
               language === 'fr' ? 'Aller à la connexion' :
               'Ir al inicio de sesión'}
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
              {language === 'it' ? 'Nuova Password' :
               language === 'en' ? 'New Password' :
               language === 'fr' ? 'Nouveau mot de passe' :
               'Nueva contraseña'}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {language === 'it' ? 'Inserisci la tua nuova password' :
               language === 'en' ? 'Enter your new password' :
               language === 'fr' ? 'Entrez votre nouveau mot de passe' :
               'Ingresa tu nueva contraseña'}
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
            <div className="space-y-2">
              <Label htmlFor="password">
                {language === 'it' ? 'Nuova password' :
                 language === 'en' ? 'New password' :
                 language === 'fr' ? 'Nouveau mot de passe' :
                 'Nueva contraseña'}
              </Label>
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

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                {language === 'it' ? 'Conferma password' :
                 language === 'en' ? 'Confirm password' :
                 language === 'fr' ? 'Confirmer le mot de passe' :
                 'Confirmar contraseña'}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-styled pl-10 pr-10"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full btn-primary" disabled={loading}>
              {loading ? (
                language === 'it' ? 'Aggiornamento...' :
                language === 'en' ? 'Updating...' :
                language === 'fr' ? 'Mise à jour...' :
                'Actualizando...'
              ) : (
                language === 'it' ? 'Aggiorna password' :
                language === 'en' ? 'Update password' :
                language === 'fr' ? 'Mettre à jour le mot de passe' :
                'Actualizar contraseña'
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
