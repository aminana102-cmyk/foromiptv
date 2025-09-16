import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { ArrowLeft, MessageCircle, Check, Crown, Shield } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface PlanData {
  name: string;
  price: string;
  period: string;
  periodText: string;
}

export function CheckoutPage() {
  const { t } = useLanguage();
  const [planData, setPlanData] = useState<PlanData | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  useEffect(() => {
    // Get plan data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const planParam = urlParams.get('plan');
    if (planParam) {
      try {
        const decoded = JSON.parse(decodeURIComponent(planParam));
        setPlanData(decoded);
      } catch (error) {
        console.error('Error parsing plan data:', error);
      }
    }
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleWhatsAppRedirect = () => {
    if (!planData) return;

    let message = '';
    if (planData.name === 'Essai gratuit') {
      message = `Bonjour ! Je souhaite obtenir un essai gratuit de 24h FORUM IPTV.

📋 Détails de ma demande :
• Type : Essai gratuit 24 heures
• Service : Accès complet FORUM IPTV

👤 Mes informations :
• Nom : ${formData.firstName} ${formData.lastName}
• Email : ${formData.email}

Merci de m'envoyer les informations de connexion pour mon essai gratuit !`;
    } else {
      message = `Bonjour ! Je souhaite m'abonner au forfait ${planData.name} FORUM IPTV.

📋 Détails de ma commande :
• Forfait : ${planData.name}
• Durée : ${planData.period} ${planData.periodText}
• Prix : ${planData.price}

👤 Mes informations :
• Nom : ${formData.firstName} ${formData.lastName}
• Email : ${formData.email}

Je suis prêt(e) à procéder au paiement. Merci !`;
    }

    const whatsappNumber = "YOUR_WHATSAPP_NUMBER"; // Replace with actual WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const isFormValid = () => {
    return formData.firstName && formData.lastName && formData.email;
  };

  if (!planData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl mb-4">Chargement...</h2>
          <p className="text-gray-400">Veuillez patienter pendant que nous chargeons votre commande.</p>
        </div>
      </div>
    );
  }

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
                <Crown className="h-6 w-6" />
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
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl text-white mb-4">{t('checkout.title')}</h1>
            <p className="text-gray-400">{planData.name === 'Essai gratuit' ? 'Presque terminé ! Complétez vos informations pour obtenir votre essai gratuit de 24h.' : 'Presque terminé ! Complétez vos informations pour activer votre abonnement IPTV.'}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Personal Information */}
              <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 shadow-2xl">
                <CardHeader className="pb-6">
                  <h3 className="text-2xl text-white flex items-center">
                    <div className="bg-red-600/20 p-2 rounded-lg mr-3">
                      <Shield className="h-6 w-6 text-red-500" />
                    </div>
                    {t('checkout.personalInfo')}
                  </h3>
                  <p className="text-gray-400">{t('checkout.personalDesc')}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-white flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        {t('checkout.firstName')}
                      </Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-red-500 focus:ring-red-500 transition-colors"
                        placeholder="Entrez votre prénom"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-white flex items-center">
                        <span className="text-red-500 mr-1">*</span>
                        {t('checkout.lastName')}
                      </Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-red-500 focus:ring-red-500 transition-colors"
                        placeholder="Entrez votre nom"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white flex items-center">
                      <span className="text-red-500 mr-1">*</span>
                      {t('checkout.email')}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-red-500 focus:ring-red-500 transition-colors"
                      placeholder="exemple@email.com"
                      required
                    />
                    <p className="text-xs text-gray-500">
                      {t('checkout.emailNote')}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <h3 className="text-xl text-white">{t('checkout.paymentMethod')}</h3>
                  <p className="text-gray-400">{t('checkout.paymentDesc')}</p>
                </CardHeader>
                <CardContent>
                  <div className="bg-green-600/20 border border-green-500/30 rounded-lg p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-green-600 p-3 rounded-full">
                        <MessageCircle className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white text-lg">{t('checkout.whatsapp')}</h4>
                        <p className="text-gray-300">{t('checkout.whatsappDesc')}</p>
                      </div>
                      <Check className="h-5 w-5 text-green-500 ml-auto" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-gray-800 border-gray-700 sticky top-8">
                <CardHeader>
                  <h3 className="text-xl text-white">{t('checkout.orderSummary')}</h3>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white">{t('checkout.planSelected')}</span>
                      <Badge className="bg-red-600">{planData.name}</Badge>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400">{t('checkout.duration')}</span>
                      <span className="text-white">{planData.period} {planData.periodText}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">{t('checkout.price')}</span>
                      <span className="text-white">${planData.price}</span>
                    </div>
                  </div>

                  <Separator className="bg-gray-700" />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">{t('checkout.subtotal')}</span>
                      <span className="text-white">${planData.price}</span>
                    </div>
                    <div className="flex items-center justify-between text-xl">
                      <span className="text-white">{t('checkout.total')}</span>
                      <span className="text-red-500">${planData.price}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                    onClick={handleWhatsAppRedirect}
                    disabled={!isFormValid()}
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    {t('checkout.continueWhatsapp')}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    {t('checkout.terms')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
