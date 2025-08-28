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
      <h1 className="text-4xl font-bold mb-4">{translatedProject.title}</h1>
      <p className="text-xl opacity-80 mb-6">{translatedProject.description}</p>
      <div className="flex flex-wrap items-center gap-3 text-lg opacity-70">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          project.projectType === "professional" 
            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" 
            : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
        }`}>
          {project.projectType === "professional" ? t("common.professional") : t("common.personal")}
        </span>
        {project.workPeriod && (
          <span className="text-sm bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
            📅 {project.workPeriod}
          </span>
        )}
        {project.year && !project.workPeriod && <span>{project.year}</span>}
        {project.company && (
          <span className="text-sm opacity-60">
            @ {project.company}
          </span>
        )}
      </div>
    </header>
  );
}