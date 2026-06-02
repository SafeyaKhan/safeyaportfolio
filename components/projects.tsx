"use client";

import { useState } from "react";
import useMasonry from "@/utils/useMasonry";
import Image, { StaticImageData } from "next/image";
import BlurredShapeGray from "@/public/images/blurred-shape-gray.svg";
import BlurredShape from "@/public/images/blurred-shape.svg";
import MyntraClone from "@/public/images/myntraone.png";
import MyntraTwo from "@/public/images/myntratwo.png";
import MyntraThree from "@/public/images/myntrathree.png";
import PropertyPulse from "@/public/images/property-pulse1.png";
import PropertyTwo from "@/public/images/property1.png";
import PropertyThree from "@/public/images/property2.png";
import EcommerceApp from "@/public/images/ecomm3.png";
import EcommerceTwo from "@/public/images/ecomm2.png";
import EcommerceThree from "@/public/images/ecomm4.png";
import FinWalletApp from "@/public/images/finwallet1.png";
import FinWalletTwo from "@/public/images/finwallet2.png";
import FinWalletThree from "@/public/images/finwallet3.png";
import FinWalletFour from "@/public/images/finwallet4.png";
import FinWalletFive from "@/public/images/finwallet5.png";
import FinWalletSix from "@/public/images/finwallet6.png";
import JobBoard from "@/public/images/jobboard1.png";
import JobBoardTwo from "@/public/images/jobboard2.png";
import ToDoApp from "@/public/images/todoapp.png";

const projects = [
  {
    img: MyntraClone,
    images: [MyntraClone, MyntraTwo, MyntraThree],
    name: "Myntra Clone",
    description:
      "A full-featured e-commerce solution with product catalog, shopping cart, and payment integration.",
    link: "#",
    categories: [0, 1],
    tags: ["React", "Node.js", "MongoDB"],
    status: "Featured",
  },
  {
    img: PropertyPulse,
    images: [PropertyPulse, PropertyTwo, PropertyThree],
    name: "Property Pulse",
    description:
      "A property rental website where users can browse, search and manage property listings.",
    link: "#",
    categories: [0, 1],
    tags: ["Next.js", "MongoDB", "Tailwind"],
    status: "Live",
  },
  {
    img: EcommerceApp,
    images: [EcommerceApp, EcommerceTwo, EcommerceThree],
    name: "E-commerce App",
    description:
      "A modern e-commerce mobile application with a sleek design and intuitive user experience.",
    link: "#",
    categories: [0, 2],
    tags: ["React Native", "Redux", "API", "MongoDB"],
    status: "Featured",
  },
  {
    img: FinWalletApp,
    images: [
      FinWalletApp,
      FinWalletTwo,
      FinWalletThree,
      FinWalletFour,
      FinWalletFive,
      FinWalletSix,
    ],
    name: "FinWallet App",
    description:
      "A personal finance management mobile app with budgeting, expense tracking, and investment insights.",
    link: "#",
    categories: [0, 2],
    tags: ["React Native", "MongoDB"],
    status: "Live",
  },
  {
    img: JobBoard,
    images: [JobBoard, JobBoardTwo],
    name: "Job Board",
    description:
      "A comprehensive job listing platform with advanced search and application features.",
    link: "#",
    categories: [0, 1],
    tags: ["React", "Express", "PostgreSQL"],
    status: "Featured",
  },
  {
    img: ToDoApp,
    images: [ToDoApp],
    name: "ToDo App",
    description:
      "A simple and efficient task management app with a clean interface and smooth user experience.",
    link: "#",
    categories: [0, 1],
    tags: ["React", "TypeScript", "Tailwind"],
    status: "Live",
  },
];

