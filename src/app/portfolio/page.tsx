"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  Github,
  Code,
  Server,
  Database,
  Download
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Contact Organizer Back-End API",
      description:
        "A comprehensive backend API for secure contact management featuring user authentication, CRUD operations, and robust data validation. Built with Node.js and Express.js with MongoDB integration.",
      image: "/work-1.png",
      technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
      category: "Backend",
      icon: Server,
      links: {
        github: "https://github.com/zhangandrew2/ContactOrganizer",
        live: null
      },
      features: [
        "User authentication and authorization",
        "RESTful API design",
        "Data validation and sanitization",
        "Error handling and logging",
        "MongoDB integration"
      ]
    },
    {
      id: 2,
      title: "Wordle Web Game",
      description:
        "An interactive implementation of the popular Wordle game with modern UI/UX design, real-time feedback, and engaging animations. Features leaderboards and social sharing capabilities.",
      image: "/work-2.png",
      technologies: ["React", "JavaScript", "CSS3", "HTML5", "Local Storage"],
      category: "Frontend",
      icon: Code,
      links: {
        github: "https://github.com/ArvinDing/Ranked-Wordle",
        live: null
      },
      features: [
        "Interactive game mechanics",
        "Real-time feedback system",
        "Responsive design",
        "Local storage for progress",
        "Social sharing features"
      ]
    },
    {
      id: 3,
      title: "B-Link Social Media App",
      description:
        "A comprehensive social media platform designed for the UCLA community (Bruin Link). Features include real-time messaging, post creation, user profiles, and community engagement tools.",
      image: "/work-3.png",
      technologies: ["React", "Node.js", "PostgreSQL", "Socket.io", "AWS"],
      category: "Full-Stack",
      icon: Database,
      links: {
        github: "https://github.com/illiashkirko/CS35LProject",
        live: null
      },
      features: [
        "Real-time messaging",
        "User authentication",
        "Post creation and interaction",
        "Community features",
        "AWS deployment"
      ]
    }
  ];

  const categories = [
    { name: "All", icon: Code },
    { name: "Frontend", icon: Code },
    { name: "Backend", icon: Server },
    { name: "Full-Stack", icon: Database }
  ];
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding-lg page-padding section-alt">
        <div className="container-custom flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl"
          >
            <p
              className="text-muted text-sm uppercase tracking-widest"
              style={{ marginBottom: "1.5rem" }}
            >
              My Work
            </p>

            <h1 style={{ marginBottom: "2rem" }}>
              My <span className="text-accent">Portfolio</span>
            </h1>

            <p className="text-muted text-lg leading-relaxed">
              Here&apos;s a collection of projects I&apos;ve worked on,
              showcasing my skills in full-stack development, API design, mobile
              applications, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section style={{ paddingTop: "2rem", paddingBottom: "1rem" }}>
        <div className="container-custom flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex gap-3 bg-card-bg rounded-xl border border-border"
            style={{ padding: "0.5rem" }}
          >
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center gap-3 rounded-md text-base font-medium transition-all ${
                  selectedCategory === category.name
                    ? "bg-primary text-white"
                    : "text-muted hover:text-foreground"
                }`}
                style={{
                  paddingLeft: "0.7rem",
                  paddingRight: "0.7rem",
                  paddingTop: "0.3rem",
                  paddingBottom: "0.3rem"
                }}
              >
                <category.icon className="w-5 h-5" />
                {category.name}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section style={{ paddingTop: "0.6rem", paddingBottom: "5rem" }}>
        <div className="container-custom flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-5xl grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group"
                >
                  <div className="card h-full overflow-hidden">
                    {/* Project Image */}
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <div
                          className="flex items-center gap-2 bg-background/90 rounded text-xs font-medium"
                          style={{
                            paddingLeft: "0.75rem",
                            paddingRight: "0.75rem",
                            paddingTop: "0.5rem",
                            paddingBottom: "0.5rem"
                          }}
                        >
                          <project.icon className="w-4 h-4 text-accent" />
                          {project.category}
                        </div>
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                        <div className="flex gap-3">
                          {project.links.github &&
                            project.links.github !== "#" && (
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Github className="w-5 h-5 text-white" />
                              </a>
                            )}
                          {project.links.live && project.links.live !== "#" && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink className="w-5 h-5 text-white" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div
                      style={{
                        paddingLeft: "2.5rem",
                        paddingRight: "2.5rem",
                        paddingTop: "1.5rem",
                        paddingBottom: "1.5rem"
                      }}
                    >
                      <h3
                        className="text-base font-medium"
                        style={{ marginBottom: "1rem" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-muted text-sm leading-relaxed line-clamp-2"
                        style={{ marginBottom: "1.5rem" }}
                      >
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div
                        className="flex flex-wrap gap-2"
                        style={{ marginBottom: "1.5rem" }}
                      >
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-background border border-border rounded text-xs text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2.5 py-1 text-xs text-muted">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Features */}
                      <div style={{ marginBottom: "1.5rem" }}>
                        <p
                          className="text-xs text-muted uppercase tracking-wider"
                          style={{ marginBottom: "0.75rem" }}
                        >
                          Key Features
                        </p>
                        <ul className="space-y-2">
                          {project.features.slice(0, 3).map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-muted leading-relaxed"
                            >
                              <div className="w-1 h-1 bg-border rounded-full mt-1.5" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Links */}
                      <div className="flex items-center justify-between pt-5 border-t border-border">
                        <div className="flex gap-3">
                          {project.links.github &&
                            project.links.github !== "#" && (
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted hover:text-accent transition-colors"
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                          {project.links.live && project.links.live !== "#" && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted hover:text-accent transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                        <span className="text-xs text-muted">
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted">No projects found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding-xl section-alt">
        <div className="container-custom flex justify-center">
          <AnimatedSection className="text-center max-w-2xl">
            <h2 style={{ marginBottom: "2rem" }}>
              Interested in <span className="text-accent">Collaborating?</span>
            </h2>

            <p
              className="text-muted text-lg leading-relaxed"
              style={{ marginBottom: "2.5rem" }}
            >
              I&apos;m always excited to work on new projects and bring
              innovative ideas to life. Let&apos;s create something amazing
              together!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Get In Touch
              </Link>
              <a
                href="/AndrewZhang2025Resume.pdf"
                download
                className="btn-outline flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
