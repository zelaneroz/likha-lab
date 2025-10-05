"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    name: "Likha Studio",
    description:
      "Our flagship makerspace: a home for creativity, collaboration, and discovery. A space where students and teachers can design, build, and innovate together.",
    image: "/images/makerspace.webp",
    link: "/projects/makerspace",
  },
  {
    name: "Gawa+Guro",
    description:
      "Hands-on learning sessions for students and teachers that make STEM education engaging and accessible — from basic circuits to creative coding and design thinking.",
    image: "/images/gawaguro.jpg",
    link: "/projects/trainings",
  },
  {
    name: "Tuklas Kits",
    description:
      "These are guided learning tracks that bring together tutorials, challenges, and maker stories across different fields. Whether you’re curious about electronics, sustainability, or AI, each pathway helps you explore how creativity connects to real-world impact.",
    image: "/images/kit.webp",
    link: "/projects/creator-kits",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-gray-50 px-8 md:px-24 py-24 flex flex-col justify-center items-center text-gray-900"
    >
      {/* Section Title */}
      <motion.h2
        className="text-5xl md:text-6xl font-semibold mb-16 text-center"
        style={{ fontFamily: "var(--font-cardo), serif" }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Our Initiatives
      </motion.h2>

      {/* Project Cards */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl w-full">
        {projects.map((project, index) => (
          <motion.div
            key={project.name}
            className="relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition overflow-hidden flex flex-col justify-between"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            {/* Image */}
            <div className="h-64 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Text */}
            <div className="p-6 flex flex-col justify-between flex-1">
              <h3
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: "var(--font-cardo), serif" }}
              >
                {project.name}
              </h3>
              <p className="text-gray-700 text-base mb-6">
                {project.description}
              </p>

              {/* Link */}
              <Link
                href={project.link}
                className="inline-block text-indigo-600 font-medium hover:underline"
              >
                {project.name} →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
