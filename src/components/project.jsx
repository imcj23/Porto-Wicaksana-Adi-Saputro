
import { useState } from "react";
import { projectData } from "../utils/project";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = () => setSelectedProject(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080808]
        text-white px-6 py-24 sm:py-32"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0
        w-96 h-96 bg-blue-600/10
        rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-blue-500" />
            <span className="text-sm font-semibold
              tracking-[0.2em] uppercase text-blue-400">
              My Portfolio
            </span>
          </div>

          <div className="flex flex-col lg:flex-row
            lg:items-end lg:justify-between gap-6">

            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl
                font-bold tracking-tight">
                Featured <span className="text-blue-500">
                  Projects.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-gray-400
                text-base sm:text-lg leading-relaxed">
                A collection of projects I've worked on,
                showcasing my skills, creativity, and
                passion for building digital solutions.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {projectData.length} Projects
            </span>

          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2
          lg:grid-cols-3 gap-7">

          {projectData.map((project, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group text-left overflow-hidden
                rounded-3xl bg-white/[0.03]
                border border-white/10
                hover:border-blue-500/40
                hover:-translate-y-2
                transition-all duration-300"
              aria-label={`View ${project.title} project details`}
            >

              {/* Project Image */}
              <div className="relative aspect-[16/11]
                overflow-hidden bg-[#151515]">

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover
                    group-hover:scale-105
                    transition-transform duration-700"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0
                  bg-gradient-to-t from-black/60
                  via-transparent to-transparent
                  opacity-70" />

                {/* View Project Icon */}
                <div className="absolute top-4 right-4
                  w-10 h-10 rounded-full
                  flex items-center justify-center
                  bg-black/50 backdrop-blur-md
                  border border-white/20
                  text-white
                  group-hover:bg-blue-600
                  group-hover:border-blue-500
                  transition-all duration-300">

                  <i className="ri-arrow-up-right-line text-xl" />
                </div>

                {/* Project Number */}
                <span className="absolute bottom-4 left-5
                  text-xs tracking-widest font-semibold
                  text-white/80">
                  PROJECT 0{index + 1}
                </span>

              </div>

              {/* Project Content */}
              <div className="p-6">

                <div className="flex items-center
                  justify-between gap-3">

                  <h3 className="text-xl font-bold
                    text-white
                    group-hover:text-blue-400
                    transition-colors duration-300">
                    {project.title}
                  </h3>

                  <i className="ri-arrow-right-line
                    text-xl text-gray-500
                    group-hover:text-blue-400
                    group-hover:translate-x-1
                    transition-all duration-300" />

                </div>

                <p className="mt-3 text-sm text-gray-400
                  leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg
                        text-xs font-medium
                        text-blue-300
                        bg-blue-500/10
                        border border-blue-500/10"
                    >
                      {tech}
                    </span>
                  ))}

                  {project.tech.length > 3 && (
                    <span className="px-3 py-1.5 rounded-lg
                      text-xs text-gray-400
                      bg-white/5 border border-white/10">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

              </div>
            </button>
          ))}

        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/80 backdrop-blur-md
            p-4 sm:p-6"
          onClick={closeModal}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeModal();
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-3xl
              max-h-[90vh] overflow-y-auto
              rounded-3xl bg-[#111111]
              border border-white/10
              shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10
                w-10 h-10 rounded-full
                flex items-center justify-center
                bg-black/60 backdrop-blur-md
                border border-white/20
                text-white hover:bg-red-500
                transition-colors duration-300"
            >
              <i className="ri-close-line text-2xl" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-video
              bg-[#151515] overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-9">

              <span className="text-xs font-semibold
                tracking-[0.2em] uppercase text-blue-400">
                Project Details
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl sm:text-3xl
                  font-bold text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-5 text-sm sm:text-base
                leading-relaxed text-gray-400">
                {selectedProject.details}
              </p>

              {/* Technology Stack */}
              <div className="mt-8">
                <h4 className="text-sm font-semibold
                  text-white mb-4">
                  Technologies Used
                </h4>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-xl
                        text-sm text-blue-300
                        bg-blue-500/10
                        border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Links */}
              <div className="flex flex-col sm:flex-row
                gap-3 mt-9">

                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center
                      justify-center gap-2
                      py-3.5 rounded-xl
                      bg-blue-600 text-white
                      font-semibold
                      hover:bg-blue-500
                      transition-colors duration-300"
                  >
                    <i className="ri-external-link-line text-lg" />
                    Live Demo
                  </a>
                )}

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center
                      justify-center gap-2
                      py-3.5 rounded-xl
                      bg-white/5 border border-white/10
                      text-white font-semibold
                      hover:bg-white/10
                      transition-colors duration-300"
                  >
                    <i className="ri-github-fill text-lg" />
                    GitHub
                  </a>
                )}

              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;
