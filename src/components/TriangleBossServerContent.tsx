import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';
import { useEffect, useState } from 'react';

interface TriangleBossServerContentProps {
  language?: 'en' | 'ru';
}

export default function TriangleBossServerContent({ language = 'en' }: TriangleBossServerContentProps) {
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const content = translations.projects.triangleBoss.content;
  
  const [isDark, setIsDark] = useState(false);
  
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    
    checkTheme();
    
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div className="frosted-glass-static rounded-2xl p-4 my-8 border border-green-500/20">
        <div className="mb-4">
          <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: isDark ? 'white' : 'black' }}>
            {content.levelDesignConcept}
          </h3>
          <div className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            {content.conceptDesc}
          </div>
        </div>

        <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg">
          <img
            src="/images/boss-triangle/Level Design Maket.png"
            alt="Triangle Boss - Level Design"
            className="w-full h-auto object-contain"
          />
        </div>

        <div className="mt-4 text-center">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {content.conceptCaption}
          </div>
        </div>
      </div>

      <div className="mb-6 p-4 bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 border-l-4 border-yellow-500 rounded-lg shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">🚧</div>
          <div>
            <h4 className="font-semibold mb-1" style={{ color: isDark ? 'white' : 'black' }}>
              {content.workInProgress}
            </h4>
            <div className="text-sm" style={{ color: isDark ? 'white' : 'black' }}>
              {content.wipText}
            </div>
          </div>
        </div>
      </div>

      <div className="my-8">
        <div className="text-center">
          <div className="text-6xl mb-4">🔺</div>
          <h3 className="text-2xl font-bold mb-4" style={{ color: isDark ? 'white' : 'black' }}>{content.bossDesignTitle}</h3>
          <div className="text-lg opacity-80 mb-6 max-w-2xl mx-auto">
            {content.bossDesignDesc}
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-4" style={{ color: isDark ? 'white' : 'black' }}>{content.projectOverview}</h2>
        <div className="text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: content.projectOverviewText }} />
      </div>
    </div>
  );
}