import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Alert, AlertDescription } from '@/components/ui/alert';

const translations = {
  it: {
    profile: 'Profilo',
    personalInfo: 'Informazioni Personali',
    changePassword: 'Cambia Password',
    currentPassword: 'Password attuale',
    newPassword: 'Nuova password',
    confirmPassword: 'Conferma nuova password',
    updatePassword: 'Aggiorna Password',
    passwordUpdated: 'Password aggiornata con successo',
    passwordMismatch: 'Le password non coincidono',
    passwordTooShort: 'La password deve essere di almeno 6 caratteri',
    errorUpdatingPassword: 'Errore nell\'aggiornamento della password',
    email: 'Email',
    name: 'Nome',
  },
  en: {
    profile: 'Profile',
    personalInfo: 'Personal Information',
    changePassword: 'Change Password',
    currentPassword: 'Current password',
    newPassword: 'New password',
    confirmPassword: 'Confirm new password',
    updatePassword: 'Update Password',
    passwordUpdated: 'Password updated successfully',
    passwordMismatch: 'Passwords do not match',
    passwordTooShort: 'Password must be at least 6 characters',
    errorUpdatingPassword: 'Error updating password',
    email: 'Email',
    name: 'Name',
  },
  fr: {
    profile: 'Profil',
    personalInfo: 'Informations personnelles',
    changePassword: 'Changer le mot de passe',
    currentPassword: 'Mot de passe actuel',
    newPassword: 'Nouveau mot de passe',
    confirmPassword: 'Confirmer le nouveau mot de passe',
    updatePassword: 'Mettre à jour le mot de passe',
    passwordUpdated: 'Mot de passe mis à jour avec succès',
    passwordMismatch: 'Les mots de passe ne correspondent pas',
    passwordTooShort: 'Le mot de passe doit contenir au moins 6 caractères',
    errorUpdatingPassword: 'Erreur lors de la mise à jour du mot de passe',
    email: 'Email',
    name: 'Nom',
  },
  es: {
    profile: 'Perfil',
    personalInfo: 'Información personal',
    changePassword: 'Cambiar contraseña',
    currentPassword: 'Contraseña actual',
    newPassword: 'Nueva contraseña',
    confirmPassword: 'Confirmar nueva contraseña',
    updatePassword: 'Actualizar contraseña',
    passwordUpdated: 'Contraseña actualizada con éxito',
    passwordMismatch: 'Las contraseñas no coinciden',
    passwordTooShort: 'La contraseña debe tener al menos 6 caracteres',
    errorUpdatingPassword: 'Error al actualizar la contraseña',
    email: 'Correo electrónico',
    name: 'Nombre',
  },
};

const AdminProfile: React.FC = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const tr = (key: keyof typeof translations.it) => {
    return translations[language as keyof typeof translations]?.[key] || translations.en[key];
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (newPassword !== confirmPassword) {
      setError(tr('passwordMismatch'));
      return;
    }

    if (newPassword.length < 6) {
      setError(tr('passwordTooShort'));
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });

      if (error) {
        throw error;
      }

      setSuccess(true);
      setNewPassword('');
      setConfirmPassword('');
      
      toast({
        title: t('success'),
        description: tr('passwordUpdated')
      });
    } catch (error: any) {
      console.error('Error updating password:', error);
      setError(error.message || tr('errorUpdatingPassword'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-foreground mb-6">{tr('profile')}</h1>

      {/* Personal Info Card */}
      <div className="card-elevated p-6 mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          {tr('personalInfo')}
        </h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>{tr('email')}</Label>
            <Input
              value={user?.email || ''}
              disabled
              className="input-styled bg-muted/50"
            />
          </div>
          <div className="space-y-2">
            <Label>{tr('name')}</Label>
            <Input
              value={user?.user_metadata?.full_name || ''}
              disabled
              className="input-styled bg-muted/50"
            />
          </div>
        </div>
      </div>

      {/* Change Password Card */}
      <div className="card-elevated p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary" />
          {tr('changePassword')}
        </h2>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-4 border-green-500/20 bg-green-500/10">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-600">{tr('passwordUpdated')}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newPassword">{tr('newPassword')}</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="newPassword"
                type={showNewPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="input-styled pl-10 pr-10"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">{tr('confirmPassword')}</Label>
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

          <Button type="submit" className="btn-primary" disabled={loading}>
            {loading ? t('loading') : tr('updatePassword')}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminProfile;
