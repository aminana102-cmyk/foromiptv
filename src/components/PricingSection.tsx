import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Check, Star, Zap, Crown } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { navigate } from "./Router";

const getPricingPlans = (t: (key: string) => string) => [
  {
    name: t('pricing.basic'),
    price: "9.99",
    originalPrice: "11.99",
    period: "1",
    periodText: t('pricing.month'),
    description: "Perfect for trying our service",
    icon: Zap,
    color: "border-gray-600",
    buttonColor: "bg-gray-600 hover:bg-gray-700",
    popular: false,
    discount: "17%",
    features: [
      t('features.15000channels'),
      t('features.8kQuality'),
      t('features.unlimitedDevices'),
      t('features.vipSupport'),
      t('features.allPlatforms'),
      t('features.30dayTrial'),
      t('features.exclusiveContent'),
      t('features.adultContent'),
      t('features.multiLanguageSubs'),
      t('features.offlineDownload')
    ]
  },
  {
    name: t('pricing.premium'),
    price: "24.99",
    originalPrice: "35.97",
    period: "3",
    periodText: t('pricing.months'),
    description: "Great value for regular viewers",
    icon: Star,
    color: "border-red-500",
    buttonColor: "bg-red-600 hover:bg-red-700",
    popular: true,
    discount: "31%",
    features: [
      t('features.15000channels'),
      t('features.8kQuality'),
      t('features.unlimitedDevices'),
      t('features.vipSupport'),
      t('features.allPlatforms'),
      t('features.30dayTrial'),
      t('features.exclusiveContent'),
      t('features.adultContent'),
      t('features.multiLanguageSubs'),
      t('features.offlineDownload')
    ]
  },
  {
    name: t('pricing.elite'),
    price: "35.99",
    originalPrice: "71.94",
    period: "6",
    periodText: t('pricing.months'),
    description: "Best value for families",
    icon: Crown,
    color: "border-yellow-500",
    buttonColor: "bg-yellow-600 hover:bg-yellow-700",
    popular: false,
    discount: "37%",
    features: [
      t('features.15000channels'),
      t('features.8kQuality'),
      t('features.unlimitedDevices'),
      t('features.vipSupport'),
      t('features.allPlatforms'),
      t('features.30dayTrial'),
      t('features.exclusiveContent'),
      t('features.adultContent'),
      t('features.multiLanguageSubs'),
      t('features.offlineDownload')
    ]
  },
  {
    name: t('pricing.pro'),
    price: "49.99",
    originalPrice: "143.88",
    period: "12",
    periodText: t('pricing.months'),
    description: "Maximum savings for long-term users",
    icon: Crown,
    color: "border-purple-500",
    buttonColor: "bg-purple-600 hover:bg-purple-700",
    popular: false,
    discount: "44%",
    features: [
      t('features.15000channels'),
      t('features.8kQuality'),
      t('features.unlimitedDevices'),
      t('features.vipSupport'),
      t('features.allPlatforms'),
      t('features.30dayTrial'),
      t('features.exclusiveContent'),
      t('features.adultContent'),
      t('features.multiLanguageSubs'),
      t('features.offlineDownload')
    ]
  }
];

export function PricingSection() {
  const { t } = useLanguage();
  const pricingPlans = getPricingPlans(t);

  const handlePlanSelect = (plan: any) => {
    // Navigate to checkout with plan details
    const planData = encodeURIComponent(JSON.stringify({
      name: plan.name,
      price: plan.price,
      period: plan.period,
      periodText: plan.periodText
    }));
    navigate(`/checkout?plan=${planData}`);
  };

  return (
    <section id="packages" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-white mb-4">
            {t('pricing.title1')} <span className="text-red-500">{t('pricing.title2')}</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('pricing.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card key={index} className={`bg-gray-900 ${plan.color} border-2 relative overflow-hidden ${plan.popular ? 'lg:scale-105 lg:shadow-2xl' : ''}`}>
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-600 to-red-700 text-white text-center py-2">
                    <Badge className="bg-transparent text-white">{t('pricing.mostPopular')}</Badge>
                  </div>
                )}

                {/* Discount Badge */}
                <div className="absolute top-4 right-4 bg-green-600 text-white px-2 py-1 rounded-full text-xs">
                  -{plan.discount}
                </div>

                <CardHeader className={`text-center ${plan.popular ? 'pt-12' : 'pt-8'}`}>
                  <div className="flex justify-center mb-4">
                    <div className={`p-4 rounded-full ${plan.popular ? 'bg-red-600' : 'bg-gray-800'}`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  <h3 className="text-2xl text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <div className="flex items-baseline justify-center mb-2">
                      <span className="text-5xl text-white">${plan.price}</span>
                      <span className="text-gray-400 ml-2">/{plan.period} {plan.periodText}</span>
                    </div>
                    <div className="text-gray-500 line-through text-sm">
                      ${plan.originalPrice} régulier
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="px-8 pb-8">
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className="bg-green-600 rounded-full p-1 flex-shrink-0">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    className={`w-full ${plan.buttonColor} text-white`}
                    size="lg"
                    onClick={() => handlePlanSelect(plan)}
                  >
                    {t('pricing.getStarted')}
                  </Button>

                  <p className="text-center text-sm text-gray-500 mt-4">
                    {t('pricing.cancelAnytime')}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center bg-green-600/20 border border-green-500/30 rounded-full px-6 py-3">
            <Check className="h-5 w-5 text-green-500 mr-2" />
            <span className="text-green-400">{t('pricing.guarantee')}</span>
          </div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            {t('pricing.guaranteeDesc')}
          </p>
        </div>
      </div>
    </section>
  );
}
