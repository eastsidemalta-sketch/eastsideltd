import React from 'react';
import { History, FileText, Database, Calendar, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { SITE_VERSION, VERSION_HISTORY } from '@/config/version';
import { Badge } from '@/components/ui/badge';

const AdminChangelog: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <History className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-display font-bold text-foreground">
            {language === 'it' ? 'Storico Modifiche' : 'Change History'}
          </h1>
        </div>
        <Badge variant="outline" className="text-sm">
          {language === 'it' ? 'Versione attuale' : 'Current version'}: {SITE_VERSION}
        </Badge>
      </div>

      <p className="text-muted-foreground mb-8">
        {language === 'it' 
          ? 'Registro completo di tutte le modifiche apportate al sito. Usa queste informazioni per aggiornare i siti clonati.'
          : 'Complete record of all changes made to the site. Use this information to update cloned sites.'}
      </p>

      <div className="space-y-6">
        {VERSION_HISTORY.map((version, index) => (
          <div 
            key={version.version} 
            className={`card-elevated p-6 ${index === 0 ? 'ring-2 ring-primary/30' : ''}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${index === 0 ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    v{version.version}
                    {index === 0 && (
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        {language === 'it' ? 'Attuale' : 'Current'}
                      </Badge>
                    )}
                  </h2>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {version.date}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                {language === 'it' ? 'Modifiche' : 'Changes'}
              </h3>
              <ul className="space-y-2">
                {version.changes.map((change, changeIndex) => (
                  <li key={changeIndex} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>

            {version.files && version.files.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  {language === 'it' ? 'File Modificati' : 'Modified Files'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {version.files.map((file, fileIndex) => (
                    <code 
                      key={fileIndex}
                      className="text-xs bg-muted px-2 py-1 rounded font-mono"
                    >
                      {file}
                    </code>
                  ))}
                </div>
              </div>
            )}

            {version.sql && (
              <div className="mt-4 pt-4 border-t border-border">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  {language === 'it' ? 'Query SQL da eseguire' : 'SQL Queries to run'}
                </h3>
                <pre className="text-xs bg-muted p-3 rounded overflow-x-auto font-mono">
                  {version.sql}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Info box */}
      <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <h3 className="font-semibold mb-2">
          {language === 'it' ? 'Come usare queste informazioni' : 'How to use this information'}
        </h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• {language === 'it' ? 'Confronta la versione di questo sito con i siti clonati' : 'Compare this site version with cloned sites'}</li>
          <li>• {language === 'it' ? 'Copia i file modificati nei siti che hanno versioni precedenti' : 'Copy modified files to sites with older versions'}</li>
          <li>• {language === 'it' ? 'Esegui le query SQL indicate se necessario' : 'Run the indicated SQL queries if needed'}</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminChangelog;
