import { getProjects } from "@/lib/queries";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { logoutAction, deleteProjectAction } from "./actions";
import { ProjectEditor } from "@/components/projects/ProjectEditor";
import { AnimatedFadeIn } from "@/components/ui/AnimatedFadeIn";
import { requireAdminSession } from "@/lib/admin/auth";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  await requireAdminSession({ strategy: "redirect-login", lang });

  const projects = await getProjects();

  return (
    <main className="min-h-screen p-8 bg-background">
      <div className="max-w-6xl mx-auto space-y-8">
        <AnimatedFadeIn>
          <header className="flex justify-between items-center border-b border-border pb-6">
            <div>
              <h1 className="text-3xl font-bold font-(family-name:--font-geist-mono)">
                PANEL <span className="text-primary">DE CONTROL</span>
              </h1>
              <p className="text-muted-foreground mt-2">
                Gestor CRUD de Proyectos Inmersivos.
              </p>
            </div>

            <div className="flex items-center gap-7">
              <Link
                href={`/${lang}`}
                className="flex items-center gap-2 rounded-sm text-sm font-medium text-cyan-600 hover:text-cyan-500 uppercase tracking-wider transition-colors duration-200 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-cyan-400 dark:hover:text-cyan-300"
              >
                <ExternalLink className="w-4 h-4" />
                Ver Web
              </Link>
              <form action={logoutAction.bind(null, lang)}>
                <button
                  type="submit"
                  className="rounded-sm text-sm font-medium text-muted-foreground hover:text-destructive uppercase tracking-wider transition-colors duration-200 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Cerrar Sesión
                </button>
              </form>
            </div>
          </header>
        </AnimatedFadeIn>

        <AnimatedFadeIn delay={0.08}>
          <ProjectEditor projects={projects} lang={lang} />
        </AnimatedFadeIn>

        <AnimatedFadeIn delay={0.14}>
          <Card className="border-primary/20 bg-background/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Base de Datos: Proyectos</CardTitle>
              <CardDescription>
                Total de registros activos: {projects.length}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-border">
                <table className="w-full text-sm text-left">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="p-4 font-medium text-muted-foreground">
                        Título
                      </th>
                      <th className="p-4 font-medium text-muted-foreground">
                        Tech Stack
                      </th>
                      <th className="p-4 font-medium text-muted-foreground text-right">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.length === 0 ? (
                      <tr>
                        <td
                          colSpan={3}
                          className="p-4 text-center text-muted-foreground"
                        >
                          No hay proyectos.
                        </td>
                      </tr>
                    ) : (
                      projects.map((project) => (
                        <tr
                          key={project.id}
                          className="border-b border-border last:border-0 hover:bg-muted/50"
                        >
                          <td className="p-4 font-medium">{project.title}</td>
                          <td className="p-4 font-(family-name:--font-geist-mono) text-primary/80">
                            {Array.isArray(project.techStack)
                              ? project.techStack.join(", ")
                              : project.techStack}
                          </td>
                          <td className="p-4 text-right flex justify-end gap-4 items-center">
                            <Link
                              href={`/${lang}/dashboard?edit=${project.id}`}
                              className="rounded-sm text-xs uppercase text-cyan-600 font-bold hover:text-cyan-500 transition-colors duration-200 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-cyan-400 dark:hover:text-cyan-300"
                            >
                              Editar
                            </Link>

                            <form
                              action={deleteProjectAction.bind(
                                null,
                                project.id,
                              )}
                            >
                              <button
                                type="submit"
                                className="rounded-sm text-xs uppercase font-bold text-destructive hover:text-red-500 transition-colors duration-200 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:text-red-400"
                              >
                                Borrar
                              </button>
                            </form>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </AnimatedFadeIn>
      </div>
    </main>
  );
}
