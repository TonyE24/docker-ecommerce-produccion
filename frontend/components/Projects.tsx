import React from "react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string; // repo or demo URL
  demo?: string; // optional live demo URL
}

const featuredProjects: Project[] = [
  {
    title: "Descubre El Salvador",
    description:
      "Plataforma web turística diseñada para promover los destinos más emblemáticos y la cultura de El Salvador.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/TonyE24/DescubreElSalvador",
  },
  {
    title: "NotiMedi",
    description:
      "Aplicación web enfocada en el sector salud, proporcionando herramientas o noticias médicas importantes.",
    tech: ["React", "JavaScript", "CSS"],
    link: "https://github.com/TonyE24/NotiMedi",
  },
  {
    title: "Siman Landing Page",
    description:
      "Clon de la página de aterrizaje de Siman, demostrando habilidades de maquetación y diseño pixel-perfect.",
    tech: ["HTML", "CSS"],
    link: "https://github.com/TonyE24/siman_landingpage",
  },
  {
    title: "Kodigo Music",
    description:
      "Reproductor de música moderno construido con React, que consume una API para listar y reproducir canciones.",
    tech: ["React", "API Rest", "Tailwind"],
    link: "https://github.com/TonyE24/kodigo-music",
  },
  {
    title: "Medi-House",
    description:
      "Solución tecnológica enfocada en servicios médicos o gestión hospitalaria eficiente.",
    tech: ["JavaScript", "HTML", "CSS"],
    link: "https://github.com/TonyE24/Medi-House",
  },
  {
    title: "HomeHorizon",
    description:
      "Plataforma inmobiliaria moderna para la visualización y búsqueda de propiedades.",
    tech: ["Web Development", "UI/UX"],
    link: "https://github.com/TonyE24/HomeHorizon",
  },
  {
    title: "Restaurante La Molienda",
    description:
      "Sitio web para restaurante con menú digital y presentación de servicios gastronómicos.",
    tech: ["HTML", "CSS", "Responsive Design"],
    link: "https://github.com/TonyE24/restaurante_la_molienda_",
  },
  {
    title: "Sistema de Biblioteca",
    description:
      "Aplicación para la gestión de inventario de libros y control de préstamos.",
    tech: ["PHP", "Database", "Web"],
    link: "https://github.com/TonyE24/Biblioteca",
  },
];

export default function Projects({
  dynamicProjects,
}: {
  dynamicProjects?: Project[];
}) {
  const list =
    dynamicProjects && dynamicProjects.length > 0
      ? [
          ...featuredProjects,
          ...dynamicProjects.filter(
            (dp) =>
              !featuredProjects.some(
                (fp) => fp.title.toLowerCase() === dp.title.toLowerCase(),
              ),
          ),
        ]
      : featuredProjects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2
            id="projects-heading"
            className="text-base font-semibold leading-7 text-blue-600 dark:text-blue-400"
          >
            Portafolio
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Mis Proyectos Recientes
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {list.map((project, index) => {
            const isFeatured = index < 3;
            return (
              <article
                key={`${project.title.replace(/\s+/g, "-").toLowerCase()}-${index}`}
                className={`flex max-w-xl flex-col items-start justify-between p-6 rounded-2xl transition-shadow ${
                  isFeatured
                    ? "bg-gradient-to-br from-white/80 to-blue-50 dark:from-zinc-900/60 dark:to-zinc-900 border-2 border-blue-600 shadow-lg"
                    : "bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md"
                }`}
                aria-labelledby={`project-${index}-title`}
              >
                <header className="w-full">
                  <h3
                    id={`project-${index}-title`}
                    className="text-lg font-semibold leading-6 text-gray-900 dark:text-white"
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block hover:underline"
                      aria-label={`Abrir repositorio de ${project.title} en una nueva pestaña`}
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400 line-clamp-3">
                    {project.description}
                  </p>
                </header>

                <footer className="mt-6 w-full flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-900/30 px-2 py-1 text-xs font-medium text-blue-700 dark:text-blue-300 ring-1 ring-inset ring-blue-700/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="ml-4 flex-shrink-0 flex gap-2 items-center">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700 transition-colors"
                        aria-label={`Ver demo en vivo de ${project.title} (se abre en nueva pestaña)`}
                      >
                        Ver Demo
                      </a>
                    )}

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                      aria-label={`Ver repositorio de ${project.title} (se abre en nueva pestaña)`}
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.084-.729.084-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.76-1.605-2.665-.305-5.466-1.332-5.466-5.931 0-1.31.467-2.38 1.235-3.22-.123-.305-.535-1.527.116-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.98-.399 3-.405 1.02.006 2.043.139 3 .405 2.29-1.552 3.296-1.23 3.296-1.23.653 1.649.24 2.871.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.805 5.624-5.478 5.921.43.37.823 1.102.823 2.222 0 1.606-.014 2.903-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                      </svg>
                      Ver Repo
                    </a>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
