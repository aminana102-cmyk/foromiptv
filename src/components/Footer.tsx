import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import {
  Tv,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Send
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { navigate } from "./Router";

export function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { name: t('nav.channels'), href: "#channels" },
    { name: t('nav.packages'), href: "#packages" },
    { name: t('nav.sports'), href: "#sports" },
    { name: t('nav.movies'), href: "#movies" }
  ];

  const supportLinks = [
    { name: t('footer.termsService'), href: "/terms" },
    { name: t('footer.refundPolicy'), href: "/refund" }
  ];

  const channelCategories = [
    { name: t('footer.liveSports'), href: "#sports" },
    { name: t('footer.premiumMovies'), href: "#movies" },
    { name: t('footer.internationalTv'), href: "#channels" },
    { name: t('footer.kidsFamily'), href: "#channels" }
  ];

  const handleLinkClick = (href: string) => {
    if (href.startsWith('/')) {
      navigate(href);
    }
  };
  return (
    <footer id="contact" className="bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-red-600 p-2 rounded-lg">
                <Tv className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl tracking-wide">FORUM IPTV</h3>
                <p className="text-xs text-gray-400">{t('footer.tagline')}</p>
              </div>
            </div>

            <p className="text-gray-400 mb-6 leading-relaxed">{t('footer.description')}</p>

            {/* Newsletter Signup */}
            <div className="space-y-4">
              <h4 className="text-lg">{t('footer.newsletter')}</h4>
              <div className="flex space-x-2">
                <Input
                  placeholder={t('footer.emailPlaceholder')}
                  className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                />
                <Button className="bg-red-600 hover:bg-red-700">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500">{t('footer.newsletterDesc')}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-6">{t('footer.quickLinks')}</h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-gray-400 hover:text-red-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg mb-6">{t('footer.support')}</h4>
            <div className="space-y-3">
              {supportLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith('/')) {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }
                  }}
                  className="block text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg mb-6">{t('footer.categories')}</h4>
            <div className="space-y-3">
              {channelCategories.map((category, index) => (
                <a
                  key={index}
                  href={category.href}
                  className="block text-gray-400 hover:text-red-500 transition-colors"
                >
                  {category.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-8" />

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="flex items-center space-x-3">
            <div className="bg-red-600/20 p-3 rounded-lg">
              <Mail className="h-5 w-5 text-red-500" />
            </div>
            <div>
              <h5 className="text-white">{t('footer.emailSupport')}</h5>
              <p className="text-gray-400">rami.bvb11@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-red-600/20 p-3 rounded-lg">
              <Phone className="h-5 w-5 text-red-500" />
            </div>
            <div>
              <h5 className="text-white">{t('footer.helpline')}</h5>
              <p className="text-gray-400">+212 768768714</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-red-600/20 p-3 rounded-lg">
              <MapPin className="h-5 w-5 text-red-500" />
            </div>
            <div>
              <h5 className="text-white">{t('footer.globalService')}</h5>
              <p className="text-gray-400">{t('footer.worldwide')}</p>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm">
            {t('footer.copyright')} |
            <button
              onClick={() => handleLinkClick('/privacy')}
              className="hover:text-red-500 transition-colors mx-1"
            >
              {t('nav.privacy')}
            </button> |
            <button
              onClick={() => handleLinkClick('/terms')}
              className="hover:text-red-500 transition-colors mx-1"
            >
              {t('nav.terms')}
            </button> |
            <button
              onClick={() => handleLinkClick('/refund')}
              className="hover:text-red-500 transition-colors mx-1"
            >
              {t('footer.refundPolicy')}
            </button>
          </div>

          {/* Social Links */}
          <div className="flex space-x-4">
            <a href="" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-red-600 p-2 rounded-lg transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
