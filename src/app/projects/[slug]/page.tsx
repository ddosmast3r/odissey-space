import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/projects";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import ImageGallery from "@/components/ImageGallery";
import PicoCadViewer from "@/components/PicoCadViewer";
import ProjectPageHeader from "@/components/ProjectPageHeader";
import RocketContent from "@/components/RocketContent";
import PicocadContent from "@/components/PicocadContent";
import EmpireOfVampireWrapper from "@/components/EmpireOfVampireWrapper";
import SherlockWrapper from "@/components/SherlockWrapper";
import StintWrapper from "@/components/StintWrapper";
import TwinTemplesWrapper from "@/components/TwinTemplesWrapper";
import TriangleBossWrapper from "@/components/TriangleBossWrapper";

type RouteParams = { slug: string };

export async function generateMetadata({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title };
}

export default async function ProjectPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return notFound();
  
  return (
    <article className="max-w-4xl mx-auto py-16 px-4">
      <ProjectPageHeader project={project} />
      
      <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4 prose-p:leading-relaxed prose-ul:my-6 prose-li:my-2">
        <MDXRemote 
          source={project.content} 
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          components={{ ImageGallery, PicoCadViewer, RocketContent, PicocadContent, EmpireOfVampireWrapper, SherlockWrapper, StintWrapper, TwinTemplesWrapper, TriangleBossWrapper }}
        />
      </div>
    </article>
  );
}


