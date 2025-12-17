import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Shield, Mail, User, Copy, Eye, EyeOff, Key, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

interface UserWithRole {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: string | null;
  created_at: string;
}

const roleColors: Record<string, string> = {
  super_admin: 'bg-destructive text-destructive-foreground',
  admin: 'bg-primary text-primary-foreground',
  editor: 'bg-accent text-accent-foreground',
  viewer: 'bg-muted text-muted-foreground',
};

const translations = {
  it: {
    newUser: 'Nuovo Utente',
    createNewUser: 'Crea Nuovo Utente',
    userCreatedSuccess: 'Utente creato con successo!',
    sharePassword: 'Condividi questa password temporanea con l\'utente. Dovrà cambiarla al primo accesso.',
    close: 'Chiudi',
    firstName: 'Nome',
    lastName: 'Cognome',
    firstNamePlaceholder: 'Mario',
    lastNamePlaceholder: 'Rossi',
    emailPlaceholder: 'email@esempio.com',
    role: 'Ruolo',
    createUser: 'Crea Utente',
    superAdminOnly: 'Solo Admin e Super Admin possono gestire gli utenti.',
    user: 'Utente',
    actions: 'Azioni',
    noName: 'Senza nome',
    editRole: 'Modifica Ruolo',
    errorLoadingUsers: 'Errore nel caricamento utenti',
    userCreated: 'Utente creato con successo',
    errorCreatingUser: 'Errore nella creazione utente',
    emailAlreadyRegistered: 'Esiste già un utente con questo indirizzo email',
    passwordCopied: 'Password copiata',
    roleUpdated: 'Ruolo aggiornato con successo',
    errorUpdatingRole: 'Errore nell\'aggiornamento del ruolo',
    roleRemoved: 'Ruolo rimosso',
    errorRemovingRole: 'Errore nella rimozione del ruolo',
    resetPassword: 'Reimposta Password',
    resetPasswordTitle: 'Reimposta Password Utente',
    passwordResetSuccess: 'Password reimpostata con successo!',
    shareNewPassword: 'Condividi questa nuova password con l\'utente.',
    resetPasswordBtn: 'Reimposta Password',
    passwordResetSuccessToast: 'Password reimpostata con successo',
    errorResettingPassword: 'Errore nel reimpostare la password',
    impersonate: 'Simula utente',
    impersonateTitle: 'Simulazione utente avviata',
    impersonateDescription: 'Stai visualizzando l\'admin come questo utente',
  },
  en: {
    newUser: 'New User',
    createNewUser: 'Create New User',
    userCreatedSuccess: 'User created successfully!',
    sharePassword: 'Share this temporary password with the user. They should change it on first login.',
    close: 'Close',
    firstName: 'First name',
    lastName: 'Last name',
    firstNamePlaceholder: 'John',
    lastNamePlaceholder: 'Doe',
    emailPlaceholder: 'email@example.com',
    role: 'Role',
    createUser: 'Create User',
    superAdminOnly: 'Only Admins and Super Admins can manage users.',
    user: 'User',
    actions: 'Actions',
    noName: 'No name',
    editRole: 'Edit Role',
    errorLoadingUsers: 'Error loading users',
    userCreated: 'User created successfully',
    errorCreatingUser: 'Error creating user',
    emailAlreadyRegistered: 'A user with this email address already exists',
    passwordCopied: 'Password copied',
    roleUpdated: 'Role updated successfully',
    errorUpdatingRole: 'Error updating role',
    errorRemovingRole: 'Error removing role',
    roleRemoved: 'Role removed',
    resetPassword: 'Reset Password',
    resetPasswordTitle: 'Reset User Password',
    passwordResetSuccess: 'Password reset successfully!',
    shareNewPassword: 'Share this new password with the user.',
    resetPasswordBtn: 'Reset Password',
    passwordResetSuccessToast: 'Password reset successfully',
    errorResettingPassword: 'Error resetting password',
    impersonate: 'Impersonate',
    impersonateTitle: 'Impersonation started',
    impersonateDescription: 'You are now viewing admin as this user',
  },
  fr: {
    newUser: 'Nouvel utilisateur',
    createNewUser: 'Créer un nouvel utilisateur',
    userCreatedSuccess: 'Utilisateur créé avec succès !',
    sharePassword: 'Partagez ce mot de passe temporaire avec l\'utilisateur. Il devra le changer lors de sa première connexion.',
    close: 'Fermer',
    firstName: 'Prénom',
    lastName: 'Nom',
    firstNamePlaceholder: 'Jean',
    lastNamePlaceholder: 'Dupont',
    emailPlaceholder: 'email@exemple.fr',
    role: 'Rôle',
    createUser: 'Créer l\'utilisateur',
    superAdminOnly: 'Seuls les Admins et Super Admins peuvent gérer les utilisateurs.',
    user: 'Utilisateur',
    actions: 'Actions',
    noName: 'Sans nom',
    editRole: 'Modifier le rôle',
    errorLoadingUsers: 'Erreur lors du chargement des utilisateurs',
    userCreated: 'Utilisateur créé avec succès',
    errorCreatingUser: 'Erreur lors de la création de l\'utilisateur',
    emailAlreadyRegistered: 'Un utilisateur avec cette adresse email existe déjà',
    passwordCopied: 'Mot de passe copié',
    roleUpdated: 'Rôle mis à jour avec succès',
    errorUpdatingRole: 'Erreur lors de la mise à jour du rôle',
    errorRemovingRole: 'Erreur lors de la suppression du rôle',
    roleRemoved: 'Rôle supprimé',
    resetPassword: 'Réinitialiser le mot de passe',
    resetPasswordTitle: 'Réinitialiser le mot de passe',
    passwordResetSuccess: 'Mot de passe réinitialisé avec succès !',
    shareNewPassword: 'Partagez ce nouveau mot de passe avec l\'utilisateur.',
    resetPasswordBtn: 'Réinitialiser',
    passwordResetSuccessToast: 'Mot de passe réinitialisé avec succès',
    errorResettingPassword: 'Erreur lors de la réinitialisation du mot de passe',
    impersonate: 'Simuler l\'utilisateur',
    impersonateTitle: 'Simulation démarrée',
    impersonateDescription: 'Vous visualisez l\'admin comme cet utilisateur',
  },
  es: {
    newUser: 'Nuevo Usuario',
    createNewUser: 'Crear Nuevo Usuario',
    userCreatedSuccess: '¡Usuario creado con éxito!',
    sharePassword: 'Comparte esta contraseña temporal con el usuario. Deberá cambiarla en su primer inicio de sesión.',
    close: 'Cerrar',
    firstName: 'Nombre',
    lastName: 'Apellido',
    firstNamePlaceholder: 'Juan',
    lastNamePlaceholder: 'García',
    emailPlaceholder: 'email@ejemplo.es',
    role: 'Rol',
    createUser: 'Crear Usuario',
    superAdminOnly: 'Solo los Admins y Super Admins pueden gestionar usuarios.',
    user: 'Usuario',
    actions: 'Acciones',
    noName: 'Sin nombre',
    editRole: 'Editar Rol',
    errorLoadingUsers: 'Error al cargar usuarios',
    userCreated: 'Usuario creado con éxito',
    errorCreatingUser: 'Error al crear usuario',
    emailAlreadyRegistered: 'Ya existe un usuario con esta dirección de email',
    passwordCopied: 'Contraseña copiada',
    roleUpdated: 'Rol actualizado con éxito',
    errorUpdatingRole: 'Error al actualizar el rol',
    errorRemovingRole: 'Error al eliminar el rol',
    roleRemoved: 'Rol eliminado',
    resetPassword: 'Restablecer contraseña',
    resetPasswordTitle: 'Restablecer contraseña del usuario',
    passwordResetSuccess: '¡Contraseña restablecida con éxito!',
    shareNewPassword: 'Comparte esta nueva contraseña con el usuario.',
    resetPasswordBtn: 'Restablecer',
    passwordResetSuccessToast: 'Contraseña restablecida con éxito',
    errorResettingPassword: 'Error al restablecer la contraseña',
    impersonate: 'Simular usuario',
    impersonateTitle: 'Simulación iniciada',
    impersonateDescription: 'Estás viendo el admin como este usuario',
  },
};

