'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Project } from '@/lib/projects';
import ProjectCard from './ProjectCard';
import ImageGallery from './ImageGallery';
import { useState, useEffect } from 'react';

interface PersonalProjectsPageProps {
  projects: Project[];
}

export default function PersonalProjectsPageNew({ projects }: PersonalProjectsPageProps) {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<string>('all');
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

  // Filter projects by categories
  const levelProjects = projects.filter(p => 
    p.slug === 'twin-temples'
  );
  
  const gameProjects = projects.filter(p => 
    ['rocket', 'isometric'].includes(p.slug)
  );
  
  const modelProjects = projects.filter(p => 
    p.slug === '3d-models'
  );

  // Level gallery images organized by projects
  const levelGalleryData = {
    'twin-temples': {
      name: 'Twin Temples',
      images: [
        {
          src: "/images/twin-temples/Screenshot_1.png",
          alt: "Twin Temples - Main View",
          caption: "Twin Temples - Main view with connecting bridges"
        },
        {
          src: "/images/twin-temples/Screenshot_2.png", 
          alt: "Twin Temples - Combat Area",
          caption: "Twin Temples - Strategic combat positioning area"
        },
        {
          src: "/images/twin-temples/Screenshot_3.png",
          alt: "Twin Temples - Vertical Exploration",
          caption: "Twin Temples - Vertical exploration paths"
        },
        {
          src: "/images/twin-temples/Screenshot_4.png",
          alt: "Twin Temples - Temple Interior",
          caption: "Twin Temples - Interior view"
        },
        {
          src: "/images/twin-temples/Screenshot_5.png",
          alt: "Twin Temples - Overview",
          caption: "Twin Temples - Complete level overview"
        }
      ]
    },
    'stint': {
      name: 'Stint Levels',
      images: [
        {
          src: "/images/stint/optimized/Bunker (Stint)-resized.webp",
          alt: "Stint - Bunker Level",
          caption: "Bunker level design for Stint project"
        },
        {
          src: "/images/stint/optimized/Castle (Stint)-resized.webp",
          alt: "Stint - Castle Level",
          caption: "Castle level design for Stint project"
        },
        {
          src: "/images/stint/optimized/Mixed (Stint)-resized.webp",
          alt: "Stint - Mixed Environment",
          caption: "Mixed environment level for Stint project"
        },
        {
          src: "/images/stint/optimized/Mixed 2 (Stint)-resized.webp",
          alt: "Stint - Mixed Environment 2",
          caption: "Alternative mixed environment design"
        },
        {
          src: "/images/stint/optimized/Future10-resized.webp",
          alt: "Stint - Future Level 10",
          caption: "Future-themed level design"
        },
        {
          src: "/images/stint/optimized/Future_001-resized.webp",
          alt: "Stint - Future Level 1",
          caption: "Future level progression area 1"
        },
        {
          src: "/images/stint/optimized/Future_002-resized.webp",
          alt: "Stint - Future Level 2",
          caption: "Future level progression area 2"
        },
        {
          src: "/images/stint/optimized/Future_003-resized.webp",
          alt: "Stint - Future Level 3",
          caption: "Future level progression area 3"
        },
        {
          src: "/images/stint/optimized/Future_004-resized.webp",
          alt: "Stint - Future Level 4",
          caption: "Future level progression area 4"
        },
        {
          src: "/images/stint/optimized/Future_006-resized.webp",
          alt: "Stint - Future Level 6",
          caption: "Future level progression area 6"
        },
        {
          src: "/images/stint/optimized/Future_007-resized.webp",
          alt: "Stint - Future Level 7",
          caption: "Future level progression area 7"
        },
        {
          src: "/images/stint/optimized/Future_008-resized.webp",
          alt: "Stint - Future Level 8",
          caption: "Future level progression area 8"
        },
        {
          src: "/images/stint/optimized/Future_009-resized.webp",
          alt: "Stint - Future Level 9",
          caption: "Future level progression area 9"
        }
      ]
    },
    'rocket': {
      name: 'Rocket',
      images: [
        {
          src: "/images/rocket/optimized/Screenshot_1-optimized.webp",
          alt: "Rocket - Screenshot 1",
          caption: "Rocket game interface and main menu"
        },
        {
          src: "/images/rocket/optimized/Screenshot_2-optimized.webp",
          alt: "Rocket - Screenshot 2", 
          caption: "Rocket gameplay mechanics and controls"
        },
        {
          src: "/images/rocket/optimized/Screenshot_3-optimized.webp",
          alt: "Rocket - Screenshot 3",
          caption: "Rocket space environment and visuals"
        },
        {
          src: "/images/rocket/optimized/Screenshot_4-optimized.webp",
          alt: "Rocket - Screenshot 4",
          caption: "Rocket level progression and challenges"
        },
        {
          src: "/images/rocket/optimized/Screenshot_5-optimized.webp",
          alt: "Rocket - Screenshot 5",
          caption: "Rocket advanced gameplay features"
        },
        {
          src: "/images/rocket/optimized/Screenshot_6-optimized.webp",
          alt: "Rocket - Screenshot 6",
          caption: "Rocket game completion and achievements"
        }
      ]
    },
    'other-works': {
      name: 'Other Works',
      images: [
        {
          src: "/images/other/CityQuest.png",
          alt: "CityQuest Level Design",
          caption: "CityQuest - Urban exploration and quest design"
        },
        {
          src: "/images/other/Isometric Island.png",
          alt: "Isometric Island Design",
          caption: "Isometric Island - Top-down perspective level layout"
        },
        {
          src: "/images/other/ZeroLevel.png",
          alt: "ZeroLevel Concept",
          caption: "ZeroLevel - Initial level design and layout concept"
        }
      ]
    }
  };

  // Get images to display based on selected project
  const getDisplayImages = () => {
    if (selectedProject === 'all') {
      return Object.values(levelGalleryData).flatMap(project => project.images);
    }
    return levelGalleryData[selectedProject as keyof typeof levelGalleryData]?.images || [];
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 !text-foreground">{t('personalPage.title')}</h1>
        <p 
          className="text-lg opacity-70 max-w-2xl mx-auto"
          dangerouslySetInnerHTML={{ __html: t('personalPage.description') }}
        />
      </div>

      {/* Levels Gallery Section */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="text-2xl">🏛️</div>
          <h2 className="text-2xl md:text-3xl font-bold !text-foreground">Levels Gallery</h2>
        </div>
        
        {/* Project Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setSelectedProject('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedProject === 'all'
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
                : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
            }`}
          >
            All Projects
          </button>
          
          {Object.entries(levelGalleryData).map(([key, project]) => (
            <button
              key={key}
              onClick={() => setSelectedProject(key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedProject === key
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/25'
                  : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
              }`}
            >
              {project.name}
            </button>
          ))}
        </div>

        
        <div className="frosted-glass-static rounded-2xl p-6 transition-all duration-300 hover:shadow-lg border border-green-500/20 hover:border-green-500/40" style={{ overflow: 'visible', isolation: 'isolate', position: 'relative', zIndex: 1 }}>
          <ImageGallery images={getDisplayImages()} key={selectedProject} />
        </div>
      </section>

      {/* Projects Section */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="text-2xl">🎮</div>
          <h2 className="text-2xl md:text-3xl font-bold !text-foreground">Projects</h2>
        </div>
        <div className="grid gap-6">
          {/* Level Design Projects */}
          {levelProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
          
          {/* Game Projects */}
          {gameProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* 3D Models Section */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="text-2xl">🎨</div>
          <h2 className="text-2xl md:text-3xl font-bold !text-foreground">3D Models</h2>
        </div>
        <div className="grid gap-6">
          {modelProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Game Design Documents Section */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="text-2xl">📋</div>
          <h2 className="text-2xl md:text-3xl font-bold !text-foreground">{t('personalPage.gddSectionTitle')}</h2>
        </div>
        <div className="frosted-glass-static rounded-2xl p-6 transition-all duration-300 hover:shadow-lg border border-purple-500/20 hover:border-purple-500/40">
          <div className="text-center mb-6">
            <p className="text-lg" style={{ color: isDark ? '#d1d5db' : '#374151' }}>
              {t('personalPage.gddSectionDesc')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* GDD Document 1 - Dream from Suffering */}
            <a 
              href="/images/gdd/Dream from Suffering.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-purple-200/40 dark:border-purple-700/40 hover:border-purple-300/60 dark:hover:border-purple-600/60 transition-all duration-300 hover:shadow-lg cursor-pointer hover:scale-105 block"
            >
              <div className="text-center">
                <div className="text-5xl mb-4">📄</div>
                <h3 className="font-semibold text-lg mb-2" style={{ color: isDark ? 'white' : 'black' }}>{t('personalPage.dreamFromSuffering.title')}</h3>
                <p className="text-sm" style={{ color: isDark ? '#d1d5db' : '#374151' }}>{t('personalPage.dreamFromSuffering.description')}</p>
                <div className="mt-4 px-3 py-1 bg-purple-100 dark:bg-purple-800/30 text-purple-700 dark:text-purple-300 text-xs rounded-full inline-block">
                  {t('personalPage.dreamFromSuffering.status')}
                </div>
              </div>
            </a>

            {/* GDD Document 2 - Random Party */}
            <a 
              href="/images/gdd/Random Party.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-6 border border-blue-200/40 dark:border-blue-700/40 hover:border-blue-300/60 dark:hover:border-blue-600/60 transition-all duration-300 hover:shadow-lg cursor-pointer hover:scale-105 block"
            >
              <div className="text-center">
                <div className="text-5xl mb-4">📄</div>
                <h3 className="font-semibold text-lg mb-2" style={{ color: isDark ? 'white' : 'black' }}>{t('personalPage.randomParty.title')}</h3>
                <p className="text-sm" style={{ color: isDark ? '#d1d5db' : '#374151' }}>{t('personalPage.randomParty.description')}</p>
                <div className="mt-4 px-3 py-1 bg-blue-500 text-white dark:bg-blue-800/30 dark:text-blue-300 text-xs rounded-full inline-block">
                  {t('personalPage.randomParty.status')}
                </div>
              </div>
            </a>

            {/* GDD Document 3 - RetroFuture */}
            <a 
              href="/images/gdd/RetroFuture.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200/40 dark:border-green-700/40 hover:border-green-300/60 dark:hover:border-green-600/60 transition-all duration-300 hover:shadow-lg cursor-pointer hover:scale-105 block"
            >
              <div className="text-center">
                <div className="text-5xl mb-4">📄</div>
                <h3 className="font-semibold text-lg mb-2" style={{ color: isDark ? 'white' : 'black' }}>{t('personalPage.retroFuture.title')}</h3>
                <p className="text-sm" style={{ color: isDark ? '#d1d5db' : '#374151' }}>{t('personalPage.retroFuture.description')}</p>
                <div className="mt-4 px-3 py-1 bg-green-100 dark:bg-green-800/30 text-green-800 dark:text-green-300 text-xs rounded-full inline-block">
                  {t('personalPage.retroFuture.status')}
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* No projects message if needed */}
      {projects.length === 0 && (
        <div className="text-center py-16">
          <p className="text-lg opacity-70 text-gray-800 dark:text-gray-200">{t('personalPage.noProjects')}</p>
          <p className="text-sm opacity-50 mt-2 text-gray-700 dark:text-gray-300">{t('personalPage.workingOn')}</p>
        </div>
      )}
    </div>
  );
}