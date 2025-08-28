import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';

interface TwinTemplesServerContentProps {
  language?: 'en' | 'ru';
}

export default function TwinTemplesServerContent({ language = 'en' }: TwinTemplesServerContentProps) {
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const content = translations.projects.twinTemples.content;

  return (
    <div>
      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300">{content.aboutProject}</h2>
        <div className="text-base leading-relaxed space-y-4">
          <div>
            {content.aboutText1}
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-4 rounded-r-lg my-4">
            <div className="text-amber-800 dark:text-amber-200">
              <strong>{content.importantNote}</strong> {content.noteText}
            </div>
          </div>
          <div>
            {content.aboutText2}
          </div>
        </div>
      </div>

    </div>
  );
}