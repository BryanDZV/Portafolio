import type { Project } from "@/types/Project";

// QUE HACE: Define el contrato de textos localizados y datos que consume la página de detalle de un proyecto.
export interface ProjectDetailDictionary {
  backLink: string;
  overviewTitle: string;
  technologiesTitle: string;
  viewCode: string;
  viewDemo: string;
  notFoundTitle: string;
  notFoundDescription: string;
}

export interface ProjectDetailProps {
  project: Project;
  dictionary: ProjectDetailDictionary;
  lang: string;
}
