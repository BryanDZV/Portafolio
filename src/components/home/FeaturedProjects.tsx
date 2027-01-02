"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BookOpen, Code2, ExternalLink } from "lucide-react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { getFeaturedProjects } from "@/lib/featured-projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/Project";
import type { ProjectsDictionary } from "@/types/ProjectSection";

interface FeaturedProjectsProps {
  projects: Project[];
  dictionary: ProjectsDictionary;
}

const LINK_BASE_CLASS =
  "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function FeaturedProjects({
  projects,
  dictionary,
}: FeaturedProjectsProps) {
  const { lang } = useParams<{ lang: string }>();
  const currentLang = lang ?? "es";
  const featuredProjects = getFeaturedProjects(projects);

  return (
    <section
      id="proyectos"
      className="pointer-events-auto relative scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        {featuredProjects.length > 0 && (
          <h2 className="mb-10 text-3xl font-bold tracking-tight text-foreground md:mb-14 md:text-4xl">
            {dictionary.featuredTitle}
          </h2>
        )}

        {featuredProjects.length > 0 && (
          <div className="flex flex-col gap-14 md:gap-20">
            {featuredProjects.map((project, index) => {
              const imageOnRight = index % 2 === 1;

              return (
                <article
                  key={project.id}
                  className="group/article grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-8"
                >
                  <div
                    className={cn(
                      "md:col-span-7",
                      imageOnRight ? "md:order-2" : "md:order-1",
                    )}
                  >
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted transition-colors duration-300 group-hover/article:border-primary/50 group-focus-within/article:border-primary/50">
                      {project.imageUrl ? (
                        <Image
                          src={project.imageUrl}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 58vw, 720px"
                          className="object-cover object-top transition-transform duration-300 ease-out motion-safe:group-hover/article:scale-[1.04] motion-safe:group-focus-within/article:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="font-mono text-sm text-muted-foreground">
                            {dictionary.noImage}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    className={cn(
                      "flex flex-col md:col-span-5",
                      imageOnRight ? "md:order-1" : "md:order-2",
                    )}
                  >
                    <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                      {project.title}
                    </h3>

                    {project.description ? (
                      <p className="mt-3 line-clamp-6 text-base leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                    ) : null}

                    {project.techStack.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.techStack
                          .slice(0, 5)
                          .map((tech, techIndex) => (
                            <li
                              key={`${tech}-${techIndex}`}
                              className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs text-foreground"
                            >
                              {tech}
                            </li>
                          ))}
                      </ul>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/${currentLang}/proyectos/${project.id}`}
                        className={cn(
                          LINK_BASE_CLASS,
                          "bg-primary text-primary-foreground hover:bg-primary/90",
                        )}
                      >
                        <BookOpen className="h-4 w-4" />
                        {dictionary.more}
                      </Link>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            LINK_BASE_CLASS,
                            "border border-border text-foreground hover:border-primary hover:text-primary",
                          )}
                        >
                          <Code2 className="h-4 w-4" />
                          {dictionary.viewCode}
                        </a>
                      ) : null}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            LINK_BASE_CLASS,
                            "border border-border text-foreground hover:border-primary hover:text-primary",
                          )}
                        >
                          <ExternalLink className="h-4 w-4" />
                          {dictionary.viewDemo}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 flex justify-center md:mt-16">
          <Link
            href={`/${currentLang}/proyectos`}
            className={cn(
              LINK_BASE_CLASS,
              "border border-border text-foreground hover:border-primary hover:text-primary",
            )}
          >
            {dictionary.viewAll}
          </Link>
        </div>

        <div className="mt-16 md:mt-24">
          <FinalCTA dictionary={dictionary} lang={currentLang} />
        </div>
      </div>
    </section>
  );
}
