import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';

interface TriangleBossServerContentProps {
  language?: 'en' | 'ru';
}

export default function TriangleBossServerContent({ language = 'en' }: TriangleBossServerContentProps) {
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const content = translations.projects.triangleBoss.content;

  return (
    <div>
      <div className="mb-6 p-4 bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 border-l-4 border-yellow-500 rounded-lg shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">🚧</div>
          <div>
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">
              {content.workInProgress}
            </h4>
            <div className="text-sm text-yellow-700 dark:text-yellow-300">
              {content.wipText}
            </div>
          </div>
        </div>
      </div>

      <div className="my-8">
        <div className="text-center">
          <div className="text-6xl mb-4">🔺</div>
          <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300">{content.bossDesignTitle}</h3>
          <div className="text-lg opacity-80 mb-6 max-w-2xl mx-auto">
            {content.bossDesignDesc}
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300">{content.projectOverview}</h2>
        <div className="text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: content.projectOverviewText }} />
      </div>
    </div>
  );
}