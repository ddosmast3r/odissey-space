'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useLanguageToggle } from '@/hooks/useLanguageToggle';

export default function LanguageToggleButton() {
  const { language } = useLanguage();
  const toggleLanguage = useLanguageToggle();

  return (
    <button
      onClick={toggleLanguage}
      className="w-7 h-6 sm:w-10 sm:h-7 rounded border border-green-400/60 bg-green-400/10 hover:bg-green-400/20 text-green-400 font-medium transition-all duration-200 text-[10px] sm:text-xs flex items-center justify-center"
      title="Switch language"
    >
      {language.toUpperCase()}
    </button>
  );
}