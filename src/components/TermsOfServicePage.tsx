import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { ArrowLeft, FileText, Users, CreditCard, Shield, AlertTriangle, Scale } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export function TermsOfServicePage() {
  const { t } = useLanguage();

  const sections = [
    {
      icon: Users,
      title: "Acceptation des conditions",
      content: [
        "En accédant à nos services, vous acceptez ces conditions d'utilisation",
        "Vous devez avoir au moins 18 ans ou avoir l'autorisation parentale",
        "L'utilisation de nos services implique votre accord total avec ces termes",
        "Ces conditions s'appliquent à tous les utilisateurs de FORUM IPTV"
      ]
    },
    {
      icon: FileText,
      title: "Description du service",
      content: [
        "FORUM IPTV fournit des services de streaming de contenu audiovisuel",
        "Plus de 15 000 chaînes de télévision en haute qualité",
        "Contenu disponible 24h/7 avec support technique dédié",
        "Compatible avec tous les appareils (TV, smartphone, tablette, ordinateur)",
        "Service accessible dans le monde entier"
      ]
    },
    {
      icon: CreditCard,
      title: "Abonnements et paiements",
      content: [
        "Les tarifs sont clairement affichés et incluent toutes les taxes applicables",
        "Paiement sécurisé via nos partenaires de confiance",
        "Renouvellement automatique sauf annulation explicite",
        "Garantie de remboursement de 30 jours sans conditions",
        "Aucun frais caché ou commission supplémentaire"
      ]
    },
    {
      icon: Shield,
      title: "Utilisation acceptable",
      content: [
        "Usage personnel et non commercial uniquement",
        "Interdiction de revente ou redistribution du service",
        "Respect des droits d'auteur et de la propriété intellectuelle",
        "Pas de partage des identifiants avec des tiers",
        "Utilisation conforme aux lois locales et internationales"
      ]
    },
    {
      icon: AlertTriangle,
      title: "Restrictions et interdictions",
      content: [
        "Interdiction d'utiliser le service à des fins illégales",
        "Pas de piratage, hacking ou tentative d'accès non autorisé",
        "Interdiction de perturber le fonctionnement du service",
        "Pas d'utilisation de VPN pour contourner les restrictions géographiques",
        "Respect de la bande passante et des limites d'utilisation"
      ]
    },
    {
      icon: Scale,
      title: "Responsabilités et garanties",
      content: [
        "Service fourni 'tel quel' avec un engagement de qualité",
        "Garantie de disponibilité de 99,9% avec compensation en cas de panne",
        "Support technique disponible 24h/7 pour assistance",
        "Limitation de responsabilité selon les lois applicables",
        "Indemnisation mutuelle en cas de violation des conditions"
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
                <FileText className="h-6 w-6" />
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
              <FileText className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl text-white mb-4">{t('terms.title')}</h1>
            <p className="text-xl text-gray-400 mb-4">
              {t('terms.intro')}
            </p>
            <div className="inline-flex items-center bg-gray-800 rounded-full px-4 py-2">
              <span className="text-gray-400 text-sm">{t('terms.lastUpdated')}: 31 Août 2025</span>
            </div>
          </div>

          {/* Introduction */}
          <Card className="bg-gray-800 border-gray-700 mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl text-white mb-4">Conditions générales d'utilisation</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Bienvenue sur FORUM IPTV ! Ces conditions d'utilisation régissent votre accès et 
                votre utilisation de nos services de streaming IPTV. En utilisant nos services, 
                vous acceptez d'être lié par ces conditions.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Veuillez lire attentivement ces conditions avant d'utiliser nos services. 
                Si vous n'acceptez pas ces conditions, vous ne devez pas utiliser FORUM IPTV.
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

          {/* Additional Important Terms */}
          <Card className="bg-gray-800 border-gray-700 mt-8">
            <CardContent className="p-8">
              <h2 className="text-2xl text-white mb-4">Dispositions importantes</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg text-red-500 mb-2">Modification des conditions</h3>
                  <p className="text-gray-300">
                    Nous nous réservons le droit de modifier ces conditions à tout moment. 
                    Les modifications entrent en vigueur dès leur publication sur notre site.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg text-red-500 mb-2">Résiliation</h3>
                  <p className="text-gray-300">
                    Vous pouvez résilier votre abonnement à tout moment. Nous pouvons suspendre 
                    ou résilier votre accès en cas de violation de ces conditions.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg text-red-500 mb-2">Loi applicable</h3>
                  <p className="text-gray-300">
                    Ces conditions sont régies par les lois internationales sur les 
                    télécommunications et le commerce électronique.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <Card className="bg-gradient-to-r from-red-600/20 to-purple-600/20 border-red-500/30 mt-12">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl text-white mb-4">Questions sur nos conditions ?</h2>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Si vous avez des questions concernant ces conditions d'utilisation 
                ou nos services, notre équipe est là pour vous aider.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-red-600 hover:bg-red-700">
                  Contacter le support
                </Button>
                <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800">
                  FAQ
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-center mt-12">
            <p className="text-gray-500">
              Ces conditions d'utilisation ont été mises à jour pour la dernière fois le 31 août 2025.
              Version 2.1 - Applicable immédiatement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}