'use client';

import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';
import { useEffect, useState } from 'react';

export default function PicocadContent() {
  const { t, language } = useLanguage();
  
  // Get translations directly to access arrays
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const projectData = translations.projects.picocadCollection.content;
  const modelsData = projectData.models;
  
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
      <div className="my-8">
        <div className="text-center">
          <div className="text-6xl mb-4">🎨</div>
          <h3 className="text-2xl font-bold mb-4" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.galleryTitle')}</h3>
          <div className="text-lg opacity-80 mb-6 max-w-2xl mx-auto">
            {t('projects.picocadCollection.content.galleryDesc')}
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-4" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.projectOverview')}</h2>
        <div className="text-base leading-relaxed">
          {t('projects.picocadCollection.content.projectOverviewText')}
        </div>
      </div>

      <div className="frosted-glass-static rounded-2xl p-4 my-8 transition-all duration-300 hover:shadow-lg border border-green-500/20 hover:border-green-500/40">
        <div className="mb-4">
          <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: isDark ? 'white' : 'black' }}>
            {t('projects.picocadCollection.content.modelsGalleryTitle')}
          </h3>
          <div className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            {t('projects.picocadCollection.content.modelsGalleryDesc')}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
            <Image
              src="/images/picocad/apple_ii.gif"
              alt="Apple II Computer Model"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
              unoptimized
            />
            <div className="p-3">
              <h4 className="font-semibold text-sm text-white">{modelsData.appleII.title}</h4>
              <p className="text-xs text-gray-300">{modelsData.appleII.desc}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
            <Image
              src="/images/picocad/atari.gif"
              alt="Atari Console Model"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
              unoptimized
            />
            <div className="p-3">
              <h4 className="font-semibold text-sm text-white">{modelsData.atari.title}</h4>
              <p className="text-xs text-gray-300">{modelsData.atari.desc}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
            <Image
              src="/images/picocad/brick_game_9999_in_1.gif"
              alt="Brick Game 9999 in 1"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
              unoptimized
            />
            <div className="p-3">
              <h4 className="font-semibold text-sm text-white">{modelsData.brickGame.title}</h4>
              <p className="text-xs text-gray-300">{modelsData.brickGame.desc}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
            <Image
              src="/images/picocad/hrushevka.gif"
              alt="Hrushchyovka Building"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
              unoptimized
            />
            <div className="p-3">
              <h4 className="font-semibold text-sm text-white">{modelsData.hrushevka.title}</h4>
              <p className="text-xs text-gray-300">{modelsData.hrushevka.desc}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
            <Image
              src="/images/picocad/laser_tower.gif"
              alt="Laser Tower Defense"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
              unoptimized
            />
            <div className="p-3">
              <h4 className="font-semibold text-sm text-white">{modelsData.laserTower.title}</h4>
              <p className="text-xs text-gray-300">{modelsData.laserTower.desc}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
            <Image
              src="/images/picocad/playdate.gif"
              alt="Playdate Console"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
              unoptimized
            />
            <div className="p-3">
              <h4 className="font-semibold text-sm text-white">{modelsData.playdate.title}</h4>
              <p className="text-xs text-gray-300">{modelsData.playdate.desc}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
            <Image
              src="/images/picocad/ricky_the_dog.gif"
              alt="Ricky the Dog Character"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
              unoptimized
            />
            <div className="p-3">
              <h4 className="font-semibold text-sm text-white">{modelsData.ricky.title}</h4>
              <p className="text-xs text-gray-300">{modelsData.ricky.desc}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 transition-all duration-300 hover:shadow-lg hover:scale-105">
          <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.characterModelingTitle')}</h4>
          <ul className="space-y-2 text-sm">
            {projectData.characterModelingItems.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 transition-all duration-300 hover:shadow-lg hover:scale-105">
          <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.environmentArtTitle')}</h4>
          <ul className="space-y-2 text-sm">
            {projectData.environmentArtItems.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 transition-all duration-300 hover:shadow-lg hover:scale-105">
          <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.technicalSkillsTitle')}</h4>
          <ul className="space-y-2 text-sm">
            {projectData.technicalSkillsItems.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="frosted-glass p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.creativeProcessTitle')}</h4>
        <div className="text-sm leading-relaxed">
          {t('projects.picocadCollection.content.creativeProcessText')}
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-6" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.toolsTechniquesTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.primaryToolsTitle')}</h4>
            <ul className="space-y-2 text-sm">
              {projectData.primaryToolsItems.map((item: string, index: number) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.specializationsTitle')}</h4>
            <ul className="space-y-2 text-sm">
              {projectData.specializationsItems.map((item: string, index: number) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-6" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.learningDevelopmentTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.skillsDevelopedTitle')}</h4>
            <ul className="space-y-3 text-sm">
              {projectData.skillsDevelopedItems.map((item: string, index: number) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3" style={{ color: isDark ? 'white' : 'black' }}>{t('projects.picocadCollection.content.futureGoalsTitle')}</h4>
            <ul className="space-y-3 text-sm">
              {projectData.futureGoalsItems.map((item: string, index: number) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-sm leading-relaxed" style={{ color: isDark ? 'white' : 'black' }} dangerouslySetInnerHTML={{ __html: t('projects.picocadCollection.content.conclusionText') }} />
        </div>
      </div>
    </>
  );
}