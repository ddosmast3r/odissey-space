'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import ImageGallery from '@/components/ImageGallery';
import { useEffect, useState } from 'react';

export default function RocketContent() {
  const { t } = useLanguage();
  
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
    <>
      <div className="frosted-glass my-12 p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border-2 border-blue-200/40 dark:border-blue-700/40 transition-all duration-300 hover:shadow-lg hover:scale-105">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🚀</div>
          <h3 className="text-2xl font-bold mb-4" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.galleryTitle')}</h3>
          <div className="text-lg opacity-80 mb-6 max-w-2xl mx-auto">
            {t('projects.rocket.content.galleryDescription')}
          </div>
        </div>
        
        <ImageGallery 
          images={[
            {
              src: "/images/rocket/optimized/Screenshot_1-optimized.webp",
              alt: "Rocket - Screenshot 1", 
              caption: "Game interface and main menu"
            },
            {
              src: "/images/rocket/optimized/Screenshot_2-optimized.webp",
              alt: "Rocket - Screenshot 2",
              caption: "Gameplay mechanics and rocket control"
            },
            {
              src: "/images/rocket/optimized/Screenshot_3-optimized.webp",
              alt: "Rocket - Screenshot 3",
              caption: "Space environment and visual design"
            },
            {
              src: "/images/rocket/optimized/Screenshot_4-optimized.webp",
              alt: "Rocket - Screenshot 4",
              caption: "Level progression and obstacles"
            },
            {
              src: "/images/rocket/optimized/Screenshot_5-optimized.webp",
              alt: "Rocket - Screenshot 5",
              caption: "Advanced gameplay features"
            },
            {
              src: "/images/rocket/optimized/Screenshot_6-optimized.webp",
              alt: "Rocket - Screenshot 6",
              caption: "Game completion and achievements"
            }
          ]}
        />
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-6" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.projectDescription')}</h2>
        <div className="text-base leading-relaxed mb-6">
          {t('projects.rocket.content.projectText')}
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-6" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.gameFeatures')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="text-2xl">🎮</div>
              <div>
                <h4 className="font-semibold mb-2" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.feature1Title')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects.rocket.content.feature1Description')}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="text-2xl">🚀</div>
              <div>
                <h4 className="font-semibold mb-2" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.feature2Title')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects.rocket.content.feature2Description')}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="text-2xl">🪨</div>
              <div>
                <h4 className="font-semibold mb-2" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.feature3Title')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects.rocket.content.feature3Description')}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="text-2xl">⭐</div>
              <div>
                <h4 className="font-semibold mb-2" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.feature4Title')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects.rocket.content.feature4Description')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-4" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.rocket.content.goalTitle')}</h2>
        <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
          <div className="text-4xl mb-4">🎯</div>
          <div className="text-lg font-medium" style={{ color: isDark ? 'white' : 'black' }}>
            {t('projects.rocket.content.goalDescription')}
          </div>
        </div>
      </div>

      <div className="flex justify-center my-8">
        <a 
          href="https://github.com/ddosmast3r/gdp" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium text-lg shadow-lg hover:shadow-xl hover:scale-105 flex items-center space-x-3"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          <span>{t('projects.rocket.content.downloadButton')}</span>
        </a>
      </div>
    </>
  );
}