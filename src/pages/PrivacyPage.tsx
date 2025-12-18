import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/i18n/LanguageContext';

const PrivacyPage: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    it: {
      title: 'Privacy Policy',
      metaDescription: 'Informativa sulla privacy di EastSide Agency',
      lastUpdate: 'Ultimo aggiornamento: Dicembre 2024',
      sections: [
        {
          title: '1. Titolare del Trattamento',
          content: `EastSide Agency S.r.l.
Sede legale: Via Example 123, 20100 Milano (MI), Italia
P.IVA: IT12345678901
Email: privacy@eastside.agency

Il Titolare del trattamento è responsabile della protezione dei tuoi dati personali e si impegna a rispettare la normativa vigente in materia di privacy (GDPR - Regolamento UE 2016/679).`
        },
        {
          title: '2. Dati Raccolti',
          content: `Raccogliamo le seguenti categorie di dati personali:

• Dati identificativi: nome, cognome, email, numero di telefono
• Dati di navigazione: indirizzo IP, browser utilizzato, pagine visitate
• Dati forniti volontariamente: informazioni inserite nei moduli di contatto

I dati sono raccolti tramite:
• Compilazione di moduli sul sito
• Cookie tecnici e analitici
• Interazione con i nostri servizi`
        },
        {
          title: '3. Finalità del Trattamento',
          content: `I tuoi dati personali sono trattati per le seguenti finalità:

• Rispondere alle tue richieste di informazioni
• Fornire i servizi richiesti
• Adempiere ad obblighi di legge
• Inviare comunicazioni commerciali (previo consenso)
• Migliorare i nostri servizi attraverso analisi statistiche anonimizzate`
        },
        {
          title: '4. Base Giuridica',
          content: `Il trattamento dei tuoi dati si basa su:

• Consenso esplicito per comunicazioni marketing
• Esecuzione di un contratto o misure precontrattuali
• Adempimento di obblighi legali
• Legittimo interesse del Titolare per finalità di sicurezza e miglioramento dei servizi`
        },
        {
          title: '5. Conservazione dei Dati',
          content: `I dati personali sono conservati per il tempo strettamente necessario alle finalità per cui sono stati raccolti:

• Dati contrattuali: 10 anni dalla conclusione del rapporto
• Dati di contatto: 24 mesi dall'ultimo contatto
• Dati di navigazione: 26 mesi
• Dati per finalità marketing: fino alla revoca del consenso`
        },
        {
          title: '6. Condivisione dei Dati',
          content: `I tuoi dati possono essere condivisi con:

• Fornitori di servizi tecnici (hosting, email marketing)
• Consulenti professionali (commercialisti, avvocati)
• Autorità pubbliche quando richiesto dalla legge

Non vendiamo né cediamo i tuoi dati a terzi per finalità di marketing diretto.`
        },
        {
          title: '7. I Tuoi Diritti',
          content: `Ai sensi del GDPR, hai diritto di:

• Accedere ai tuoi dati personali
• Rettificare dati inesatti
• Cancellare i tuoi dati ("diritto all'oblio")
• Limitare il trattamento
• Opporti al trattamento
• Portabilità dei dati
• Revocare il consenso in qualsiasi momento

Per esercitare i tuoi diritti, contattaci all'indirizzo privacy@eastside.agency`
        },
        {
          title: '8. Cookie Policy',
          content: `Il nostro sito utilizza cookie tecnici necessari al funzionamento e cookie analitici per migliorare l'esperienza utente. 

Puoi gestire le tue preferenze sui cookie tramite il banner dedicato o le impostazioni del tuo browser.

Per maggiori informazioni, consulta la nostra Cookie Policy.`
        },
        {
          title: '9. Sicurezza',
          content: `Adottiamo misure tecniche e organizzative appropriate per proteggere i tuoi dati personali da accessi non autorizzati, perdita o distruzione, inclusi:

• Crittografia SSL/TLS
• Accesso limitato ai dati
• Backup regolari
• Formazione del personale`
        },
        {
          title: '10. Trasferimento Dati',
          content: 'I tuoi dati sono trattati principalmente all\'interno dell\'Unione Europea. Nel caso di trasferimenti verso paesi terzi, garantiamo l\'adozione di adeguate garanzie conformemente al GDPR.'
        },
        {
          title: '11. Modifiche alla Privacy Policy',
          content: 'Ci riserviamo il diritto di modificare questa Privacy Policy in qualsiasi momento. Le modifiche saranno pubblicate su questa pagina con indicazione della data di ultimo aggiornamento.'
        },
        {
          title: '12. Contatti',
          content: `Per qualsiasi domanda relativa al trattamento dei tuoi dati personali:

EastSide Agency S.r.l.
Via Example 123, 20100 Milano (MI), Italia
Email: privacy@eastside.agency

Hai inoltre il diritto di proporre reclamo al Garante per la Protezione dei Dati Personali.`
        }
      ]
    },
    en: {
      title: 'Privacy Policy',
      metaDescription: 'Privacy policy of EastSide Agency',
      lastUpdate: 'Last update: December 2024',
      sections: [
        {
          title: '1. Data Controller',
          content: `EastSide Agency S.r.l.
Registered office: Via Example 123, 20100 Milan (MI), Italy
VAT: IT12345678901
Email: privacy@eastside.agency

The Data Controller is responsible for protecting your personal data and is committed to complying with applicable privacy regulations (GDPR - EU Regulation 2016/679).`
        },
        {
          title: '2. Data Collected',
          content: `We collect the following categories of personal data:

• Identification data: name, surname, email, phone number
• Browsing data: IP address, browser used, pages visited
• Voluntarily provided data: information entered in contact forms

Data is collected through:
• Filling out forms on the site
• Technical and analytical cookies
• Interaction with our services`
        },
        {
          title: '3. Purpose of Processing',
          content: `Your personal data is processed for the following purposes:

• Responding to your information requests
• Providing requested services
• Fulfilling legal obligations
• Sending commercial communications (with prior consent)
• Improving our services through anonymized statistical analysis`
        },
        {
          title: '4. Legal Basis',
          content: `The processing of your data is based on:

• Explicit consent for marketing communications
• Performance of a contract or pre-contractual measures
• Compliance with legal obligations
• Legitimate interest of the Controller for security and service improvement purposes`
        },
        {
          title: '5. Data Retention',
          content: `Personal data is retained for the time strictly necessary for the purposes for which it was collected:

• Contractual data: 10 years from the end of the relationship
• Contact data: 24 months from last contact
• Browsing data: 26 months
• Marketing data: until consent is withdrawn`
        },
        {
          title: '6. Data Sharing',
          content: `Your data may be shared with:

• Technical service providers (hosting, email marketing)
• Professional consultants (accountants, lawyers)
• Public authorities when required by law

We do not sell or transfer your data to third parties for direct marketing purposes.`
        },
        {
          title: '7. Your Rights',
          content: `Under the GDPR, you have the right to:

• Access your personal data
• Rectify inaccurate data
• Delete your data ("right to be forgotten")
• Restrict processing
• Object to processing
• Data portability
• Withdraw consent at any time

To exercise your rights, contact us at privacy@eastside.agency`
        },
        {
          title: '8. Cookie Policy',
          content: `Our site uses technical cookies necessary for operation and analytical cookies to improve user experience.

You can manage your cookie preferences through the dedicated banner or your browser settings.

For more information, please see our Cookie Policy.`
        },
        {
          title: '9. Security',
          content: `We adopt appropriate technical and organizational measures to protect your personal data from unauthorized access, loss or destruction, including:

• SSL/TLS encryption
• Limited data access
• Regular backups
• Staff training`
        },
        {
          title: '10. Data Transfer',
          content: 'Your data is processed mainly within the European Union. In case of transfers to third countries, we ensure the adoption of adequate safeguards in accordance with the GDPR.'
        },
        {
          title: '11. Changes to Privacy Policy',
          content: 'We reserve the right to modify this Privacy Policy at any time. Changes will be published on this page with an indication of the date of last update.'
        },
        {
          title: '12. Contact',
          content: `For any questions regarding the processing of your personal data:

EastSide Agency S.r.l.
Via Example 123, 20100 Milan (MI), Italy
Email: privacy@eastside.agency

You also have the right to lodge a complaint with the Data Protection Authority.`
        }
      ]
    },
    fr: {
      title: 'Politique de Confidentialité',
      metaDescription: 'Politique de confidentialité de EastSide Agency',
      lastUpdate: 'Dernière mise à jour : Décembre 2024',
      sections: [
        {
          title: '1. Responsable du Traitement',
          content: `EastSide Agency S.r.l.
Siège social : Via Example 123, 20100 Milan (MI), Italie
TVA : IT12345678901
Email : privacy@eastside.agency

Le Responsable du traitement est chargé de la protection de vos données personnelles et s'engage à respecter la réglementation en vigueur en matière de confidentialité (RGPD - Règlement UE 2016/679).`
        },
        {
          title: '2. Données Collectées',
          content: `Nous collectons les catégories suivantes de données personnelles :

• Données d'identification : nom, prénom, email, numéro de téléphone
• Données de navigation : adresse IP, navigateur utilisé, pages visitées
• Données fournies volontairement : informations saisies dans les formulaires de contact

Les données sont collectées par :
• Remplissage de formulaires sur le site
• Cookies techniques et analytiques
• Interaction avec nos services`
        },
        {
          title: '3. Finalités du Traitement',
          content: `Vos données personnelles sont traitées aux fins suivantes :

• Répondre à vos demandes d'information
• Fournir les services demandés
• Remplir les obligations légales
• Envoyer des communications commerciales (avec consentement préalable)
• Améliorer nos services par des analyses statistiques anonymisées`
        },
        {
          title: '4. Base Juridique',
          content: `Le traitement de vos données repose sur :

• Consentement explicite pour les communications marketing
• Exécution d'un contrat ou mesures précontractuelles
• Respect des obligations légales
• Intérêt légitime du Responsable à des fins de sécurité et d'amélioration des services`
        },
        {
          title: '5. Conservation des Données',
          content: `Les données personnelles sont conservées pendant le temps strictement nécessaire aux finalités pour lesquelles elles ont été collectées :

• Données contractuelles : 10 ans à compter de la fin de la relation
• Données de contact : 24 mois à compter du dernier contact
• Données de navigation : 26 mois
• Données marketing : jusqu'au retrait du consentement`
        },
        {
          title: '6. Partage des Données',
          content: `Vos données peuvent être partagées avec :

• Prestataires de services techniques (hébergement, email marketing)
• Consultants professionnels (comptables, avocats)
• Autorités publiques lorsque la loi l'exige

Nous ne vendons ni ne transférons vos données à des tiers à des fins de marketing direct.`
        },
        {
          title: '7. Vos Droits',
          content: `En vertu du RGPD, vous avez le droit de :

• Accéder à vos données personnelles
• Rectifier les données inexactes
• Supprimer vos données ("droit à l'oubli")
• Limiter le traitement
• Vous opposer au traitement
• Portabilité des données
• Retirer votre consentement à tout moment

Pour exercer vos droits, contactez-nous à privacy@eastside.agency`
        },
        {
          title: '8. Politique des Cookies',
          content: `Notre site utilise des cookies techniques nécessaires au fonctionnement et des cookies analytiques pour améliorer l'expérience utilisateur.

Vous pouvez gérer vos préférences de cookies via la bannière dédiée ou les paramètres de votre navigateur.

Pour plus d'informations, veuillez consulter notre Politique des Cookies.`
        },
        {
          title: '9. Sécurité',
          content: `Nous adoptons des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, perte ou destruction, notamment :

• Chiffrement SSL/TLS
• Accès limité aux données
• Sauvegardes régulières
• Formation du personnel`
        },
        {
          title: '10. Transfert de Données',
          content: 'Vos données sont principalement traitées au sein de l\'Union Européenne. En cas de transferts vers des pays tiers, nous garantissons l\'adoption de garanties appropriées conformément au RGPD.'
        },
        {
          title: '11. Modifications de la Politique de Confidentialité',
          content: 'Nous nous réservons le droit de modifier cette Politique de Confidentialité à tout moment. Les modifications seront publiées sur cette page avec indication de la date de dernière mise à jour.'
        },
        {
          title: '12. Contact',
          content: `Pour toute question concernant le traitement de vos données personnelles :

EastSide Agency S.r.l.
Via Example 123, 20100 Milan (MI), Italie
Email : privacy@eastside.agency

Vous avez également le droit de déposer une plainte auprès de l'Autorité de Protection des Données.`
        }
      ]
    },
    es: {
      title: 'Política de Privacidad',
      metaDescription: 'Política de privacidad de EastSide Agency',
      lastUpdate: 'Última actualización: Diciembre 2024',
      sections: [
        {
          title: '1. Responsable del Tratamiento',
          content: `EastSide Agency S.r.l.
Sede legal: Via Example 123, 20100 Milán (MI), Italia
IVA: IT12345678901
Email: privacy@eastside.agency

El Responsable del tratamiento es responsable de la protección de sus datos personales y se compromete a cumplir con la normativa vigente en materia de privacidad (RGPD - Reglamento UE 2016/679).`
        },
        {
          title: '2. Datos Recopilados',
          content: `Recopilamos las siguientes categorías de datos personales:

• Datos identificativos: nombre, apellido, email, número de teléfono
• Datos de navegación: dirección IP, navegador utilizado, páginas visitadas
• Datos proporcionados voluntariamente: información introducida en formularios de contacto

Los datos se recopilan a través de:
• Cumplimentación de formularios en el sitio
• Cookies técnicas y analíticas
• Interacción con nuestros servicios`
        },
        {
          title: '3. Finalidades del Tratamiento',
          content: `Sus datos personales se tratan para las siguientes finalidades:

• Responder a sus solicitudes de información
• Proporcionar los servicios solicitados
• Cumplir con obligaciones legales
• Enviar comunicaciones comerciales (previo consentimiento)
• Mejorar nuestros servicios mediante análisis estadísticos anonimizados`
        },
        {
          title: '4. Base Jurídica',
          content: `El tratamiento de sus datos se basa en:

• Consentimiento explícito para comunicaciones de marketing
• Ejecución de un contrato o medidas precontractuales
• Cumplimiento de obligaciones legales
• Interés legítimo del Responsable para fines de seguridad y mejora de servicios`
        },
        {
          title: '5. Conservación de Datos',
          content: `Los datos personales se conservan durante el tiempo estrictamente necesario para los fines para los que fueron recopilados:

• Datos contractuales: 10 años desde el fin de la relación
• Datos de contacto: 24 meses desde el último contacto
• Datos de navegación: 26 meses
• Datos de marketing: hasta la retirada del consentimiento`
        },
        {
          title: '6. Compartición de Datos',
          content: `Sus datos pueden compartirse con:

• Proveedores de servicios técnicos (hosting, email marketing)
• Consultores profesionales (contables, abogados)
• Autoridades públicas cuando lo exija la ley

No vendemos ni cedemos sus datos a terceros para fines de marketing directo.`
        },
        {
          title: '7. Sus Derechos',
          content: `En virtud del RGPD, tiene derecho a:

• Acceder a sus datos personales
• Rectificar datos inexactos
• Eliminar sus datos ("derecho al olvido")
• Limitar el tratamiento
• Oponerse al tratamiento
• Portabilidad de datos
• Retirar el consentimiento en cualquier momento

Para ejercer sus derechos, contáctenos en privacy@eastside.agency`
        },
        {
          title: '8. Política de Cookies',
          content: `Nuestro sitio utiliza cookies técnicas necesarias para el funcionamiento y cookies analíticas para mejorar la experiencia del usuario.

Puede gestionar sus preferencias de cookies a través del banner dedicado o la configuración de su navegador.

Para más información, consulte nuestra Política de Cookies.`
        },
        {
          title: '9. Seguridad',
          content: `Adoptamos medidas técnicas y organizativas apropiadas para proteger sus datos personales contra accesos no autorizados, pérdida o destrucción, incluyendo:

• Cifrado SSL/TLS
• Acceso limitado a los datos
• Copias de seguridad regulares
• Formación del personal`
        },
        {
          title: '10. Transferencia de Datos',
          content: 'Sus datos se procesan principalmente dentro de la Unión Europea. En caso de transferencias a terceros países, garantizamos la adopción de garantías adecuadas de conformidad con el RGPD.'
        },
        {
          title: '11. Modificaciones a la Política de Privacidad',
          content: 'Nos reservamos el derecho de modificar esta Política de Privacidad en cualquier momento. Los cambios se publicarán en esta página con indicación de la fecha de última actualización.'
        },
        {
          title: '12. Contacto',
          content: `Para cualquier pregunta relativa al tratamiento de sus datos personales:

EastSide Agency S.r.l.
Via Example 123, 20100 Milán (MI), Italia
Email: privacy@eastside.agency

También tiene derecho a presentar una reclamación ante la Autoridad de Protección de Datos.`
        }
      ]
    }
  };

  const currentContent = content[language] || content.it;

  return (
    <>
      <Helmet>
        <title>{currentContent.title} | EastSide Agency</title>
        <meta name="description" content={currentContent.metaDescription} />
      </Helmet>

      <main className="min-h-screen bg-background">
        <div className="premium-container py-16 md:py-24">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            {currentContent.title}
          </h1>
          <p className="text-muted-foreground mb-12">{currentContent.lastUpdate}</p>

          <div className="prose prose-lg max-w-none">
            {currentContent.sections.map((section, index) => (
              <section key={index} className="mb-10">
                <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-4">
                  {section.title}
                </h2>
                <p className="text-foreground/80 whitespace-pre-line leading-relaxed">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default PrivacyPage;
