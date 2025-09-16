import React from "react";
import { Button } from "./ui/button";
import { Menu, Tv } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useLanguage } from "./LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

export function Header() {
  const { t } = useLanguage();
  return (
    <header className="bg-black/95 text-white border-b border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-red-600 p-2 rounded-lg">
              <Tv className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl tracking-wide">FORUM IPTV</h1>
              <p className="text-xs text-gray-400">{t('footer.tagline')}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-red-500 transition-colors">{t('nav.home')}</a>
            <a href="#channels" className="text-white hover:text-red-500 transition-colors">{t('nav.channels')}</a>
            <a href="#packages" className="text-white hover:text-red-500 transition-colors">{t('nav.packages')}</a>
            <a href="#sports" className="text-white hover:text-red-500 transition-colors">{t('nav.sports')}</a>
            <a href="#movies" className="text-white hover:text-red-500 transition-colors">{t('nav.movies')}</a>
            <a href="#contact" className="text-white hover:text-red-500 transition-colors">{t('nav.contact')}</a>
          </nav>

          {/* Desktop Actions (language only) */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSelector />
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black text-white border-gray-800">
              <div className="flex flex-col space-y-6 mt-8">
                <a href="#home" className="text-white hover:text-red-500 transition-colors">{t('nav.home')}</a>
                <a href="#channels" className="text-white hover:text-red-500 transition-colors">{t('nav.channels')}</a>
                <a href="#packages" className="text-white hover:text-red-500 transition-colors">{t('nav.packages')}</a>
                <a href="#sports" className="text-white hover:text-red-500 transition-colors">{t('nav.sports')}</a>
                <a href="#movies" className="text-white hover:text-red-500 transition-colors">{t('nav.movies')}</a>
                <a href="#contact" className="text-white hover:text-red-500 transition-colors">{t('nav.contact')}</a>
                <div className="pt-4 border-t border-gray-800">
                  <LanguageSelector />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}