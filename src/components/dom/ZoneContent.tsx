"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Facebook,
  ExternalLink,
  Code,
  Server,
  Database,
  Calendar,
  MapPin,
  Award,
  Mail,
  Phone,
  MapPin as MapPinIcon,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

import { bio, stats } from "@/data/bio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experiences } from "@/data/experience";
import { education } from "@/data/education";
import { contactInfo, socialLinks, faqs, resumePath } from "@/data/contact";

// Map skill categories to icons
const skillIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Frontend: Code,
  Backend: Server,
  Languages: Code,
  "Database Systems": Database,
};

// Map social link icon strings to actual icon components
const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: Linkedin,
  github: Github,
  facebook: Facebook,
};

// Map contact label to icon components
const contactIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Email: Mail,
  Phone: Phone,
  Location: MapPinIcon,
};

export default function ZoneContent() {
  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Form submitted:", formData);

      setFormStatus("success");
      setStatusMessage(
        "Thank you for your message! I'll get back to you soon."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setFormStatus("error");
      setStatusMessage("Something went wrong. Please try again.");
    }

    setTimeout(() => {
      setFormStatus("idle");
      setStatusMessage("");
    }, 5000);
  };

  // Hero animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  const scrollToProjects = () => {
    document
      .querySelector('[data-zone="projects"]')
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section data-zone="hero" className="relative min-h-screen flex items-center justify-center">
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
                  alt={bio.name}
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
              {bio.tagline}
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-semibold"
              style={{ marginBottom: "1.5rem" }}
            >
              Hi, I&apos;m <span className="text-accent">{bio.name}</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted"
              style={{ marginBottom: "2.5rem" }}
            >
              {bio.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              style={{ marginBottom: "2.5rem" }}
            >
              <button
                onClick={scrollToProjects}
                className="btn-primary flex items-center gap-2"
              >
                View My Work
                <ExternalLink className="w-4 h-4" />
              </button>
              <a
                href={resumePath}
                download
                className="btn-outline flex items-center gap-2"
              >
                Download CV
                <Download className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center gap-4"
              style={{ marginBottom: "2rem" }}
            >
              {socialLinks.map((social) => {
                const IconComponent = socialIconMap[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg border border-border text-muted hover:text-foreground hover:border-muted transition-colors"
                  >
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                  </a>
                );
              })}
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

      {/* ===== ABOUT SECTION (hero zone, continued) ===== */}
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
              {bio.fullBio}
            </p>
          </AnimatedSection>

          <div className="w-full max-w-4xl grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={0.1 * index}>
                <div
                  className="card text-center h-full"
                  style={{
                    paddingLeft: "2.5rem",
                    paddingRight: "2.5rem",
                    paddingTop: "2rem",
                    paddingBottom: "2rem",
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

      {/* ===== PROJECTS SECTION ===== */}
      <section data-zone="projects" className="section-padding-xl">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection
            className="text-center max-w-2xl"
            style={{ marginBottom: "0" }}
          >
            <p
              className="text-muted text-sm uppercase tracking-widest"
              style={{ marginBottom: "1.5rem" }}
            >
              My Work
            </p>
            <h2 style={{ marginBottom: "2rem" }}>
              My <span className="text-accent">Portfolio</span>
            </h2>
            <p
              className="text-muted text-lg leading-relaxed"
              style={{ marginBottom: "1.5rem" }}
            >
              Here&apos;s a collection of projects I&apos;ve worked on,
              showcasing my skills in full-stack development, API design, mobile
              applications, and more.
            </p>
          </AnimatedSection>

          <div className="w-full max-w-5xl grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const ProjectIcon =
                project.category === "Backend"
                  ? Server
                  : project.category === "Full-Stack"
                    ? Database
                    : Code;

              return (
                <AnimatedSection
                  key={project.id}
                  delay={index * 0.1}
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
                            paddingBottom: "0.5rem",
                          }}
                        >
                          <ProjectIcon className="w-4 h-4 text-accent" />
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
                        paddingBottom: "1.5rem",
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
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section data-zone="skills" className="section-padding-xl section-alt">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection
            className="text-center max-w-2xl"
            style={{ marginBottom: "3rem" }}
          >
            <h2 style={{ marginBottom: "1rem" }}>
              Technical <span className="text-accent">Skills</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Technologies and tools I work with across the full stack.
            </p>
          </AnimatedSection>

          <div className="w-full max-w-3xl grid sm:grid-cols-2 gap-8">
            {skills.map((skill, index) => {
              const SkillIcon = skillIconMap[skill.category] || Code;
              return (
                <AnimatedSection key={skill.category} delay={index * 0.1}>
                  <motion.div
                    className="rounded-xl border border-border"
                    style={{ padding: "2rem" }}
                  >
                    <div
                      className="flex items-center gap-3"
                      style={{ marginBottom: "1.5rem" }}
                    >
                      <SkillIcon className="w-5 h-5 text-accent" />
                      <h3 className="text-base font-medium">
                        {skill.category}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {skill.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-sm text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE SECTION ===== */}
      <section data-zone="experience" className="section-padding-xl">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection
            className="text-center max-w-2xl"
            style={{ marginBottom: "3rem" }}
          >
            <h2 style={{ marginBottom: "1rem" }}>
              Work <span className="text-accent">Experience</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              My professional journey in the tech industry.
            </p>
          </AnimatedSection>

          <div className="w-full max-w-4xl">
            <div className="relative" style={{ paddingLeft: "2rem" }}>
              {/* Timeline Line */}
              <div
                style={{
                  position: "absolute",
                  left: "1rem",
                  top: 0,
                  bottom: 0,
                  width: "2px",
                  backgroundColor: "#3b82f6",
                  opacity: 0.3,
                }}
              />

              {/* Experience Items */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "3rem",
                }}
              >
                {experiences.map((exp, index) => (
                  <AnimatedSection
                    key={exp.company}
                    delay={index * 0.1}
                    direction="left"
                  >
                    <div
                      className="relative"
                      style={{ paddingLeft: "2rem" }}
                    >
                      {/* Timeline Dot */}
                      <div
                        style={{
                          position: "absolute",
                          left: "0.5rem",
                          top: "0.5rem",
                          width: "12px",
                          height: "12px",
                          backgroundColor: "#3b82f6",
                          borderRadius: "50%",
                          border: "4px solid #000000",
                        }}
                      />

                      {/* Content */}
                      <div>
                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-accent mb-1">
                              {exp.company}
                            </h3>
                            <h4 className="text-base text-foreground font-medium">
                              {exp.position}
                            </h4>
                          </div>
                          <div className="flex flex-col gap-1.5 text-sm text-muted md:text-right">
                            <div className="flex items-center gap-2 md:justify-end">
                              <Calendar className="w-4 h-4" />
                              <span>{exp.period}</span>
                            </div>
                            <div className="flex items-center gap-2 md:justify-end">
                              <MapPin className="w-4 h-4" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <ul className="space-y-3">
                          {exp.description.map((desc, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-muted text-sm leading-relaxed"
                            >
                              <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EDUCATION SECTION (experience zone, continued) ===== */}
      <section className="section-padding-xl section-alt">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection
            className="text-center max-w-2xl"
            style={{ marginBottom: "3rem" }}
          >
            <h2 style={{ marginBottom: "1rem" }}>
              <span className="text-accent">Education</span>
            </h2>
          </AnimatedSection>

          <div className="w-full max-w-3xl">
            <AnimatedSection>
              <div
                className="rounded-xl border border-border"
                style={{ padding: "3rem" }}
              >
                {/* Header */}
                <div
                  className="text-center pb-8 border-b border-border"
                  style={{ marginBottom: "2.5rem" }}
                >
                  <h3
                    className="text-xl font-medium text-accent"
                    style={{ marginBottom: "0.75rem" }}
                  >
                    {education.school}
                  </h3>
                  <h4
                    className="text-lg text-foreground"
                    style={{ marginBottom: "1.5rem" }}
                  >
                    {education.degree}
                  </h4>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{education.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{education.location}</span>
                    </div>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-12">
                  {/* Courses */}
                  <div>
                    <h5
                      className="text-base font-medium flex items-center gap-3"
                      style={{ marginBottom: "1.5rem" }}
                    >
                      <Code className="w-5 h-5 text-accent" />
                      Relevant Courses
                    </h5>
                    <ul className="space-y-4">
                      {education.courses.map((course) => (
                        <li
                          key={course}
                          className="flex items-center gap-3 text-sm text-muted"
                        >
                          <div className="w-1.5 h-1.5 bg-border rounded-full" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h5
                      className="text-base font-medium flex items-center gap-3"
                      style={{ marginBottom: "1.5rem" }}
                    >
                      <Award className="w-5 h-5 text-accent" />
                      Achievements
                    </h5>
                    <ul className="space-y-4">
                      {education.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex items-center gap-3 text-sm text-muted"
                        >
                          <div className="w-1.5 h-1.5 bg-border rounded-full" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section data-zone="contact" className="section-padding-xl">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection className="text-center max-w-2xl" style={{ marginBottom: "3rem" }}>
            <p
              className="text-muted text-sm uppercase tracking-widest"
              style={{ marginBottom: "1.5rem" }}
            >
              Get In Touch
            </p>
            <h2 style={{ marginBottom: "2rem" }}>
              Let&apos;s <span className="text-accent">Connect</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              I&apos;m always excited to connect with fellow developers,
              potential collaborators, and anyone interested in discussing
              technology, opportunities, or innovative projects.
            </p>
          </AnimatedSection>

          <div className="w-full max-w-4xl grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Information */}
            <AnimatedSection direction="left" className="lg:col-span-2">
              <h2 className="text-xl font-medium mb-10">Contact Info</h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  marginBottom: "3rem",
                }}
              >
                {contactInfo.map((info, index) => {
                  const InfoIcon = contactIconMap[info.label] || Mail;
                  return (
                    <AnimatedSection
                      key={info.label}
                      delay={index * 0.1}
                      direction="left"
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                        }}
                      >
                        <div
                          style={{
                            padding: "0.75rem",
                            backgroundColor: "rgba(59, 130, 246, 0.1)",
                            borderRadius: "0.5rem",
                          }}
                        >
                          <InfoIcon className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p
                            className="text-xs text-muted uppercase tracking-wider"
                            style={{ marginBottom: "0.25rem" }}
                          >
                            {info.label}
                          </p>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-foreground hover:text-accent transition-colors text-sm"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-foreground text-sm">
                              {info.value}
                            </p>
                          )}
                        </div>
                      </div>
                    </AnimatedSection>
                  );
                })}
              </div>

              {/* Social Links */}
              <div style={{ marginBottom: "3rem" }}>
                <h3
                  className="text-sm font-medium"
                  style={{ marginBottom: "1rem" }}
                >
                  Follow Me
                </h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => {
                    const SocialIcon = socialIconMap[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-accent transition-colors"
                        title={social.label}
                        style={{ padding: "0.5rem" }}
                      >
                        {SocialIcon && <SocialIcon className="w-5 h-5" />}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Resume Download */}
              <a
                href={resumePath}
                download
                className="btn-outline inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection direction="right" className="lg:col-span-3">
              <div>
                <h2
                  className="text-xl font-medium"
                  style={{ marginBottom: "1.5rem" }}
                >
                  Send a Message
                </h2>

                {/* Status Message */}
                {statusMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center gap-3 p-4 rounded-lg text-sm ${
                      formStatus === "success"
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}
                    style={{ marginBottom: "1rem" }}
                  >
                    {formStatus === "success" ? (
                      <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span>{statusMessage}</span>
                  </motion.div>
                )}

                <form
                  onSubmit={handleSubmit}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <div
                    className="grid md:grid-cols-2"
                    style={{ gap: "1.5rem" }}
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm"
                        style={{ marginBottom: "0.75rem" }}
                      >
                        Name <span className="text-accent">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full text-sm transition-all"
                        placeholder="Your Name"
                        style={{
                          padding: "0.875rem 1rem",
                          backgroundColor: "rgba(0, 0, 0, 0.3)",
                          border: "none",
                          borderRadius: "0.5rem",
                          boxShadow:
                            "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm"
                        style={{ marginBottom: "0.75rem" }}
                      >
                        Email <span className="text-accent">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full text-sm transition-all"
                        placeholder="your.email@example.com"
                        style={{
                          padding: "0.875rem 1rem",
                          backgroundColor: "rgba(0, 0, 0, 0.3)",
                          border: "none",
                          borderRadius: "0.5rem",
                          boxShadow:
                            "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm"
                      style={{ marginBottom: "0.75rem" }}
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full text-sm transition-all"
                      placeholder="What's this about?"
                      style={{
                        padding: "0.875rem 1rem",
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                        border: "none",
                        borderRadius: "0.5rem",
                        boxShadow:
                          "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm"
                      style={{ marginBottom: "0.75rem" }}
                    >
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full text-sm resize-none transition-all"
                      placeholder="Tell me about your project, idea, or just say hello!"
                      style={{
                        padding: "0.875rem 1rem",
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                        border: "none",
                        borderRadius: "0.5rem",
                        boxShadow:
                          "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === "loading"}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                    style={{ marginTop: "0.5rem" }}
                  >
                    {formStatus === "loading" ? (
                      <>
                        <div className="loading-spinner" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION (contact zone, continued) ===== */}
      <section className="section-padding-xl section-alt">
        <div className="container-custom flex flex-col items-center">
          <AnimatedSection className="text-center max-w-2xl mb-20">
            <h2 style={{ marginBottom: "2rem" }}>
              Frequently Asked <span className="text-accent">Questions</span>
            </h2>
            <p className="text-muted leading-relaxed">
              Here are some common questions I receive. Feel free to reach out
              if you have any others!
            </p>
          </AnimatedSection>

          <div
            className="w-full max-w-3xl"
            style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}
          >
            {faqs.map((faq, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                style={{
                  borderLeft: "3px solid #3b82f6",
                  paddingLeft: "2rem",
                  paddingTop: "0.5rem",
                  paddingBottom: "0.5rem",
                }}
              >
                <h3
                  className="text-lg font-medium text-accent"
                  style={{ marginBottom: "0.75rem" }}
                >
                  {faq.question}
                </h3>
                <p className="text-muted leading-relaxed">{faq.answer}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
