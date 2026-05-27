import { createContext, useState, useContext, ReactNode } from 'react';

export type Language = 'en' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.work': 'Work',
    'nav.blog': 'Blog',
    'nav.about': 'About',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': 'Book Consultation',
    'nav.followUs': 'Follow Us',
    // Services
    'services.seo.title': 'Germany-Focused SEO Services',
    'services.seo.desc': 'We build scalable SEO systems designed for rankings, authority, and long-term revenue growth in the DACH region.',
    'services.ai.title': 'AI Automation Systems',
    'services.ai.desc': 'We engineer intelligent workflows and autonomous agents to scale your operations without scaling your headcount.',
    'services.web.title': 'High-Performance Websites',
    'services.web.desc': 'Conversion-optimized, blazing-fast websites built on modern frameworks that turn visitors into qualified leads.',
    'services.learnMore': 'Learn More',
    // Home Hero
    'hero.tagline': 'Enterprise Digital Infrastructure',
    'hero.headline': 'We Build Systems That Drive Revenue',
    'hero.subheadline': 'Mentor AOD engineers SEO, AI automation, and high-performance websites for German enterprises that demand measurable results.',
    'hero.cta': 'Book Strategy Call',
    'hero.secondary': 'View Our Services',
    // Common
    'common.viewPortfolio': 'View Our Full Portfolio →',
    'common.caseStudies': 'Results & Case Studies',
    'common.provenSystems': 'Proven Systems',
  },
  de: {
    // Navbar
    'nav.home': 'Startseite',
    'nav.services': 'Leistungen',
    'nav.process': 'Prozess',
    'nav.work': 'Referenzen',
    'nav.blog': 'Blog',
    'nav.about': 'Über uns',
    'nav.faq': 'FAQ',
    'nav.contact': 'Kontakt',
    'nav.cta': 'Beratung buchen',
    'nav.followUs': 'Folgen Sie uns',
    // Services
    'services.seo.title': 'SEO-Dienste mit Deutschland-Fokus',
    'services.seo.desc': 'Wir entwickeln skalierbare SEO-Systeme für Rankings, Autorität und langfristiges Umsatzwachstum im DACH-Raum.',
    'services.ai.title': 'KI-Automatisierungssysteme',
    'services.ai.desc': 'Wir entwickeln intelligente Workflows und autonome Agenten, um Ihre Prozesse ohne zusätzliche Personalkosten zu skalieren.',
    'services.web.title': 'Hochleistungswebsites',
    'services.web.desc': 'Konversionsoptimierte, blitzschnelle Websites auf modernen Frameworks, die Besucher in qualifizierte Leads verwandeln.',
    'services.learnMore': 'Mehr erfahren',
    // Home Hero
    'hero.tagline': 'Digitale Unternehmensinfrastruktur',
    'hero.headline': 'Wir bauen Systeme, die Umsatz generieren',
    'hero.subheadline': 'Mentor AOD entwickelt SEO, KI-Automatisierung und Hochleistungswebsites für deutsche Unternehmen, die messbare Ergebnisse fordern.',
    'hero.cta': 'Strategiegespräch buchen',
    'hero.secondary': 'Unsere Leistungen ansehen',
    // Common
    'common.viewPortfolio': 'Vollständiges Portfolio ansehen →',
    'common.caseStudies': 'Ergebnisse & Fallstudien',
    'common.provenSystems': 'Bewährte Systeme',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('mentor-lang') as Language;
    return stored === 'de' ? 'de' : 'en';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('mentor-lang', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
