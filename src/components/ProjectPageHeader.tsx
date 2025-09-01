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
      <h1 className="text-4xl font-bold mb-4 !text-foreground">{translatedProject.title}</h1>
      <p className="text-xl opacity-80 mb-6 !text-foreground">{translatedProject.description}</p>
      <div className="flex flex-wrap items-center gap-3 text-lg opacity-70">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          project.projectType === "professional" 
            ? "bg-blue-600 text-white dark:bg-blue-900/50 dark:text-blue-200" 
            : "bg-green-600 text-white dark:bg-green-900/50 dark:text-green-200"
        }`}>
          {project.projectType === "professional" ? t("common.professional") : t("common.personal")}
        </span>
        {project.workPeriod && (
          <span className="text-sm bg-gray-400 text-white dark:bg-gray-800 dark:text-gray-200 px-3 py-1 rounded-full">
            📅 {project.workPeriod}
          </span>
        )}
        {project.year && !project.workPeriod && <span className="!text-foreground">{project.year}</span>}
        {project.company && (
          <span className="text-sm opacity-60 !text-foreground">
            @ {project.company}
          </span>
        )}
      </div>
    </header>
  );
}