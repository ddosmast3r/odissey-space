'use client';

import { Project } from "@/lib/projects";
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslatedProject } from '@/lib/projectTranslations';

interface ProjectPageHeaderProps {
  project: Project;
}

export default function ProjectPageHeader({ project }: ProjectPageHeaderProps) {
  const { t } = useLanguage();
  const translatedProject = getTranslatedProject(project, t);

  return (
    <header className="mb-12">
      <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">{translatedProject.title}</h1>
      <p className="text-xl opacity-80 mb-6 text-gray-800 dark:text-gray-200">{translatedProject.description}</p>
      <div className="flex flex-wrap items-center gap-3 text-lg opacity-70 text-gray-700 dark:text-gray-300">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          project.projectType === "professional" 
            ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300" 
            : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
        }`}>
          {project.projectType === "professional" ? t("common.professional") : t("common.personal")}
        </span>
        {project.workPeriod && (
          <span className="text-sm bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full">
            📅 {project.workPeriod}
          </span>
        )}
        {project.year && !project.workPeriod && <span className="text-gray-700 dark:text-gray-300">{project.year}</span>}
        {project.company && (
          <span className="text-sm opacity-60 text-gray-600 dark:text-gray-400">
            @ {project.company}
          </span>
        )}
      </div>
    </header>
  );
}