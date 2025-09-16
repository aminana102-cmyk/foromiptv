import React from "react";
import { Card, CardContent } from "./ui/card";
import { Shield, Smartphone, Download, Clock, Headphones, Wifi, Globe, Settings, MonitorPlay, Zap } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const featureConfigs = [
  { icon: MonitorPlay, titleKey: 'features.ultraHd', descKey: 'features.ultraHdDesc' },
  { icon: Shield, titleKey: 'features.uptime', descKey: 'features.uptimeDesc' },
  { icon: Smartphone, titleKey: 'features.multiDevice', descKey: 'features.multiDeviceDesc' },
  { icon: Download, titleKey: 'features.offline', descKey: 'features.offlineDesc' },
  { icon: Clock, titleKey: 'features.support', descKey: 'features.supportDesc' },
  { icon: Wifi, titleKey: 'features.adaptive', descKey: 'features.adaptiveDesc' },
  { icon: Globe, titleKey: 'features.globalAccess', descKey: 'features.globalAccessDesc' },
  { icon: Settings, titleKey: 'features.easySetup', descKey: 'features.easySetupDesc' },
  { icon: Zap, titleKey: 'features.instantSwitching', descKey: 'features.instantSwitchingDesc' },
  { icon: Headphones, titleKey: 'features.multiAudio', descKey: 'features.multiAudioDesc' },
];

export function FeaturesSection() {
  const { t } = useLanguage();
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-white mb-4">
            {t('features.title1')} <span className="text-red-500">{t('features.title2')}</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('features.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featureConfigs.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="bg-gray-800 border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-red-600/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-red-600/30 transition-colors">
                    <IconComponent className="h-8 w-8 text-red-500" />
                  </div>

                  <h3 className="text-xl text-white mb-3">{t(feature.titleKey)}</h3>
                  <p className="text-gray-400 leading-relaxed">{t(feature.descKey)}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Technology Stack */}
        <div className="mt-20 bg-black/50 rounded-2xl p-8 border border-gray-800">
          <div className="text-center mb-12">
            <h3 className="text-3xl text-white mb-4">{t('features.techTitle')}</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">{t('features.techDesc')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <h4 className="text-white mb-2">{t('features.sslEncryption')}</h4>
              <p className="text-sm text-gray-400">{t('features.sslSecurity')}</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Zap className="h-6 w-6 text-green-500" />
              </div>
              <h4 className="text-white mb-2">{t('features.cdnNetwork')}</h4>
              <p className="text-sm text-gray-400">{t('features.globalDist')}</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-600/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Settings className="h-6 w-6 text-purple-500" />
              </div>
              <h4 className="text-white mb-2">{t('features.loadBalancing')}</h4>
              <p className="text-sm text-gray-400">{t('features.optimizedPerf')}</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-600/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                <MonitorPlay className="h-6 w-6 text-orange-500" />
              </div>
              <h4 className="text-white mb-2">{t('features.monitoring')}</h4>
              <p className="text-sm text-gray-400">{t('features.proactiveMaint')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
