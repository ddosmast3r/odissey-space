import { getAllProjects } from "@/lib/projects";
import PersonalProjectsPageNew from "@/components/PersonalProjectsPageNew";

export const metadata = {
  title: "Personal Projects",
};

export default function Page() {
  const projects = getAllProjects().filter((p) => p.projectType === "personal");
  
  return <PersonalProjectsPageNew projects={projects} />;
}


