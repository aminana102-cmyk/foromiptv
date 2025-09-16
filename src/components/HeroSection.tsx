import React from "react";
import { Button } from "./ui/button";
import { Play, Shield, Zap, Globe } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "./LanguageContext";
import { navigate } from "./Router";

export function HeroSection() {
  const { t } = useLanguage();

  const handleStartTrial = () => {
    const planData = encodeURIComponent(JSON.stringify({
      name: 'Essai gratuit',
      price: '0',
      period: '24',
      periodText: 'Heures'
    }));
    navigate(`/checkout?plan=${planData}`);
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-black via-gray-900 to-black min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://i.imgur.com/9ATFNjD.png"
          alt="Streaming Entertainment"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2">
                <Zap className="h-4 w-4 text-red-500 mr-2" />
                <span className="text-red-400">{t('hero.badge')}</span>
              </div>

              <h1 className="text-5xl lg:text-6xl leading-tight">
                {t('hero.title1')}
                <span className="text-red-500 block">{t('hero.title2')}</span>
                {t('hero.title3')}
              </h1>

              <p className="text-xl text-gray-300 max-w-lg">
                {t('hero.description')}
              </p>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-gray-300">{t('hero.uptime')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <span className="text-gray-300">{t('hero.quality')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-blue-500" />
                <span className="text-gray-300">{t('hero.access')}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-lg px-8 py-4" onClick={handleStartTrial}>
                <Play className="h-5 w-5 mr-2" />
                {t('hero.startTrial')}
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-800">
              <div>
                <div className="text-3xl text-red-500">15,000+</div>
                <div className="text-gray-400">{t('hero.channels')}</div>
              </div>
              <div>
                <div className="text-3xl text-red-500">50,000+</div>
                <div className="text-gray-400">{t('hero.content')}</div>
              </div>
              <div>
                <div className="text-3xl text-red-500">99.9%</div>
                <div className="text-gray-400">{t('hero.uptime')}</div>
              </div>
            </div>
          </div>

          {/* Device Mockup */}
          <div className="relative">
            <div className="relative bg-gray-900 rounded-2xl p-4 shadow-2xl border border-gray-700">
              <ImageWithFallback
                src="https://i.imgur.com/P7vyY40.png"
                alt="Smart TV Remote"
                className="w-full h-64 lg:h-80 object-cover rounded-lg"
              />

              {/* Floating UI Elements */}
              <div className="absolute top-6 right-6 bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                {t('hero.live')}
              </div>

              <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-lg">
                <div className="text-sm">{t('hero.nowPlaying')}</div>
                <div className="text-xs text-gray-300">{t('hero.premiumSports')}</div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-600/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
