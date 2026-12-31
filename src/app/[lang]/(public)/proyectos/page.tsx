import { getDictionary } from "@/app/dictionaries/getDictionary";
import { HomeProjectsLoader } from "@/components/home/HomeProjectsLoader";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <main className="relative min-h-screen pt-24">
      <HomeProjectsLoader dictionary={dictionary.projects} variant="all" />
    </main>
  );
}