const AdminAccounts: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const { isSuperAdmin, isAdmin, user: currentUser, session, realUserRole, startImpersonation } = useAuth();
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [resetPasswordDialogOpen, setResetPasswordDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserWithRole | null>(null);
  const [newRole, setNewRole] = useState<string>('viewer');
  
  // New user form state
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserFirstName, setNewUserFirstName] = useState('');
  const [newUserLastName, setNewUserLastName] = useState('');
  const [newUserRole, setNewUserRole] = useState<string>('viewer');
  const [creating, setCreating] = useState(false);
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Reset password state
  const [resetting, setResetting] = useState(false);
  const [resetPassword, setResetPassword] = useState<string | null>(null);
  const [showResetPassword, setShowResetPassword] = useState(false);

  const tr = (key: keyof typeof translations.it) => {
    return translations[language as keyof typeof translations]?.[key] || translations.en[key];
  };

  const canManageUsers = isSuperAdmin || isAdmin;

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, email, first_name, last_name, created_at');

      if (profilesError) throw profilesError;

      const { data: roles, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, role');

      if (rolesError) throw rolesError;

      const usersWithRoles = profiles?.map(profile => ({
        ...profile,
        role: roles?.find(r => r.user_id === profile.id)?.role || null
      })) || [];

      setUsers(usersWithRoles);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        title: t('error'),
        description: tr('errorLoadingUsers'),
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async () => {
    if (!newUserEmail || !newUserRole || !canManageUsers) return;
    setCreating(true);

    try {
      const { data, error } = await supabase.functions.invoke('invite-user', {
        body: {
          email: newUserEmail,
          firstName: newUserFirstName,
          lastName: newUserLastName,
          role: newUserRole
        }
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      setCreatedPassword(data.tempPassword);
      
      toast({
        title: t('success'),
        description: tr('userCreated')
      });

      fetchUsers();
    } catch (error: any) {
      console.error('Error creating user:', error);
      const errorMessage = error.message?.includes('already been registered') 
        ? tr('emailAlreadyRegistered') 
        : (error.message || tr('errorCreatingUser'));
      toast({
        title: t('error'),
        description: errorMessage,
        variant: 'destructive'
      });
    } finally {
      setCreating(false);
    }
  };

  const handleCloseCreateDialog = () => {
    setCreateDialogOpen(false);
    setNewUserEmail('');
    setNewUserFirstName('');
    setNewUserLastName('');
    setNewUserRole('viewer');
    setCreatedPassword(null);
    setShowPassword(false);
  };

  const copyPassword = () => {
    if (createdPassword) {
      navigator.clipboard.writeText(createdPassword);
      toast({
        title: t('success'),
        description: tr('passwordCopied')
      });
    }
  };

  const copyResetPassword = () => {
    if (resetPassword) {
      navigator.clipboard.writeText(resetPassword);
      toast({
        title: t('success'),
        description: tr('passwordCopied')
      });
    }
  };

  const handleUpdateRole = async () => {
    if (!selectedUser || !canManageUsers) return;

    try {
      const { data: existingRole } = await supabase
        .from('user_roles')
        .select('id')
        .eq('user_id', selectedUser.id)
        .maybeSingle();

      if (existingRole) {
        const { error } = await supabase
          .from('user_roles')
          .update({ role: newRole as 'super_admin' | 'admin' | 'editor' | 'viewer' })
          .eq('user_id', selectedUser.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('user_roles')
          .insert({ user_id: selectedUser.id, role: newRole as 'super_admin' | 'admin' | 'editor' | 'viewer' });
        if (error) throw error;
      }

      toast({
        title: t('success'),
        description: tr('roleUpdated')
      });

      setDialogOpen(false);
      fetchUsers();
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        title: t('error'),
        description: tr('errorUpdatingRole'),
        variant: 'destructive'
      });
    }
  };

  const handleDeleteRole = async (userId: string) => {
    if (!canManageUsers) return;

    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId);

      if (error) throw error;

      toast({
        title: t('success'),
        description: tr('roleRemoved')
      });

      fetchUsers();
    } catch (error) {
      console.error('Error deleting role:', error);
      toast({
        title: t('error'),
        description: tr('errorRemovingRole'),
        variant: 'destructive'
      });
    }
  };

  const handleResetPassword = async () => {
    if (!selectedUser || !canManageUsers) return;
    setResetting(true);

    try {
      const { data, error } = await supabase.functions.invoke('reset-user-password', {
        body: { userId: selectedUser.id }
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      setResetPassword(data.newPassword);
      
      toast({
        title: t('success'),
        description: tr('passwordResetSuccessToast')
      });
    } catch (error: any) {
      console.error('Error resetting password:', error);
      toast({
        title: t('error'),
        description: error.message || tr('errorResettingPassword'),
        variant: 'destructive'
      });
    } finally {
      setResetting(false);
    }
  };

  const handleCloseResetPasswordDialog = () => {
    setResetPasswordDialogOpen(false);
    setSelectedUser(null);
    setResetPassword(null);
    setShowResetPassword(false);
  };

  const handleImpersonate = (user: UserWithRole) => {
    if (realUserRole === 'super_admin' && user.role) {
      const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ') || null;
      startImpersonation({
        id: user.id,
        email: user.email,
        full_name: fullName,
        role: user.role
      });
      toast({
        title: tr('impersonateTitle'),
        description: tr('impersonateDescription')
      });
    }
  };

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">{t('accounts')}</h1>
        {canManageUsers && (
          <Dialog open={createDialogOpen} onOpenChange={(open) => {
            if (!open) handleCloseCreateDialog();
            else setCreateDialogOpen(true);
          }}>
            <DialogTrigger asChild>
              <Button className="btn-primary gap-2">
                <Plus className="w-4 h-4" />
                {tr('newUser')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {tr('createNewUser')}
                </DialogTitle>
              </DialogHeader>
              
              {createdPassword ? (
                <div className="space-y-4 py-4">
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium mb-2">
                      {tr('userCreatedSuccess')}
                    </p>
                    <p className="text-xs text-muted-foreground mb-3">
                      {tr('sharePassword')}
                    </p>
                    <div className="flex items-center gap-2">
                      <Input 
                        type={showPassword ? 'text' : 'password'} 
                        value={createdPassword} 
                        readOnly 
                        className="font-mono text-sm"
                      />
                      <Button variant="outline" size="icon" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button variant="outline" size="icon" onClick={copyPassword}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <Button onClick={handleCloseCreateDialog} className="w-full">
                    {tr('close')}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="newEmail">{t('email')} *</Label>
                    <Input
                      id="newEmail"
                      type="email"
                      value={newUserEmail}
                      onChange={(e) => setNewUserEmail(e.target.value)}
                      placeholder={tr('emailPlaceholder')}
                      className="input-styled"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="newFirstName">{tr('firstName')}</Label>
                      <Input
                        id="newFirstName"
                        value={newUserFirstName}
                        onChange={(e) => setNewUserFirstName(e.target.value)}
                        placeholder={tr('firstNamePlaceholder')}
                        className="input-styled"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newLastName">{tr('lastName')}</Label>
                      <Input
                        id="newLastName"
                        value={newUserLastName}
                        onChange={(e) => setNewUserLastName(e.target.value)}
                        placeholder={tr('lastNamePlaceholder')}
                        className="input-styled"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>{tr('role')} *</Label>
                    <Select value={newUserRole} onValueChange={setNewUserRole}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="viewer">Viewer</SelectItem>
                        <SelectItem value="editor">Editor</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button 
                    onClick={handleCreateUser} 
                    disabled={creating || !newUserEmail}
                    className="w-full btn-primary"
                  >
                    {creating ? t('loading') : tr('createUser')}
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </div>

      {!canManageUsers && (
        <div className="card-elevated p-4 mb-6 bg-warning/10 border-warning/20">
          <p className="text-sm text-warning-foreground">
            {tr('superAdminOnly')}
          </p>
        </div>
      )}

      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  {tr('user')}
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  {t('email')}
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  {tr('role')}
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                  {tr('actions')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.filter(user => user.role !== 'super_admin').map((user) => (
                <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium text-foreground">
                        {[user.first_name, user.last_name].filter(Boolean).join(' ') || tr('noName')}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                  <td className="px-4 py-3">
                    {user.role ? (
                      <Badge className={roleColors[user.role] || 'bg-muted'}>
                        {user.role.replace('_', ' ')}
                      </Badge>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {user.id !== currentUser?.id && (
                      <div className="flex items-center justify-end gap-2">
                        {/* Impersonate Button - Only for super_admin */}
                        {realUserRole === 'super_admin' && user.role && user.role !== 'super_admin' && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            title={tr('impersonate')}
                            onClick={() => handleImpersonate(user)}
                          >
                            <UserCheck className="w-4 h-4" />
                          </Button>
                        )}
                        
                        {/* Reset Password Button - Available to both admin and super_admin */}
                        {canManageUsers && (
                          <Dialog open={resetPasswordDialogOpen && selectedUser?.id === user.id} onOpenChange={(open) => {
                            if (!open) handleCloseResetPasswordDialog();
                            else {
                              setResetPasswordDialogOpen(true);
                              setSelectedUser(user);
                            }
                          }}>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" title={tr('resetPassword')}>
                                <Key className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>{tr('resetPasswordTitle')}</DialogTitle>
                              </DialogHeader>
                              
                              {resetPassword ? (
                                <div className="space-y-4 py-4">
                                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                                    <p className="text-sm text-green-600 dark:text-green-400 font-medium mb-2">
                                      {tr('passwordResetSuccess')}
                                    </p>
                                    <p className="text-xs text-muted-foreground mb-3">
                                      {tr('shareNewPassword')}
                                    </p>
                                    <div className="flex items-center gap-2">
                                      <Input 
                                        type={showResetPassword ? 'text' : 'password'} 
                                        value={resetPassword} 
                                        readOnly 
                                        className="font-mono text-sm"
                                      />
                                      <Button variant="outline" size="icon" onClick={() => setShowResetPassword(!showResetPassword)}>
                                        {showResetPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                      </Button>
                                      <Button variant="outline" size="icon" onClick={copyResetPassword}>
                                        <Copy className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  </div>
                                  <Button onClick={handleCloseResetPasswordDialog} className="w-full">
                                    {tr('close')}
                                  </Button>
                                </div>
                              ) : (
                                <div className="space-y-4 py-4">
                                  <div className="space-y-2">
                                    <Label>{tr('user')}</Label>
                                    <p className="text-sm text-muted-foreground">{selectedUser?.email}</p>
                                  </div>
                                  <Button 
                                    onClick={handleResetPassword} 
                                    disabled={resetting}
                                    className="w-full btn-primary"
                                  >
                                    {resetting ? t('loading') : tr('resetPasswordBtn')}
                                  </Button>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        )}

                        {/* Role Management - Available to admin and super_admin */}
                        {canManageUsers && user.role !== 'super_admin' && (
                          <>
                            <Dialog open={dialogOpen && selectedUser?.id === user.id} onOpenChange={(open) => {
                              setDialogOpen(open);
                              if (open) {
                                setSelectedUser(user);
                                setNewRole(user.role || 'viewer');
                              }
                            }}>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <Shield className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>
                                    {tr('editRole')}
                                  </DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                  <div className="space-y-2">
                                    <Label>{tr('user')}</Label>
                                    <p className="text-sm text-muted-foreground">{selectedUser?.email}</p>
                                  </div>
                                  <div className="space-y-2">
                                    <Label>{tr('role')}</Label>
                                    <Select value={newRole} onValueChange={setNewRole}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="viewer">Viewer</SelectItem>
                                        <SelectItem value="editor">Editor</SelectItem>
                                        <SelectItem value="admin">Admin</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <Button onClick={handleUpdateRole} className="w-full btn-primary">
                                    {t('save')}
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                            
                            {user.role && user.role !== 'super_admin' && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleDeleteRole(user.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAccounts;
