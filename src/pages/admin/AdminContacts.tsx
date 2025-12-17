import React, { useState, useEffect } from 'react';
import { Mail, Calendar, Trash2, Search, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { it, enUS, fr, es } from 'date-fns/locale';

interface ContactSubmission {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string | null;
  is_read: boolean;
  created_at: string;
}

const locales = { it, en: enUS, fr, es };

const AdminContacts: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const { isAdmin } = useAuth();
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState<ContactSubmission | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSubmissions(data || []);
    } catch (error) {
      console.error('Error fetching submissions:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nel caricamento dei contatti' : 'Error loading contacts',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (submission: ContactSubmission) => {
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .update({ is_read: true })
        .eq('id', submission.id);

      if (error) throw error;
      fetchSubmissions();
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(language === 'it' ? 'Sei sicuro di voler eliminare questo messaggio?' : 'Are you sure you want to delete this message?')) return;

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: t('success'),
        description: language === 'it' ? 'Messaggio eliminato' : 'Message deleted'
      });

      setSelectedSubmission(null);
      fetchSubmissions();
    } catch (error) {
      console.error('Error deleting submission:', error);
      toast({
        title: t('error'),
        description: language === 'it' ? 'Errore nell\'eliminazione' : 'Error deleting',
        variant: 'destructive'
      });
    }
  };

  const openSubmission = (submission: ContactSubmission) => {
    setSelectedSubmission(submission);
    if (!submission.is_read) {
      markAsRead(submission);
    }
  };

  const filteredSubmissions = submissions.filter(s => 
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.subject?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const unreadCount = submissions.filter(s => !s.is_read).length;

  if (loading) {
    return <div className="animate-pulse">{t('loading')}</div>;
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-display font-bold text-foreground">{t('contacts')}</h1>
          {unreadCount > 0 && (
            <Badge className="bg-destructive text-destructive-foreground">
              {unreadCount} {language === 'it' ? 'nuovi' : 'new'}
            </Badge>
          )}
        </div>
        {isAdmin && (
          <Link to="/admin/contatti/impostazioni">
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              {language === 'it' ? 'Impostazioni Form' : 'Form Settings'}
            </Button>
          </Link>
        )}
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={language === 'it' ? 'Cerca per nome, email o oggetto...' : 'Search by name, email or subject...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-styled pl-10"
          />
        </div>
      </div>

      {/* Submissions List */}
      <div className="card-elevated overflow-hidden">
        <div className="divide-y divide-border">
          {filteredSubmissions.length === 0 ? (
            <div className="px-4 py-8 text-center text-muted-foreground">
              {language === 'it' ? 'Nessun messaggio trovato' : 'No messages found'}
            </div>
          ) : (
            filteredSubmissions.map((submission) => (
              <div
                key={submission.id}
                onClick={() => openSubmission(submission)}
                className={`px-4 py-4 hover:bg-muted/30 transition-colors cursor-pointer ${
                  !submission.is_read ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      !submission.is_read ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    }`}>
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`font-medium truncate ${!submission.is_read ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {submission.name || language === 'it' ? 'Senza nome' : 'No name'}
                        </span>
                        {!submission.is_read && (
                          <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{submission.email}</p>
                      {submission.subject && (
                        <p className="text-sm font-medium text-foreground truncate mt-1">{submission.subject}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground flex-shrink-0">
                    {format(new Date(submission.created_at), 'dd MMM yyyy', {
                      locale: locales[language as keyof typeof locales] || locales.en
                    })}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              {selectedSubmission?.subject || (language === 'it' ? 'Messaggio' : 'Message')}
            </DialogTitle>
          </DialogHeader>

          {selectedSubmission && (
            <div className="space-y-4 py-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('name')}</p>
                  <p className="font-medium">{selectedSubmission.name || '-'}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('email')}</p>
                  <p className="font-medium">{selectedSubmission.email}</p>
                </div>
                {selectedSubmission.phone && (
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('phone')}</p>
                    <p className="font-medium">{selectedSubmission.phone}</p>
                  </div>
                )}
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    {language === 'it' ? 'Data' : 'Date'}
                  </p>
                  <p className="font-medium">
                    {format(new Date(selectedSubmission.created_at), 'dd MMMM yyyy, HH:mm', {
                      locale: locales[language as keyof typeof locales] || locales.en
                    })}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{t('message')}</p>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="whitespace-pre-wrap">{selectedSubmission.message || '-'}</p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(selectedSubmission.id)}
                  className="gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  {t('delete')}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.location.href = `mailto:${selectedSubmission.email}`}
                  className="gap-2"
                >
                  <Mail className="w-4 h-4" />
                  {language === 'it' ? 'Rispondi' : 'Reply'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminContacts;
