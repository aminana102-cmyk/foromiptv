import { useEffect } from 'react';
import { useLanguage } from './LanguageContext';

export function SEOHead() {
  const { language } = useLanguage();

  useEffect(() => {
    // Update document language
    document.documentElement.lang = language;

    // Update meta tags based on language
    const seoData = {
      fr: {
        title: 'Forum IPTV - Service IPTV Premium | 15 000+ Chaînes en Streaming',
        description: 'Forum IPTV offre un service IPTV premium avec plus de 15 000 chaînes, films et sports en qualité 4K. Streaming fiable 24h/7, compatible tous appareils. Essai gratuit 30 jours.',
        keywords: 'Forum IPTV, IPTV premium, streaming TV, chaînes françaises, sport en direct, films streaming, télévision numérique, abonnement IPTV, qualité 4K, streaming mondial'
      },
      en: {
        title: 'Forum IPTV - Premium IPTV Service | 15,000+ Streaming Channels',
        description: 'Forum IPTV provides premium IPTV service with 15,000+ channels, movies and sports in 4K quality. Reliable 24/7 streaming, all devices compatible. 30-day free trial.',
        keywords: 'Forum IPTV, premium IPTV, TV streaming, live channels, sports streaming, movie streaming, digital television, IPTV subscription, 4K quality, global streaming'
      }
    };

    const currentSEO = seoData[language];

    // Update title
    document.title = currentSEO.title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic SEO meta tags
    updateMetaTag('description', currentSEO.description);
    updateMetaTag('keywords', currentSEO.keywords);
    updateMetaTag('author', 'Forum IPTV');
    const isHomepage = window.location.pathname === '/';
    updateMetaTag('robots', isHomepage ? 'index, follow' : 'noindex, nofollow');
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0');

    // Open Graph meta tags
    updateMetaTag('og:title', currentSEO.title, true);
    updateMetaTag('og:description', currentSEO.description, true);
    updateMetaTag('og:type', 'website', true);
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    updateMetaTag('og:url', canonicalUrl, true);
    updateMetaTag('og:site_name', 'Forum IPTV', true);
    updateMetaTag('og:locale', language === 'fr' ? 'fr_FR' : 'en_US', true);

    // Twitter Card meta tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', currentSEO.title);
    updateMetaTag('twitter:description', currentSEO.description);

    // Additional SEO meta tags
    updateMetaTag('theme-color', '#dc2626'); // Red color matching the brand
    updateMetaTag('msapplication-TileColor', '#dc2626');

    // Structured data for Forum IPTV
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Forum IPTV",
      "description": currentSEO.description,
      "url": window.location.origin,
      "logo": `${window.location.origin}/logo.png`,
      "sameAs": [
        "https://twitter.com/forumiptv",
        "https://facebook.com/forumiptv",
        "https://instagram.com/forumiptv"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+212768768714",
        "contactType": "customer service",
        "availableLanguage": ["French", "English"]
      },
      "offers": {
        "@type": "Offer",
        "name": "IPTV Premium Subscription",
        "description": "Premium IPTV streaming service",
        "price": "9.99",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    };

    // Update or create structured data script
    let structuredDataScript = document.querySelector('#structured-data') as HTMLScriptElement | null;
    if (!structuredDataScript) {
      const newScript = document.createElement('script');
      newScript.id = 'structured-data';
      newScript.type = 'application/ld+json';
      document.head.appendChild(newScript);
      structuredDataScript = newScript;
    }
    structuredDataScript.textContent = JSON.stringify(structuredData);

    // Add canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Add alternate language links
    let alternateFr = document.querySelector('link[hreflang="fr"]');
    if (!alternateFr) {
      alternateFr = document.createElement('link');
      alternateFr.setAttribute('rel', 'alternate');
      alternateFr.setAttribute('hreflang', 'fr');
      document.head.appendChild(alternateFr);
    }
    alternateFr.setAttribute('href', `${canonicalUrl}?lang=fr`);

    let alternateEn = document.querySelector('link[hreflang="en"]');
    if (!alternateEn) {
      alternateEn = document.createElement('link');
      alternateEn.setAttribute('rel', 'alternate');
      alternateEn.setAttribute('hreflang', 'en');
      document.head.appendChild(alternateEn);
    }
    alternateEn.setAttribute('href', `${canonicalUrl}?lang=en`);

  }, [language]);

  return null;
}
