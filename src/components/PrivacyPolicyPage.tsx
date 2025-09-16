import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { ArrowLeft, Shield, Eye, Lock, Globe, UserCheck, Database } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export function PrivacyPolicyPage() {
  const { t } = useLanguage();

  const sections = [
    {
      icon: Eye,
      title: "Informations que nous collectons",
      content: [
        "Informations personnelles : nom, adresse e-mail, numéro de téléphone",
        "Informations de paiement : traitées de manière sécurisée par nos partenaires de paiement",
        "Données d'utilisation : historique de visionnage, préférences de contenu",
        "Informations techniques : adresse IP, type d'appareil, système d'exploitation"
      ]
    },
    {
      icon: Lock,
      title: "Comment nous utilisons vos informations",
      content: [
        "Fournir et améliorer nos services IPTV",
        "Personnaliser votre expérience de visionnage",
        "Traiter les paiements et gérer votre abonnement",
        "Communiquer avec vous concernant votre compte",
        "Assurer la sécurité et prévenir la fraude"
      ]
    },
    {
      icon: Globe,
      title: "Partage d'informations",
      content: [
        "Nous ne vendons jamais vos données personnelles à des tiers",
        "Partage avec des prestataires de services de confiance (traitement des paiements, support technique)",
        "Conformité aux obligations légales et réglementaires",
        "Protection de nos droits et propriété intellectuelle"
      ]
    },
    {
      icon: Shield,
      title: "Sécurité des données",
      content: [
        "Chiffrement SSL/TLS pour toutes les transmissions de données",
        "Stockage sécurisé dans des centres de données certifiés",
        "Accès limité aux données par le personnel autorisé uniquement",
        "Audits de sécurité réguliers et mises à jour",
        "Surveillance 24h/7 des systèmes de sécurité"
      ]
    },
    {
      icon: UserCheck,
      title: "Vos droits",
      content: [
        "Droit d'accès à vos données personnelles",
        "Droit de rectification des informations incorrectes",
        "Droit à l'effacement (droit à l'oubli)",
        "Droit à la portabilité des données",
        "Droit d'opposition au traitement",
        "Droit de retirer votre consentement à tout moment"
      ]
    },
    {
      icon: Database,
      title: "Conservation des données",
      content: [
        "Données d'abonnement : conservées pendant la durée de votre abonnement",
        "Données de facturation : conservées 7 ans pour conformité comptable",
        "Données d'utilisation : conservées 2 ans pour amélioration du service",
        "Suppression automatique des données après les périodes de conservation"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-black/95 text-white border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => window.history.back()}
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Retour</span>
            </button>
            
            <div className="flex items-center space-x-2">
              <div className="bg-red-600 p-2 rounded-lg">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl tracking-wide">FORUM IPTV</h1>
                <p className="text-xs text-gray-400">{t('footer.tagline')}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="bg-red-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl text-white mb-4">{t('privacy.title')}</h1>
            <p className="text-xl text-gray-400 mb-4">
              {t('privacy.intro')}
            </p>
            <div className="inline-flex items-center bg-gray-800 rounded-full px-4 py-2">
              <span className="text-gray-400 text-sm">{t('privacy.lastUpdated')}: 31 Août 2025</span>
            </div>
          </div>

          {/* Introduction */}
          <Card className="bg-gray-800 border-gray-700 mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl text-white mb-4">Introduction</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Chez FORUM IPTV, nous nous engageons à protéger votre vie privée et vos données personnelles. 
                Cette politique de confidentialité explique comment nous collectons, utilisons, partageons et 
                protégeons vos informations lorsque vous utilisez nos services IPTV.
              </p>
              <p className="text-gray-300 leading-relaxed">
                En utilisant nos services, vous acceptez les pratiques décrites dans cette politique. 
                Nous vous encourageons à lire attentivement ce document et à nous contacter si vous avez des questions.
              </p>
            </CardContent>
          </Card>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <Card key={index} className="bg-gray-800 border-gray-700">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="bg-red-600/20 p-3 rounded-lg">
                        <IconComponent className="h-6 w-6 text-red-500" />
                      </div>
                      <h2 className="text-2xl text-white">{section.title}</h2>
                    </div>
                    <ul className="space-y-3">
                      {section.content.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-3">
                          <div className="bg-green-600 rounded-full p-1 mt-1 flex-shrink-0">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <span className="text-gray-300 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Contact Section */}
          <Card className="bg-gradient-to-r from-red-600/20 to-purple-600/20 border-red-500/30 mt-12">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl text-white mb-4">Questions sur votre vie privée ?</h2>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Si vous avez des questions concernant cette politique de confidentialité ou 
                le traitement de vos données personnelles, n'hésitez pas à nous contacter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-red-600 hover:bg-red-700">
                  Nous contacter
                </Button>
                <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800">
                  Centre d'aide
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-center mt-12">
            <p className="text-gray-500">
              Cette politique de confidentialité a été mise à jour pour la dernière fois le 31 août 2025.
              Nous nous réservons le droit de la modifier à tout moment avec préavis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}