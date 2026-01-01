"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Code,
  Server,
  Database,
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  Award
} from "lucide-react";

export default function About() {
  const [activeTab, setActiveTab] = useState("skills");

  const tabs = [
    { id: "skills", label: "Skills", icon: Code },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap }
  ];

  const skills = [
    {
      category: "Frontend",
      icon: Code,
      technologies: [
        "HTML/CSS",
        "JavaScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "TypeScript"
      ]
    },
    {
      category: "Backend",
      icon: Server,
      technologies: ["Node.js", "Express.js", "Django", "FastAPI", "REST APIs"]
    },
    {
      category: "Languages",
      icon: Code,
      technologies: [
        "C++",
        "C",
        "Python",
        "Java",
        "Swift",
        "JavaScript",
        "TypeScript"
      ]
    },
    {
      category: "Database Systems",
      icon: Database,
      technologies: [
        "MongoDB",
        "SQL",
        "PostgreSQL",
        "Firebase",
        "Redis",
        "MySQL"
      ]
    }
  ];

  const experiences = [
    {
      company: "Hemut (YC X25)",
      position: "Founding Engineer",
      period: "July 2025 - Present",
      location: "Rockford, IL",
      description: [
        "Building AWS-hosted micro-services (FastAPI + PostgreSQL back-end, Next.js front-end) that power Hemut's unified trucking management system(TMS): price quoting based off real time rates, optimized scheduling of drivers to loads, live progress tracking, accounting, and AI-driven document parsing, for carriers operating 200+ trucks across the U.S.",
        "Automated dispatcher call handling with a real-time voice agent built on Twilio, OpenAI Whisper (multilingual speech-to-text), LLM-driven orchestration, and ElevenLabs TTS, integrated with PostgreSQL, Redis, S3, and Pinecone for contextual retrieval processing 1M+ events/day, cutting dispatcher administration time by 60%",
        "Implemented a real-time load tracking system by integrating trucks' Electronic Logging Devices (ELDs) with Google Maps API for geospatial visualization and WebSockets for live location updates, enabling dispatchers and customers to monitor shipments in transit with minimal latency"
      ]
    },
    {
      company: "Tailorflow AI",
      position: "Software Engineer Intern",
      period: "2024",
      location: "Remote",
      description: [
        "Built FastAPI microservices for onboarding workflows; leveraged Redis for state management, reduced API latency by 40%",
        "Developed AI chatbot interface with shadcn/ui (dynamic checklists and progress tracking), boosted user engagement by 2x and reduced UI-related bug reports by 40%."
      ]
    },
    {
      company: "OpenQQuantify",
      position: "Software Engineer Intern",
      period: "2023",
      location: "Remote",
      description: [
        "Optimized Python ETL pipelines (Pandas, SQLAlchemy) to ingest 10M+ records from APIs, normalize datasets, and load into PostgreSQL, achieving 50% faster processing compared to legacy scripts",
        "Executed comprehensive validation suites using Jest and PyTest, ensuring 93% accuracy in LLM-processed outputs",
        "Increased data retrieval performance by 30% across 10,000+ records through PostgreSQL query optimization and indexing"
      ]
    },
    {
      company: "BruinLabs",
      position: "Lead Software Engineer",
      period: "2022-2023",
      location: "Los Angeles, CA",
      description: [
        "Built cross-platform application (React, Tailwind CSS, SwiftUI) that secured investor interest and validated product viability"
      ]
    }
  ];

  const education = {
    school: "University of California, Los Angeles (UCLA)",
    degree: "Bachelor of Science in Computer Science",
    period: "Sep 2021 - Dec 2025",
    location: "Los Angeles, CA",
    courses: [
      "Data Structures and Algorithms",
      "Programming Languages",
      "Operating Systems",
      "Computer Networks",
      "Database Systems",
      "Software Engineering",
      "Machine Learning",
      "Computer Graphics"
    ],
    achievements: [
      "Dean's Honor List",
      "Computer Science Honors Program",
      "ACM Chapter Member",
      "UCLA DevX Member"
    ]
  };

  const tabVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding-xl page-padding section-alt">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="order-2 lg:order-1"
            >
              <div className="relative w-full max-w-md mx-auto">
                <div className="aspect-square rounded-2xl overflow-hidden border border-border">
                  <Image
                    src="/user.png"
                    alt="Andrew Zhang"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="order-1 lg:order-2"
            >
              <p className="text-muted text-sm uppercase tracking-widest mb-8">
                About Me
              </p>

              <h1 className="mb-12">
                Hi, I&apos;m <span className="text-accent">Andrew</span>
              </h1>

              <div className="space-y-6 text-muted leading-relaxed">
                <p>
                  I&apos;m a Founding Engineer @ Hemut (YC X25) working with
                  real time rates, optimized scheduling of drivers to loads,
                  live progress tracking, accounting, and AI-driven document
                  parsing, for carriers operating 200+ trucks across the U.S. I
                  recently graduated from UCLA majoring in Math of Computation.
                  I have a genuine passion for solving complex problems through
                  innovative software solutions. My academic journey and work
                  experience has provided me with a solid foundation in computer
                  science principles and practical software development
                  experience.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="section-padding-xl">
        <div className="container-custom flex flex-col items-center">
          {/* Section Header - Centered */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl"
            style={{ marginBottom: "3rem" }}
          >
            <h2 style={{ marginBottom: "1rem" }}>
              My <span className="text-accent">Journey</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Explore my technical skills, professional experience, and
              educational background.
            </p>
          </motion.div>

          {/* Tab Navigation - Centered */}
          <div
            className="inline-flex gap-5 bg-card-bg rounded-xl border border-border"
            style={{ marginBottom: "3rem", padding: ".5rem" }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-4 rounded-md text-base font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-white"
                    : "text-muted hover:text-foreground"
                }`}
                style={{
                  paddingLeft: "0.5rem",
                  paddingRight: "0.5rem",
                  paddingTop: "0.25rem",
                  paddingBottom: "0.25rem"
                }}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {/* Skills Tab */}
            {activeTab === "skills" && (
              <motion.div
                key="skills"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="w-full max-w-3xl"
              >
                <div className="grid sm:grid-cols-2 gap-8">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="rounded-xl border border-border"
                      style={{ padding: "2rem" }}
                    >
                      <div
                        className="flex items-center gap-3"
                        style={{ marginBottom: "1.5rem" }}
                      >
                        <skill.icon className="w-5 h-5 text-accent" />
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
                  ))}
                </div>
              </motion.div>
            )}

            {/* Experience Tab */}
            {activeTab === "experience" && (
              <motion.div
                key="experience"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="w-full max-w-4xl"
              >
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
                      opacity: 0.3
                    }}
                  />

                  {/* Experience Items */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "3rem"
                    }}
                  >
                    {experiences.map((exp, index) => (
                      <motion.div
                        key={exp.company}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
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
                            border: "4px solid #000000"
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
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Education Tab */}
            {activeTab === "education" && (
              <motion.div
                key="education"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="w-full max-w-3xl"
              >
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