export default function Projects() {
  const masonryContainer = useMasonry();
  const [category, setCategory] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  return (
    <section id="projects" className="relative">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 -mt-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShapeGray}
          width={760}
          height={668}
          alt="Blurred shape"
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-80 -translate-x-[120%] opacity-50"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShape}
          width={760}
          height={668}
          alt="Blurred shape"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-20">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-gradient-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-indigo-200/50">
              <span className="inline-flex bg-gradient-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                Portfolio
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Featured Projects
            </h2>
            <p className="text-lg text-indigo-200/65">
              Explore my latest web and mobile applications showcasing modern
              design, scalable architecture, and smooth user experiences.
            </p>
          </div>

          <div>
            {/* Buttons */}
            <div className="flex justify-center pb-12 max-md:hidden md:pb-16">
              <div className="relative inline-flex flex-wrap justify-center rounded-[1.25rem] bg-gray-800/40 p-1">
                {/* Button #0 - View All */}
                <button
                  className={`flex h-8 flex-1 items-center gap-2.5 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-indigo-200 ${category === 0 ? "relative bg-gradient-to-b from-gray-900 via-gray-800/60 to-gray-900 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_bottom,--theme(--color-indigo-500/0),--theme(--color-indigo-500/.5))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]" : "opacity-65 transition-opacity hover:opacity-90"}`}
                  aria-pressed={category === 0}
                  onClick={() => setCategory(0)}
                >
                  {/* <svg
                  className={`fill-current ${category === 0 ? "text-indigo-500" : "text-gray-600"}`}
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height={16}
                >
                  <path d="M.062 10.003a1 1 0 0 1 1.947.455c-.019.08.01.152.078.19l5.83 3.333c.052.03.115.03.168 0l5.83-3.333a.163.163 0 0 0 .078-.188 1 1 0 0 1 1.947-.459 2.161 2.161 0 0 1-1.032 2.384l-5.83 3.331a2.168 2.168 0 0 1-2.154 0l-5.83-3.331a2.162 2.162 0 0 1-1.032-2.382Zm7.854-7.981-5.83 3.332a.17.17 0 0 0 0 .295l5.828 3.33c.054.031.118.031.17.002l5.83-3.333a.17.17 0 0 0 0-.294L8.085 2.023a.172.172 0 0 0-.17-.001ZM9.076.285l5.83 3.332c1.458.833 1.458 2.935 0 3.768l-5.83 3.333c-.667.38-1.485.38-2.153-.001l-5.83-3.332c-1.457-.833-1.457-2.935 0-3.767L6.925.285a2.173 2.173 0 0 1 2.15 0Z" />
                </svg> */}

                  <span>View All</span>
                </button>
                {/* Button #1 - Web Apps */}
                <button
                  className={`flex h-8 flex-1 items-center gap-2.5 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-indigo-200 ${category === 1 ? "relative bg-gradient-to-b from-gray-900 via-gray-800/60 to-gray-900 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_bottom,--theme(--color-indigo-500/0),--theme(--color-indigo-500/.5))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]" : "opacity-65 transition-opacity hover:opacity-90"}`}
                  aria-pressed={category === 1}
                  onClick={() => setCategory(1)}
                >
                  <svg
                    className={`fill-current ${category === 1 ? "text-indigo-500" : "text-gray-600"}`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height={16}
                  >
                    <path d="M6.5 3.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM9 6.855A3.502 3.502 0 0 0 8 0a3.5 3.5 0 0 0-1 6.855v1.656L5.534 9.65a3.5 3.5 0 1 0 1.229 1.578L8 10.267l1.238.962a3.5 3.5 0 1 0 1.229-1.578L9 8.511V6.855Zm2.303 4.74c.005-.005.01-.01.013-.016l.012-.016a1.5 1.5 0 1 1-.025.032ZM3.5 11A1.497 1.497 0 0 1 5 12.5 1.5 1.5 0 1 1 3.5 11Z" />
                  </svg>
                  <span>Web Apps</span>
                </button>
                <button
                  className={`flex h-8 flex-1 items-center gap-2.5 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-indigo-200 ${category === 2 ? "relative bg-gradient-to-b from-gray-900 via-gray-800/60 to-gray-900 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_bottom,--theme(--color-indigo-500/0),--theme(--color-indigo-500/.5))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]" : "opacity-65 transition-opacity hover:opacity-90"}`}
                  aria-pressed={category === 2}
                  onClick={() => setCategory(2)}
                >
                  <svg
                    className={`fill-current ${category === 2 ? "text-indigo-500" : "text-gray-600"}`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height={16}
                  >
                    <path d="M2.428 10c.665-1.815 1.98-3.604 3.44-4.802-.6-1.807-1.443-3.079-2.29-3.18-1.91-.227-2.246 2.04-.174 2.962a1 1 0 1 1-.813 1.827C-1.407 5.028-.589-.491 3.815.032c1.605.191 2.925 1.811 3.79 4.07.979-.427 1.937-.51 2.735-.092.818.429 1.143 1.123 1.294 2.148.015.1.022.149.043.32.542-.537 1.003-.797 1.693-.622.64.162.894.493 1.195 1.147l.018.04a1 1 0 0 1 1.133 1.61c-.46.47-1.12.574-1.744.398a1.661 1.661 0 0 1-.87-.592 2.127 2.127 0 0 1-.224-.349 3.225 3.225 0 0 1-.55.477c-.377.253-.8.368-1.259.267-.993-.218-1.21-.779-1.367-2.05-.027-.22-.033-.262-.046-.353-.067-.452-.144-.617-.244-.67-.225-.118-.665-.013-1.206.278.297 1.243.475 2.587.516 3.941H15a1 1 0 0 1 0 2H8.68l-.025.285c-.173 1.918-.906 3.381-2.654 3.668-1.5.246-3.013-.47-3.677-1.858-.29-.637-.39-1.35-.342-2.095H1a1 1 0 0 1 0-2h1.428Zm2.11 0h2.175a18.602 18.602 0 0 0-.284-2.577c-.205.202-.408.42-.606.654A9.596 9.596 0 0 0 4.537 10Zm2.135 2H3.942c-.032.465.03.888.194 1.25.258.538.89.836 1.54.73.546-.09.888-.772.988-1.875L6.673 12Z" />
                  </svg>
                  <span>Mobile Apps</span>
                </button>
              </div>
            </div>

            {/* Cards */}
            <div
              className="mx-auto grid max-w-sm items-start gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3"
              ref={masonryContainer}
            >
              {/* {projects.map((project, index) => (
              <div key={index} className="group">
                <Project project={project} category={category} />
              </div>
            ))} */}
              {projects
                .filter((project) => {
                  if (category === 0) return true; // View All
                  return project.categories.includes(category);
                })
                .map((project, index) => (
                  <div key={index} className="group">
                    <Project
                      project={project}
                      onViewProject={() => setSelectedProject(project)}
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <ProjectLightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

export function Project({
  project,
  onViewProject,
}: {
  project: {
    img: StaticImageData;
    images: StaticImageData[];
    name: string;
    description: string;
    link: string;
    categories: number[];
    tags: string[];
    status: string;
  };
  onViewProject: () => void;
}) {
  return (
    <article className="group h-full flex flex-col rounded-2xl border border-slate-200/10 overflow-hidden bg-gradient-to-br from-slate-900/40 to-slate-800/40 backdrop-blur-sm transition-all duration-300 hover:border-indigo-500/30 hover:from-slate-900/70 hover:to-slate-800/70 hover:shadow-xl hover:shadow-indigo-500/10">
      {/* Image Container with Overlay */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-b from-indigo-500/10 to-transparent">
        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
              project.status === "Featured"
                ? "bg-indigo-500/80 text-white"
                : "bg-gray-700/60 text-gray-200"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${project.status === "Featured" ? "bg-indigo-300 animate-pulse" : "bg-gray-400"}`}
            />
            {project.status}
          </span>
        </div>

        {/* Image with Zoom Effect */}
        <Image
          src={project.img}
          width={400}
          height={250}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 cursor-pointer"
          onClick={onViewProject}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Content Container */}
      <div className="flex flex-col gap-4 p-6 flex-1">
        {/* Title */}
        <div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
            {project.name}
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 transition-all group-hover:bg-indigo-500/20 group-hover:border-indigo-500/40"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={onViewProject}
          className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium text-sm transition-all duration-300 hover:from-indigo-500 hover:to-indigo-400 hover:shadow-lg hover:shadow-indigo-500/30 group/btn active:scale-95 w-full"
        >
          <span>View Project</span>
          <svg
            className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}

function ProjectLightbox({
  project,
  onClose,
}: {
  project: {
    img: StaticImageData;
    images: StaticImageData[];
    name: string;
    description: string;
    link: string;
    categories: number[];
    tags: string[];
    status: string;
  };
  onClose: () => void;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const goToNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const goToPrevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length,
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div
          className="w-full max-w-4xl rounded-2xl border border-slate-200/10 bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-xl shadow-2xl transition-all duration-300 animate-in fade-in zoom-in scale-95 md:scale-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-900/50 hover:bg-slate-800 transition-colors border border-slate-700/50 hover:border-indigo-500/50"
              aria-label="Close"
            >
              <svg
                className="w-5 h-5 text-gray-400 hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex flex-col lg:flex-row gap-6 p-6 md:p-8">
            {/* Image Gallery Section */}
            <div className="flex-1">
              {/* Main Image */}
              <div className="relative rounded-xl overflow-hidden h-64 md:h-96 mb-4 group">
                <Image
                  src={project.images[currentImageIndex]}
                  width={600}
                  height={500}
                  alt={`${project.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-contain bg-black"
                />

                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                      project.status === "Featured"
                        ? "bg-indigo-500/80 text-white"
                        : "bg-gray-700/60 text-gray-200"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        project.status === "Featured"
                          ? "bg-indigo-300 animate-pulse"
                          : "bg-gray-400"
                      }`}
                    />
                    {project.status}
                  </span>
                </div>

                {/* Image Counter */}
                <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-xs font-semibold text-indigo-300">
                    {currentImageIndex + 1} / {project.images.length}
                  </span>
                </div>

                {/* Navigation Arrows - Only show if multiple images */}
                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={goToPrevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-indigo-600/80 transition-all border border-slate-700/50 hover:border-indigo-500/50 text-white opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>

                    <button
                      onClick={goToNextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-indigo-600/80 transition-all border border-slate-700/50 hover:border-indigo-500/50 text-white opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {project.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {project.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        currentImageIndex === index
                          ? "border-indigo-500 ring-2 ring-indigo-500/50"
                          : "border-slate-700/50 hover:border-slate-600 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        width={100}
                        height={100}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="flex-1 flex flex-col gap-4">
              {/* Title */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {project.name}
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="text-sm font-semibold text-indigo-300 mb-3 uppercase tracking-wide">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 hover:border-indigo-500/40 transition-all"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <div className="mt-auto pt-4">
                <button
                  onClick={onClose}
                  className="w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium transition-all hover:from-indigo-500 hover:to-indigo-400 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95"
                >
                  Close Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
