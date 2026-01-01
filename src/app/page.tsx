"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  Download,
  GithubIcon,
  LinkedinIcon,
  ExternalLink
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function Home() {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/background.png"
            alt="Background"
            fill
            className="object-cover opacity-15"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 container-custom flex justify-center"
        >
          <div className="text-center max-w-2xl">
            {/* Profile Image */}
            <motion.div variants={itemVariants} className="mb-12">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-border">
                <Image
                  src="/user.png"
                  alt="Andrew Zhang"
                  width={128}
                  height={128}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-muted text-sm uppercase tracking-widest mb-8"
            >
              Founding Engineer @ Hemut (YC X25)
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-semibold"
              style={{ marginBottom: "1.5rem" }}
            >
              Hi, I&apos;m <span className="text-accent">Andrew Zhang</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted"
              style={{ marginBottom: "2.5rem" }}
            >
              A passionate software engineer dedicated to solving complex
              problems through innovative solutions and cutting-edge technology.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              style={{ marginBottom: "2.5rem" }}
            >
              <Link
                href="/portfolio"
                className="btn-primary flex items-center gap-2"
              >
                View My Work
                <ExternalLink className="w-4 h-4" />
              </Link>
              <Link
                href="/AndrewZhang2025Resume.pdf"
                download
                className="btn-outline flex items-center gap-2"
              >
                Download CV
                <Download className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center gap-4"
              style={{ marginBottom: "2rem" }}
            >
              <a
                href="https://github.com/zhangandrew2"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border text-muted hover:text-foreground hover:border-muted transition-colors"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/zhangandrew2"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border text-muted hover:text-foreground hover:border-muted transition-colors"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.button
              variants={itemVariants}
              onClick={scrollToNext}
              className="animate-bounce text-muted hover:text-foreground transition-colors"
              aria-label="Scroll to next section"
            >
              <ArrowDown className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Quick About Section */}
      <section className="section-padding-xl section-alt">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection
            className="text-center max-w-2xl"
            style={{ marginBottom: "0" }}
          >
            <h2 style={{ marginBottom: "1.5rem" }}>
              About <span className="text-accent">Me</span>
            </h2>
            <p
              className="text-muted text-lg leading-relaxed"
              style={{ marginBottom: "2rem" }}
            >
              I&apos;m a Founding Engineer @ Hemut (YC X25) working with real
              time rates, optimized scheduling of drivers to loads, live
              progress tracking, accounting, and AI-driven document parsing, for
              carriers operating 200+ trucks across the U.S. I recently
              graduated from UCLA majoring in Math of Computation. I have a
              genuine passion for solving complex problems through innovative
              software solutions. My academic journey and work experience has
              provided me with a solid foundation in computer science principles
              and practical software development experience.
            </p>
          </AnimatedSection>

          <div className="w-full max-w-4xl grid md:grid-cols-3 gap-8">
            {[
              {
                number: "20+",
                label: "Projects Completed",
                desc: "From web applications to mobile apps and everything in between."
              },
              {
                number: "3+",
                label: "Internships",
                desc: "Professional experience at leading tech companies and startups."
              },
              {
                number: "4+",
                label: "Years Experience",
                desc: "Continuously learning and growing in the field of software development."
              }
            ].map((stat, index) => (
              <AnimatedSection key={stat.label} delay={0.1 * index}>
                <div
                  className="card text-center h-full"
                  style={{
                    paddingLeft: "2.5rem",
                    paddingRight: "2.5rem",
                    paddingTop: "2rem",
                    paddingBottom: "2rem"
                  }}
                >
                  <div
                    className="text-4xl font-semibold text-accent"
                    style={{ marginBottom: "1rem" }}
                  >
                    {stat.number}
                  </div>
                  <h3
                    className="text-lg font-medium"
                    style={{ marginBottom: "0.75rem" }}
                  >
                    {stat.label}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="section-padding-xl">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection
            className="text-center max-w-2xl"
            style={{ marginBottom: "0" }}
          >
            <h2 style={{ marginBottom: "1rem" }}>
              Featured <span className="text-accent">Projects</span>
            </h2>
            <p
              className="text-muted text-lg leading-relaxed"
              style={{ marginBottom: "1.5rem" }}
            >
              Here are some of my recent projects that showcase my skills and
              experience.
            </p>
          </AnimatedSection>

          <div
            className="w-full max-w-5xl grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            style={{ marginBottom: "1.5rem" }}
          >
            {[
              {
                title: "Contact Organizer API",
                description:
                  "Backend API for secure contact management with user authentication",
                image: "/work-1.png",
                link: "https://github.com/zhangandrew2/ContactOrganizer"
              },
              {
                title: "Wordle Web Game",
                description: "Interactive game of Wordle with modern UI/UX",
                image: "/work-2.png",
                link: "https://github.com/ArvinDing/Ranked-Wordle"
              },
              {
                title: "B-Link Social Media App",
                description:
                  "Twitter-like social media platform for UCLA community",
                image: "/work-3.png",
                link: "https://github.com/illiashkirko/CS35LProject"
              }
            ].map((project, index) => (
              <AnimatedSection
                key={project.title}
                delay={index * 0.1}
                className="group"
              >
                <div className="card overflow-hidden h-full">
                  <div className="relative w-full h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div
                    style={{
                      paddingLeft: "2.5rem",
                      paddingRight: "2.5rem",
                      paddingTop: "1.5rem",
                      paddingBottom: "1.5rem"
                    }}
                  >
                    <h3
                      className="text-lg font-medium"
                      style={{ marginBottom: "1rem" }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-muted text-sm leading-relaxed"
                      style={{ marginBottom: "1.5rem" }}
                    >
                      {project.description}
                    </p>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-accent hover:text-primary-hover transition-colors"
                    >
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center" style={{ marginTop: "0" }}>
            <Link
              href="/portfolio"
              className="btn-primary inline-flex items-center gap-2"
            >
              View All Projects
              <ExternalLink className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding-xl section-alt">
        <div className="container-custom flex justify-center">
          <AnimatedSection className="text-center max-w-2xl">
            <h2 style={{ marginBottom: "2rem" }}>
              Ready to Work <span className="text-accent">Together?</span>
            </h2>

            <p
              className="text-muted text-lg leading-relaxed"
              style={{ marginBottom: "2.5rem" }}
            >
              I&apos;m always excited to take on new challenges and collaborate
              on innovative projects. Let&apos;s create something amazing
              together!
            </p>

            <Link href="/contact" className="btn-primary">
              Get In Touch
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
