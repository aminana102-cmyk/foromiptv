import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";
import { ArrowLeft, Shield, Clock, CreditCard, AlertCircle, CheckCircle } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { navigate } from "./Router";

export function RefundPolicyPage() {
  const { t } = useLanguage();

  const refundSteps = [
    {
      icon: <AlertCircle className="h-6 w-6 text-yellow-500" />,
      title: t('refund.step1Title'),
      description: t('refund.step1Desc')
    },
    {
      icon: <CreditCard className="h-6 w-6 text-blue-500" />,
      title: t('refund.step2Title'),
      description: t('refund.step2Desc')
    },
    {
      icon: <Clock className="h-6 w-6 text-green-500" />,
      title: t('refund.step3Title'),
      description: t('refund.step3Desc')
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-green-600" />,
      title: t('refund.step4Title'),
      description: t('refund.step4Desc')
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-black/95 border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>{t('common.backHome')}</span>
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
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-green-600/20 border border-green-500/30 rounded-full px-6 py-3 mb-6">
              <Shield className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-green-400">{t('refund.guarantee')}</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl mb-6">{t('refund.title')}</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {t('refund.description')}
            </p>
          </div>

          {/* Guarantee Card */}
          <Card className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 mb-12">
            <CardContent className="p-8">
              <div className="text-center">
                <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl text-white mb-4">{t('refund.moneyBackTitle')}</h2>
                <p className="text-gray-300 text-lg mb-6">
                  {t('refund.moneyBackDesc')}
                </p>
                <div className="flex justify-center items-center space-x-8">
                  <div className="text-center">
                    <div className="text-3xl text-green-500 mb-2">30</div>
                    <div className="text-gray-400">{t('refund.days')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-green-500 mb-2">100%</div>
                    <div className="text-gray-400">{t('refund.guarantee')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-green-500 mb-2">0</div>
                    <div className="text-gray-400">{t('refund.questions')}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Refund Process */}
          <div className="mb-12">
            <h2 className="text-3xl text-center mb-8">{t('refund.processTitle')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {refundSteps.map((step, index) => (
                <Card key={index} className="bg-gray-900 border-gray-700">
                  <CardContent className="p-6 text-center">
                    <div className="bg-gray-800 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      {step.icon}
                    </div>
                    <h3 className="text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400 text-sm">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Terms & Conditions */}
          <Card className="bg-gray-900 border-gray-700 mb-12">
            <CardHeader>
              <CardTitle className="text-white text-xl">{t('refund.termsTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-white mb-3">{t('refund.eligibilityTitle')}</h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{t('refund.eligibility1')}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{t('refund.eligibility2')}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{t('refund.eligibility3')}</span>
                  </li>
                </ul>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h4 className="text-white mb-3">{t('refund.refundTimeTitle')}</h4>
                <p className="text-gray-300">{t('refund.refundTimeDesc')}</p>
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h4 className="text-white mb-3">{t('refund.contactTitle')}</h4>
                <p className="text-gray-300 mb-4">{t('refund.contactDesc')}</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-400">Email:</span>
                    <span className="text-white">refunds@forumiptv.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-400">WhatsApp:</span>
                    <span className="text-white">+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center">
            <h3 className="text-2xl text-white mb-4">{t('refund.ctaTitle')}</h3>
            <p className="text-gray-300 mb-6">{t('refund.ctaDesc')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-red-600 hover:bg-red-700"
                onClick={() => navigate('/#packages')}
              >
                {t('refund.startTrial')}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-gray-600 text-white hover:bg-gray-800"
                onClick={() => navigate('/')}
              >
                {t('refund.learnMore')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}