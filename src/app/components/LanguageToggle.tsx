import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="fixed top-8 ltr:right-8 rtl:left-8 z-50 flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 hover:border-amber-600/50 transition-all duration-300 group"
      aria-label="Toggle Language"
    >
      <Globe className="w-4 h-4 group-hover:text-amber-600 transition-colors" />
      <span className="text-sm tracking-wider group-hover:text-amber-600 transition-colors">
        {language === 'en' ? 'AR' : 'EN'}
      </span>
    </button>
  );
}
