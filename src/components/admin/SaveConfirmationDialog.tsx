import React from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useLanguage } from '@/i18n/LanguageContext';

interface SaveConfirmationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  saving?: boolean;
}

const translations = {
  it: {
    title: 'Conferma salvataggio',
    description: 'Attenzione: una volta salvate le modifiche, non sarà possibile recuperare i dati precedenti. Sei sicuro di voler procedere?',
    cancel: 'Annulla',
    confirm: 'Salva modifiche',
  },
  en: {
    title: 'Confirm save',
    description: 'Warning: once changes are saved, you will not be able to recover the previous data. Are you sure you want to proceed?',
    cancel: 'Cancel',
    confirm: 'Save changes',
  },
  fr: {
    title: 'Confirmer la sauvegarde',
    description: 'Attention : une fois les modifications enregistrées, vous ne pourrez pas récupérer les données précédentes. Êtes-vous sûr de vouloir continuer ?',
    cancel: 'Annuler',
    confirm: 'Enregistrer',
  },
  es: {
    title: 'Confirmar guardado',
    description: 'Atención: una vez guardados los cambios, no podrás recuperar los datos anteriores. ¿Estás seguro de que deseas continuar?',
    cancel: 'Cancelar',
    confirm: 'Guardar cambios',
  },
};

export const SaveConfirmationDialog: React.FC<SaveConfirmationDialogProps> = ({
  open,
  onOpenChange,
  onConfirm,
  saving = false,
}) => {
  const { language } = useLanguage();
  const t = translations[language] || translations.it;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            {t.title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground">
            {t.description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={saving}>{t.cancel}</AlertDialogCancel>
          <AlertDialogAction 
            onClick={onConfirm} 
            disabled={saving}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {saving ? '...' : t.confirm}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default SaveConfirmationDialog;
