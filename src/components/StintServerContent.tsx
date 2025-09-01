import enTranslations from '@/locales/en.json';
import ruTranslations from '@/locales/ru.json';

interface StintServerContentProps {
  language?: 'en' | 'ru';
}

export default function StintServerContent({ language = 'en' }: StintServerContentProps) {
  const translations = language === 'ru' ? ruTranslations : enTranslations;
  const content = translations.projects.stint.content;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-4 !text-foreground">{content.projectOverview}</h2>
        <div className="text-base leading-relaxed !text-foreground">
          {content.projectOverviewText}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
          <h4 className="font-semibold text-lg mb-3 text-blue-700 dark:text-blue-300">{content.levelDesignTitle}</h4>
          <ul className="space-y-2 text-sm !text-foreground">
            {content.levelDesignItems.map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
          <h4 className="font-semibold text-lg mb-3 text-green-700 dark:text-green-300">{content.technicalTitle}</h4>
          <ul className="space-y-2 text-sm !text-foreground">
            {content.technicalItems.map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
        
        <div className="frosted-glass rounded-lg p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
          <h4 className="font-semibold text-lg mb-3 text-purple-700 dark:text-purple-300">{content.toolsTitle}</h4>
          <ul className="space-y-2 text-sm !text-foreground">
            {content.toolsItems.map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg my-8">
        <div className="text-base leading-relaxed !text-foreground" dangerouslySetInnerHTML={{ __html: content.finalText }} />
      </div>

      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-6 !text-foreground">{content.projectImpactTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-green-600 dark:text-green-400">{content.professionalMilestonesTitle}</h4>
            <ul className="space-y-2 text-sm !text-foreground">
              {content.professionalMilestonesItems.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 text-blue-600 dark:text-blue-400">{content.careerFoundationTitle}</h4>
            <ul className="space-y-2 text-sm !text-foreground">
              {content.careerFoundationItems.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-6 !text-foreground">{content.technologiesTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-blue-600 dark:text-blue-400">{content.coreToolsTitle}</h4>
            <ul className="space-y-2 text-sm !text-foreground">
              {content.coreToolsItems.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 text-green-600 dark:text-green-400">{content.workflowProcessTitle}</h4>
            <ul className="space-y-2 text-sm !text-foreground">
              {content.workflowProcessItems.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="frosted-glass p-6 rounded-lg my-8">
        <h2 className="text-2xl font-bold mb-6 !text-foreground">{content.careerDevelopmentTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">{content.skillsEstablishedTitle}</h4>
            <ul className="space-y-3 text-sm !text-foreground">
              {content.skillsEstablishedItems.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-3 text-orange-600 dark:text-orange-400">{content.professionalGrowthTitle}</h4>
            <ul className="space-y-3 text-sm !text-foreground">
              {content.professionalGrowthItems.map((item, index) => (
                <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-sm leading-relaxed !text-foreground" dangerouslySetInnerHTML={{ __html: content.conclusionText }} />
        </div>
      </div>
    </div>
  );
}