'use client';

import { useLanguage } from '@/contexts/LanguageContext';

interface ProjectDescriptionProps {
  projectSlug: string;
}

export default function ProjectDescription({ projectSlug }: ProjectDescriptionProps) {
  const { language } = useLanguage();

  const getTitle = () => {
    switch (projectSlug) {
      case 'twin-temples':
        return language === 'en' ? 'About the Project' : 'О проекте';
      default:
        return language === 'en' ? 'About the Project' : 'О проекте';
    }
  };

  const getContent = () => {
    switch (projectSlug) {
      case 'twin-temples':
        if (language === 'en') {
          return (
            <>
              <p>
                This is a level design for an <strong>Action-Adventure</strong> game. It is intended to serve as the final level of the first chapter while incorporating tutorial elements including parkour, environmental interaction, and stealth mechanics.
              </p>
              <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-4 rounded-r-lg my-4">
                <p className="!text-black dark:!text-white font-medium">
                  <strong>Important note:</strong> This level is not yet playable - full climbing mechanics, combat encounters, wall climbing systems and other gameplay features are still in development.
                </p>
              </div>
              <p>
                The demonstration video showcasing the level layout was created using Unreal Engine 5&apos;s specialized editor with virtual camera functionality. It provides a clear view of object placement, scene sequences, and overall narrative logic.
              </p>
            </>
          );
        } else {
          return (
            <>
              <p>
                Это уровень для игры в жанре Action-Adventure. Предполагается, что он станет завершающим для первой главы и при этом содержит некоторые обучающие элементы (паркур, взаимодействие с окружением, стелс).
              </p>
              <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-4 rounded-r-lg my-4">
                <p className="!text-black dark:!text-white font-medium">
                  <strong>Важно отметить:</strong> данный уровень не является играбельным - пока отсутствуют полноценные механики скалолазания, боевых столкновений, лазания по стенам и так далее.
                </p>
              </div>
              <p>
                Видео, демонстрирующее устройство уровня, создано в специальном редакторе UE5 с использованием виртуальной камеры Unreal Engine. Оно наглядно показывает расположение объектов, последовательность сцен и общую логику повествования.
              </p>
            </>
          );
        }
      default:
        return <p>Project description not available.</p>;
    }
  };

  return (
    <div className="frosted-glass p-6 rounded-lg my-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300">
        {getTitle()}
      </h2>
      <div className="text-base leading-relaxed space-y-4">
        {getContent()}
      </div>
    </div>
  );
}