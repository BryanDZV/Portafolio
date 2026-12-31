import Link from "next/link";
import { getDictionary } from "@/app/dictionaries/getDictionary";
import { getProjectById } from "@/lib/queries";
import ProjectDetail from "@/components/organisms/ProjectDetail";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const dictionary = await getDictionary(lang);
  const project = await getProjectById(id);

  if (!project) {
    return (
      <main className="relative min-h-[70vh] px-6 md:px-12 pt-32 pb-16 pointer-events-auto">
        <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card/60 backdrop-blur-md p-8 md:p-12 text-center">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground mb-6">
            {dictionary.projectDetail.notFoundTitle}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
            {dictionary.projectDetail.notFoundDescription}
          </p>
          <Link
            href={`/${lang}/#proyectos`}
            className="inline-flex items-center justify-center rounded-2xl bg-primary px-8 py-3 font-medium text-white shadow-xl transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {dictionary.projectDetail.backLink}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-[70vh] px-6 md:px-12 pt-32 pb-16 pointer-events-auto">
      <ProjectDetail
        project={project}
        dictionary={dictionary.projectDetail}
        lang={lang}
      />
    </main>
  );
}
