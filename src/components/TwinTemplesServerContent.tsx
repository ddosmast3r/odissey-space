import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';
import { useEffect, useState } from 'react';

interface TwinTemplesServerContentProps {
  language?: 'en' | 'ru';
}

export default function TwinTemplesServerContent({ language = 'en' }: TwinTemplesServerContentProps) {
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const content = translations.projects.twinTemples.content;
  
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
      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-4 !text-foreground">{content.aboutProject}</h2>
        <div className="text-base leading-relaxed space-y-4 !text-foreground">
          <div>
            {content.aboutText1}
          </div>
        </div>
        
        <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-4 rounded-r-lg my-4">
          <div className="font-medium" style={{ color: isDark ? 'white' : 'black' }}>
            <strong>{content.importantNote}</strong> {content.noteText}
          </div>
        </div>
        
        <div className="text-base leading-relaxed space-y-4 !text-foreground">
          <div>
            {content.aboutText2}
          </div>
        </div>
      </div>

    </div>
  );
}