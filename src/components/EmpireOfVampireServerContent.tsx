import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';

interface EmpireOfVampireServerContentProps {
  language?: 'en' | 'ru';
}

export default function EmpireOfVampireServerContent({ language = 'en' }: EmpireOfVampireServerContentProps) {
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const content = translations.projects.empire.content;

  return (
    <div>
      <div className="my-8">
        <div className="relative aspect-video rounded-lg overflow-hidden bg-black border border-green-400/50">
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

      <div className="frosted-glass p-6 rounded-lg  my-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300">{content.projectOverview}</h2>
        <div className="text-base leading-relaxed">
          {content.projectOverviewText}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 ">
          <h4 className="font-semibold text-lg mb-3 text-purple-700 dark:text-purple-300">{content.questSystemTitle}</h4>
          <ul className="space-y-2 text-sm">
            {content.questSystemItems.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 ">
          <h4 className="font-semibold text-lg mb-3 text-red-700 dark:text-red-300">{content.gameContentTitle}</h4>
          <ul className="space-y-2 text-sm">
            {content.gameContentItems.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 ">
          <h4 className="font-semibold text-lg mb-3 text-blue-700 dark:text-blue-300">{content.dataPipelineTitle}</h4>
          <ul className="space-y-2 text-sm">
            {content.dataPipelineItems.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="frosted-glass p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg  my-8">
        <h4 className="font-semibold text-lg mb-3 text-amber-700 dark:text-amber-300">{content.technicalFocusTitle}</h4>
        <div className="text-sm leading-relaxed">
          {content.technicalFocusText}
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg  my-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300">{content.technologiesTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-blue-600 dark:text-blue-400">{content.developmentStackTitle}</h4>
            <ul className="space-y-2 text-sm">
              <li><strong>Game Engine:</strong> Unity 2022.3 LTS</li>
              <li><strong>Data Formats:</strong> JSON, CSV, Google Sheets integration</li>
              <li><strong>Version Control:</strong> Git</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 text-green-600 dark:text-green-400">{content.integrationTestingTitle}</h4>
            <ul className="space-y-2 text-sm">
              {content.integrationTestingItems.map((item: string, index: number) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg  my-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-700 dark:text-gray-300">{content.impactLearningTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">{content.technicalGrowthTitle}</h4>
            <ul className="space-y-3 text-sm">
              {content.technicalGrowthItems.map((item: string, index: number) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 text-orange-600 dark:text-orange-400">{content.operationalExcellenceTitle}</h4>
            <ul className="space-y-3 text-sm">
              {content.operationalExcellenceItems.map((item: string, index: number) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {content.finalText.split('**').map((part: string, index: number) => 
              index % 2 === 1 ? <strong key={index}>{part}</strong> : part
            )}
          </div>
        </div>
      </div>
    </div>
  );
}