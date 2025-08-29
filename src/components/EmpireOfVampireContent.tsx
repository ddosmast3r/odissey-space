'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';

export default function EmpireOfVampireContent() {
  const { t, language } = useLanguage();
  
  const getLocalizedArray = (key: string): string[] => {
    const translations = language === 'ru' ? ruTranslations : enTranslations;
    const keys = key.split('.');
    let result: unknown = translations;
    
    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k as keyof typeof result];
      } else {
        return [];
      }
    }
    
    return Array.isArray(result) ? result : [];
  };

  return (
    <div>
      <div className="my-8">
        <div className="relative aspect-video rounded-lg overflow-hidden bg-black border border-green-400/50 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-green-500">
          <iframe
            src="https://www.youtube.com/embed/FjIer6rvtGE"
            title="Empire of Vampire - Official Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
        <div className="text-center text-sm opacity-70 mt-3">
          Official gameplay trailer showcasing vampire strategy mechanics
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
        <a 
          href="https://play.google.com/store/apps/details?id=com.vameon.android&hl=en" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-center text-sm"
        >
          🤖 Google Play
        </a>
        <a 
          href="https://apps.apple.com/ru/app/dempire-of-vampire/id6478310626?l=en-GB" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-center text-sm"
        >
          📱 App Store
        </a>
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300">{t('projects.empire.content.projectOverview')}</h2>
        <div className="text-base leading-relaxed">
          {t('projects.empire.content.projectOverviewText')}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 transition-all duration-300 hover:shadow-lg hover:scale-105">
          <h4 className="font-semibold text-lg mb-3 text-purple-700 dark:text-purple-300">{t('projects.empire.content.questSystemTitle')}</h4>
          <ul className="space-y-2 text-sm">
            {getLocalizedArray('projects.empire.content.questSystemItems').map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 transition-all duration-300 hover:shadow-lg hover:scale-105">
          <h4 className="font-semibold text-lg mb-3 text-red-700 dark:text-red-300">{t('projects.empire.content.gameContentTitle')}</h4>
          <ul className="space-y-2 text-sm">
            {getLocalizedArray('projects.empire.content.gameContentItems').map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 transition-all duration-300 hover:shadow-lg hover:scale-105">
          <h4 className="font-semibold text-lg mb-3 text-blue-700 dark:text-blue-300">{t('projects.empire.content.dataPipelineTitle')}</h4>
          <ul className="space-y-2 text-sm">
            {getLocalizedArray('projects.empire.content.dataPipelineItems').map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="frosted-glass p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h4 className="font-semibold text-lg mb-3 text-amber-700 dark:text-amber-300">{t('projects.empire.content.technicalFocusTitle')}</h4>
        <div className="text-sm leading-relaxed">
          {t('projects.empire.content.technicalFocusText')}
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300">{t('projects.empire.content.technologiesTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-blue-600 dark:text-blue-400">{t('projects.empire.content.developmentStackTitle')}</h4>
            <ul className="space-y-2 text-sm">
              <li><strong>Game Engine:</strong> Unity 2022.3 LTS</li>
              <li><strong>Data Formats:</strong> JSON, CSV, Google Sheets integration</li>
              <li><strong>Version Control:</strong> Git with configuration management workflows</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 text-green-600 dark:text-green-400">{t('projects.empire.content.integrationTestingTitle')}</h4>
            <ul className="space-y-2 text-sm">
              <li><strong>Backend Integration:</strong> RESTful APIs and real-time data synchronization</li>
              <li><strong>Testing Tools:</strong> Custom Unity editor tools for configuration validation</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 my-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300">{t('projects.empire.content.impactLearningTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">{t('projects.empire.content.technicalGrowthTitle')}</h4>
            <ul className="space-y-3 text-sm">
              <li><strong>Backend Integration:</strong> Deep understanding of client-server architecture</li>
              <li><strong>Data Management:</strong> Efficient workflows for large-scale configuration management</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 text-orange-600 dark:text-orange-400">{t('projects.empire.content.operationalExcellenceTitle')}</h4>
            <ul className="space-y-3 text-sm">
              <li><strong>Unity Optimization:</strong> Performance considerations for mobile platforms</li>
              <li><strong>Live Service Operations:</strong> Real-time content updates and configuration management</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {t('projects.empire.content.finalText').split('**').map((part, index) => 
              index % 2 === 1 ? <strong key={index}>{part}</strong> : part
            )}
          </div>
        </div>
      </div>
    </div>
  );
}