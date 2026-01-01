"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Facebook,
  Download,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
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
      [name]: value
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

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "zhangandrew2@gmail.com",
      href: "mailto:zhangandrew2@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "(949) 529-8128",
      href: "tel:+19495298128"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Los Angeles, CA",
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/zhangandrew2"
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/zhangandrew2"
    },
    {
      icon: Facebook,
      label: "Facebook",
      href: "https://facebook.com/zhangandrew03"
    }
  ];

  const faqs = [
    {
      question: "What types of projects do you work on?",
      answer:
        "I work on a wide range of projects including web applications, mobile apps, APIs, and full-stack solutions. I'm particularly interested in projects involving React, Node.js, Python, and modern web technologies."
    },
    {
      question: "How can we collaborate?",
      answer:
        "I'm open to various forms of collaboration including internships, part-time work, open source contributions, and project partnerships. Feel free to reach out through the contact form or email to discuss opportunities!"
    },
    {
      question: "What's your preferred tech stack?",
      answer:
        "I enjoy working with React/Next.js for frontend, Node.js/Express or Python/Django for backend, and various databases like MongoDB and PostgreSQL. However, I'm always eager to learn and adapt to new technologies based on project requirements."
    },
    {
      question: "Are you available for freelance work?",
      answer:
        "Unfortunately, I am currently not available for freelance work. My full time is currently dedicated to Hemut!"
    }
  ];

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
              Get In Touch
            </p>

            <h1 style={{ marginBottom: "2rem" }}>
              Let&apos;s <span className="text-accent">Connect</span>
            </h1>

            <p className="text-muted text-lg leading-relaxed">
              I&apos;m always excited to connect with fellow developers,
              potential collaborators, and anyone interested in discussing
              technology, opportunities, or innovative projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding-xl">
        <div className="container-custom flex justify-center">
          <div className="w-full max-w-4xl grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <h2 className="text-xl font-medium mb-10">Contact Info</h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  marginBottom: "3rem"
                }}
              >
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem"
                    }}
                  >
                    <div
                      style={{
                        padding: "0.75rem",
                        backgroundColor: "rgba(59, 130, 246, 0.1)",
                        borderRadius: "0.5rem"
                      }}
                    >
                      <info.icon className="w-5 h-5 text-accent" />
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
                        <p className="text-foreground text-sm">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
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
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-accent transition-colors"
                      title={social.label}
                      style={{ padding: "0.5rem" }}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Resume Download */}
              <a
                href="/AndrewZhang2025Resume.pdf"
                download
                className="btn-outline inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3"
            >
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
                    gap: "1rem"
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
                            "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)"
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
                            "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)"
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
                          "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)"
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
                          "0 2px 8px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.05)"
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding-xl section-alt">
        <div className="container-custom flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mb-20"
          >
            <h2 style={{ marginBottom: "2rem" }}>
              Frequently Asked <span className="text-accent">Questions</span>
            </h2>
            <p className="text-muted leading-relaxed">
              Here are some common questions I receive. Feel free to reach out
              if you have any others!
            </p>
          </motion.div>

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
                  paddingBottom: "0.5rem"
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
