import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';

interface SherlockServerContentProps {
  language?: 'en' | 'ru';
}

export default function SherlockServerContent({ language = 'en' }: SherlockServerContentProps) {
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const content = translations.projects.sherlock.content;

  return (
    <div>
      <div className="my-8">
        <div className="relative aspect-video rounded-lg overflow-hidden bg-black border border-green-400/50">
          <iframe
            src="https://www.youtube.com/embed/gRerF8lGCFU"
            title="Sherlock: Hidden Match-3 Cases - Official Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
        <div className="text-center text-sm opacity-70 mt-3">
          Official gameplay trailer showcasing the dual gameplay modes I designed
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
        <a 
          href="https://www.g5.com/ru/games/sherlock-hidden-match-3-cases" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-center text-sm"
        >
          🌐 Official Page
        </a>
        <a 
          href="https://apps.apple.com/us/app/sherlock-hidden-object-match-3/id1489732936" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-center text-sm"
        >
          📱 App Store
        </a>
        <a 
          href="https://play.google.com/store/apps/details?id=com.g5e.sherlock.android&hl=en&pli=1" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-center text-sm"
        >
          🤖 Google Play
        </a>
        <a 
          href="https://apps.microsoft.com/detail/9p9z085xw4gf?hl=en-US&gl=US" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium text-center text-sm"
        >
          🪟 Microsoft Store
        </a>
      </div>

      <div className="frosted-glass p-6 rounded-lg  my-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300">{content.projectOverview}</h2>
        <div className="text-base leading-relaxed">
          {content.projectOverviewText}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 ">
          <h4 className="font-semibold text-lg mb-3 text-blue-700 dark:text-blue-300">{content.match3Title}</h4>
          <ul className="space-y-2 text-sm">
            {content.match3Items.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 ">
          <h4 className="font-semibold text-lg mb-3 text-green-700 dark:text-green-300">{content.hiddenObjectTitle}</h4>
          <ul className="space-y-2 text-sm">
            {content.hiddenObjectItems.map((item: string, index: number) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 ">
          <h4 className="font-semibold text-lg mb-3 text-purple-700 dark:text-purple-300">{content.technicalTitle}</h4>
          <ul className="space-y-2 text-sm">
            {content.technicalItems.map((item: string, index: number) => (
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
  );
}