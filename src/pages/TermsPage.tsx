import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/i18n/LanguageContext';

const TermsPage: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    it: {
      title: 'Condizioni Generali di Vendita',
      metaDescription: 'Condizioni generali di vendita di EastSide Agency',
      lastUpdate: 'Ultimo aggiornamento: Dicembre 2024',
      sections: [
        {
          title: '1. Dati della Società',
          content: `EastSide Agency S.r.l.
Sede legale: Via Example 123, 20100 Milano (MI), Italia
P.IVA: IT12345678901
REA: MI-1234567
Email: info@eastside.agency`
        },
        {
          title: '2. Oggetto',
          content: 'Le presenti condizioni generali disciplinano la fornitura dei servizi di web development, marketing digitale e consulenza offerti da EastSide Agency S.r.l. (di seguito "Fornitore") ai propri clienti (di seguito "Cliente").'
        },
        {
          title: '3. Accettazione delle Condizioni',
          content: 'L\'accettazione di un preventivo o la sottoscrizione di un contratto implica l\'accettazione integrale delle presenti condizioni generali di vendita.'
        },
        {
          title: '4. Servizi Offerti',
          content: `Il Fornitore offre i seguenti servizi:
• Sviluppo e realizzazione di siti web e applicazioni web
• Servizi di marketing digitale (SEO, SEM, Social Media Marketing)
• Email marketing e automazione
• Consulenza strategica digitale
• Manutenzione e supporto tecnico`
        },
        {
          title: '5. Preventivi e Ordini',
          content: 'I preventivi hanno validità di 30 giorni dalla data di emissione, salvo diversa indicazione. L\'ordine si considera confermato alla ricezione dell\'accettazione scritta del preventivo e del pagamento dell\'anticipo concordato.'
        },
        {
          title: '6. Prezzi e Pagamenti',
          content: `I prezzi indicati nei preventivi sono da intendersi al netto di IVA. Le modalità di pagamento standard prevedono:
• 30% all'accettazione del preventivo
• 40% alla consegna della prima bozza/versione
• 30% al completamento del progetto

Salvo diverso accordo scritto tra le parti.`
        },
        {
          title: '7. Tempi di Consegna',
          content: 'I tempi di consegna indicati nei preventivi sono da considerarsi indicativi e non vincolanti. Eventuali ritardi dovuti a cause non imputabili al Fornitore non daranno diritto a risarcimenti.'
        },
        {
          title: '8. Proprietà Intellettuale',
          content: 'Tutti i diritti di proprietà intellettuale sui materiali creati dal Fornitore rimarranno di proprietà del Fornitore fino al completo pagamento del corrispettivo. A pagamento avvenuto, i diritti di utilizzo verranno trasferiti al Cliente secondo quanto specificato nel contratto.'
        },
        {
          title: '9. Riservatezza',
          content: 'Entrambe le parti si impegnano a mantenere riservate tutte le informazioni confidenziali scambiate durante la collaborazione.'
        },
        {
          title: '10. Limitazione di Responsabilità',
          content: 'Il Fornitore non sarà responsabile per danni indiretti, incidentali o consequenziali derivanti dall\'utilizzo dei servizi forniti. La responsabilità massima del Fornitore sarà in ogni caso limitata all\'importo pagato dal Cliente per i servizi in questione.'
        },
        {
          title: '11. Recesso e Risoluzione',
          content: 'Il Cliente può recedere dal contratto in qualsiasi momento, fermo restando l\'obbligo di pagamento per i servizi già erogati e i costi sostenuti. Il Fornitore può risolvere il contratto in caso di mancato pagamento o violazione delle presenti condizioni.'
        },
        {
          title: '12. Foro Competente',
          content: 'Per qualsiasi controversia derivante dal presente contratto sarà competente in via esclusiva il Foro di Milano.'
        },
        {
          title: '13. Contatti',
          content: `Per qualsiasi informazione relativa alle presenti condizioni:
EastSide Agency S.r.l.
Via Example 123, 20100 Milano (MI), Italia
Email: info@eastside.agency`
        }
      ]
    },
    en: {
      title: 'Terms and Conditions',
      metaDescription: 'Terms and conditions of EastSide Agency',
      lastUpdate: 'Last update: December 2024',
      sections: [
        {
          title: '1. Company Information',
          content: `EastSide Agency S.r.l.
Registered office: Via Example 123, 20100 Milan (MI), Italy
VAT: IT12345678901
REA: MI-1234567
Email: info@eastside.agency`
        },
        {
          title: '2. Purpose',
          content: 'These general terms and conditions govern the provision of web development, digital marketing and consulting services offered by EastSide Agency S.r.l. (hereinafter "Provider") to its clients (hereinafter "Client").'
        },
        {
          title: '3. Acceptance of Terms',
          content: 'Acceptance of a quote or signing of a contract implies full acceptance of these general terms and conditions of sale.'
        },
        {
          title: '4. Services Offered',
          content: `The Provider offers the following services:
• Development and creation of websites and web applications
• Digital marketing services (SEO, SEM, Social Media Marketing)
• Email marketing and automation
• Digital strategic consulting
• Maintenance and technical support`
        },
        {
          title: '5. Quotes and Orders',
          content: 'Quotes are valid for 30 days from the date of issue, unless otherwise indicated. The order is considered confirmed upon receipt of written acceptance of the quote and payment of the agreed deposit.'
        },
        {
          title: '6. Prices and Payments',
          content: `Prices shown in quotes are exclusive of VAT. Standard payment terms are:
• 30% upon acceptance of the quote
• 40% upon delivery of the first draft/version
• 30% upon project completion

Unless otherwise agreed in writing between the parties.`
        },
        {
          title: '7. Delivery Times',
          content: 'Delivery times indicated in quotes are to be considered indicative and non-binding. Any delays due to causes not attributable to the Provider shall not give rise to compensation.'
        },
        {
          title: '8. Intellectual Property',
          content: 'All intellectual property rights in materials created by the Provider shall remain the property of the Provider until full payment of the consideration. Once payment is made, usage rights will be transferred to the Client as specified in the contract.'
        },
        {
          title: '9. Confidentiality',
          content: 'Both parties agree to keep confidential all confidential information exchanged during the collaboration.'
        },
        {
          title: '10. Limitation of Liability',
          content: 'The Provider shall not be liable for indirect, incidental or consequential damages arising from the use of the services provided. The maximum liability of the Provider shall in any case be limited to the amount paid by the Client for the services in question.'
        },
        {
          title: '11. Withdrawal and Termination',
          content: 'The Client may withdraw from the contract at any time, without prejudice to the obligation to pay for services already rendered and costs incurred. The Provider may terminate the contract in case of non-payment or breach of these terms.'
        },
        {
          title: '12. Jurisdiction',
          content: 'For any dispute arising from this contract, the Court of Milan shall have exclusive jurisdiction.'
        },
        {
          title: '13. Contact',
          content: `For any information regarding these terms:
EastSide Agency S.r.l.
Via Example 123, 20100 Milan (MI), Italy
Email: info@eastside.agency`
        }
      ]
    },
    fr: {
      title: 'Conditions Générales de Vente',
      metaDescription: 'Conditions générales de vente de EastSide Agency',
      lastUpdate: 'Dernière mise à jour : Décembre 2024',
      sections: [
        {
          title: '1. Informations sur la Société',
          content: `EastSide Agency S.r.l.
Siège social : Via Example 123, 20100 Milan (MI), Italie
TVA : IT12345678901
REA : MI-1234567
Email : info@eastside.agency`
        },
        {
          title: '2. Objet',
          content: 'Les présentes conditions générales régissent la fourniture des services de développement web, marketing digital et conseil proposés par EastSide Agency S.r.l. (ci-après "Prestataire") à ses clients (ci-après "Client").'
        },
        {
          title: '3. Acceptation des Conditions',
          content: 'L\'acceptation d\'un devis ou la signature d\'un contrat implique l\'acceptation intégrale des présentes conditions générales de vente.'
        },
        {
          title: '4. Services Proposés',
          content: `Le Prestataire propose les services suivants :
• Développement et création de sites web et applications web
• Services de marketing digital (SEO, SEM, Social Media Marketing)
• Email marketing et automatisation
• Conseil stratégique digital
• Maintenance et support technique`
        },
        {
          title: '5. Devis et Commandes',
          content: 'Les devis sont valables 30 jours à compter de la date d\'émission, sauf indication contraire. La commande est considérée comme confirmée à réception de l\'acceptation écrite du devis et du paiement de l\'acompte convenu.'
        },
        {
          title: '6. Prix et Paiements',
          content: `Les prix indiqués dans les devis s'entendent hors taxes. Les modalités de paiement standard sont :
• 30% à l'acceptation du devis
• 40% à la livraison de la première ébauche/version
• 30% à l'achèvement du projet

Sauf accord écrit différent entre les parties.`
        },
        {
          title: '7. Délais de Livraison',
          content: 'Les délais de livraison indiqués dans les devis sont à considérer comme indicatifs et non contraignants. Tout retard dû à des causes non imputables au Prestataire ne donnera pas droit à indemnisation.'
        },
        {
          title: '8. Propriété Intellectuelle',
          content: 'Tous les droits de propriété intellectuelle sur les matériaux créés par le Prestataire resteront la propriété du Prestataire jusqu\'au paiement complet de la contrepartie. Une fois le paiement effectué, les droits d\'utilisation seront transférés au Client selon les modalités spécifiées dans le contrat.'
        },
        {
          title: '9. Confidentialité',
          content: 'Les deux parties s\'engagent à maintenir confidentielles toutes les informations confidentielles échangées pendant la collaboration.'
        },
        {
          title: '10. Limitation de Responsabilité',
          content: 'Le Prestataire ne sera pas responsable des dommages indirects, accessoires ou consécutifs découlant de l\'utilisation des services fournis. La responsabilité maximale du Prestataire sera en tout cas limitée au montant payé par le Client pour les services en question.'
        },
        {
          title: '11. Résiliation',
          content: 'Le Client peut résilier le contrat à tout moment, sous réserve de l\'obligation de paiement des services déjà rendus et des frais engagés. Le Prestataire peut résilier le contrat en cas de non-paiement ou de violation des présentes conditions.'
        },
        {
          title: '12. Juridiction',
          content: 'Pour tout litige découlant du présent contrat, le Tribunal de Milan sera exclusivement compétent.'
        },
        {
          title: '13. Contact',
          content: `Pour toute information relative aux présentes conditions :
EastSide Agency S.r.l.
Via Example 123, 20100 Milan (MI), Italie
Email : info@eastside.agency`
        }
      ]
    },
    es: {
      title: 'Términos y Condiciones',
      metaDescription: 'Términos y condiciones de EastSide Agency',
      lastUpdate: 'Última actualización: Diciembre 2024',
      sections: [
        {
          title: '1. Datos de la Empresa',
          content: `EastSide Agency S.r.l.
Sede legal: Via Example 123, 20100 Milán (MI), Italia
IVA: IT12345678901
REA: MI-1234567
Email: info@eastside.agency`
        },
        {
          title: '2. Objeto',
          content: 'Las presentes condiciones generales regulan la prestación de servicios de desarrollo web, marketing digital y consultoría ofrecidos por EastSide Agency S.r.l. (en adelante "Proveedor") a sus clientes (en adelante "Cliente").'
        },
        {
          title: '3. Aceptación de las Condiciones',
          content: 'La aceptación de un presupuesto o la firma de un contrato implica la aceptación íntegra de las presentes condiciones generales de venta.'
        },
        {
          title: '4. Servicios Ofrecidos',
          content: `El Proveedor ofrece los siguientes servicios:
• Desarrollo y creación de sitios web y aplicaciones web
• Servicios de marketing digital (SEO, SEM, Social Media Marketing)
• Email marketing y automatización
• Consultoría estratégica digital
• Mantenimiento y soporte técnico`
        },
        {
          title: '5. Presupuestos y Pedidos',
          content: 'Los presupuestos tienen una validez de 30 días desde la fecha de emisión, salvo indicación contraria. El pedido se considera confirmado a la recepción de la aceptación escrita del presupuesto y del pago del anticipo acordado.'
        },
        {
          title: '6. Precios y Pagos',
          content: `Los precios indicados en los presupuestos no incluyen IVA. Las condiciones de pago estándar son:
• 30% a la aceptación del presupuesto
• 40% a la entrega del primer borrador/versión
• 30% a la finalización del proyecto

Salvo acuerdo escrito diferente entre las partes.`
        },
        {
          title: '7. Plazos de Entrega',
          content: 'Los plazos de entrega indicados en los presupuestos deben considerarse orientativos y no vinculantes. Los retrasos debidos a causas no imputables al Proveedor no darán derecho a indemnización.'
        },
        {
          title: '8. Propiedad Intelectual',
          content: 'Todos los derechos de propiedad intelectual sobre los materiales creados por el Proveedor permanecerán en propiedad del Proveedor hasta el pago completo de la contraprestación. Una vez efectuado el pago, los derechos de uso serán transferidos al Cliente según lo especificado en el contrato.'
        },
        {
          title: '9. Confidencialidad',
          content: 'Ambas partes se comprometen a mantener confidencial toda la información confidencial intercambiada durante la colaboración.'
        },
        {
          title: '10. Limitación de Responsabilidad',
          content: 'El Proveedor no será responsable de los daños indirectos, incidentales o consecuentes derivados del uso de los servicios prestados. La responsabilidad máxima del Proveedor se limitará en todo caso al importe pagado por el Cliente por los servicios en cuestión.'
        },
        {
          title: '11. Desistimiento y Resolución',
          content: 'El Cliente puede desistir del contrato en cualquier momento, sin perjuicio de la obligación de pago de los servicios ya prestados y los costes incurridos. El Proveedor puede resolver el contrato en caso de impago o incumplimiento de las presentes condiciones.'
        },
        {
          title: '12. Jurisdicción',
          content: 'Para cualquier controversia derivada del presente contrato será competente en exclusiva el Tribunal de Milán.'
        },
        {
          title: '13. Contacto',
          content: `Para cualquier información relativa a las presentes condiciones:
EastSide Agency S.r.l.
Via Example 123, 20100 Milán (MI), Italia
Email: info@eastside.agency`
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

export default TermsPage;
