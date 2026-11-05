export interface Project {
  id: string;
  title: string;
  description: string;
  // QUE HACE: Campo opcional con el contenido extenso del proyecto (tipo README).
  // POR QUE SE ELIGIO: El backend aún no lo envía; al ser opcional no rompe la integración
  // actual y permite ampliar la página de detalle cuando Spring Boot lo exponga.
  longDescription?: string | null;
  imageUrl: string;
  techStack: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  createdAt: Date;
  category: string;
}
