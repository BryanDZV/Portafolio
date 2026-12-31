import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { getTechIcon, TechIconGlyph } from "@/lib/tech-icons";
import type { ProjectDetailProps } from "@/types/ProjectDetail";

// QUE HACE: Divide un texto multilínea (tipo README) en párrafos legibles.
// POR QUE SE ELIGIO: El contenido extenso puede llegar con saltos de línea; separarlos
// en párrafos mejora la lectura sin depender de un renderizador de Markdown.
function toParagraphs(text: string): string[] {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function ProjectDetail({
  project,
  dictionary,
  lang,
}: ProjectDetailProps) {
  const overviewParagraphs = toParagraphs(
    project.longDescription ?? project.description,
  );

  return (
    <article className="mx-auto max-w-4xl">
      <Link
        href={`/${lang}/#proyectos`}
        aria-label={dictionary.backLink}
        className="group inline-flex items-center gap-2 rounded-md border border-transparent px-2 py-1 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:border-primary/50 hover:bg-primary/15 hover:text-primary dark:hover:bg-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        {dictionary.backLink}
      </Link>

      <header className="mt-8 mb-10">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
          {project.title}
        </h1>
        {project.imageUrl ? (
          <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 92vw, 896px"
              className="object-cover"
            />
          </div>
        ) : null}
      </header>

      <section className="rounded-3xl border border-border bg-card/60 backdrop-blur-md p-6 md:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          {dictionary.overviewTitle}
        </h2>
        <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
          {overviewParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-border bg-card/60 backdrop-blur-md p-6 md:p-8">
        <h2 className="text-2xl font-bold text-foreground mb-6">
          {dictionary.technologiesTitle}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {project.techStack.map((tech, index) => {
            const icon = getTechIcon(tech);
            return (
              <li
                key={`${tech}-${index}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2.5 py-1.5 text-xs font-bold font-mono text-primary shadow-sm dark:border-white/10 dark:bg-black/40 dark:text-white"
              >
                {icon ? (
                  <TechIconGlyph icon={icon} className="h-3.5 w-3.5" />
                ) : (
                  <Code2 className="h-3.5 w-3.5" />
                )}
                {tech}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-6 flex flex-wrap items-center gap-3">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-bold font-mono text-foreground transition-colors duration-200 hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <IconBrandGithub size={16} /> {dictionary.viewCode}
          </a>
        ) : null}

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold font-mono text-white shadow-lg transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ExternalLink size={14} /> {dictionary.viewDemo}
          </a>
        ) : null}
      </section>
    </article>
  );
}
