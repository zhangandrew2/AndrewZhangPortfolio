"use client";

import Link from "next/link";
import { Github, Linkedin, Facebook, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      href: "https://linkedin.com/in/zhangandrew2",
      icon: Linkedin,
      label: "LinkedIn"
    },
    {
      href: "https://github.com/zhangandrew2",
      icon: Github,
      label: "GitHub"
    },
    {
      href: "https://facebook.com/zhangandrew03",
      icon: Facebook,
      label: "Facebook"
    },
    {
      href: "mailto:zhangandrew2@gmail.com",
      icon: Mail,
      label: "Email"
    },
    {
      href: "tel:+19495298128",
      icon: Phone,
      label: "Phone"
    }
  ];

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" }
  ];

  return (
    <footer className="bg-background-secondary border-t border-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="inline-block text-lg font-medium text-foreground mb-4"
            >
              Andrew Zhang
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Founding Engineer @ Hemut (YC X25)
              <br></br>Software Engineer & Full-Stack Developer
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className="text-sm font-medium mb-4">Quick Links</h4>
            <nav
              className="inline-grid grid-cols-2"
              style={{ columnGap: "1rem", rowGap: "0.5rem" }}
            >
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted hover:text-foreground transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/AndrewZhang2025Resume.pdf"
                download
                className="text-muted hover:text-foreground transition-colors text-sm"
              >
                Resume
              </a>
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="text-center md:text-right">
            <h4 className="text-sm font-medium mb-6">Connect</h4>

            <div className="flex justify-center md:justify-end gap-4 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border border-border text-muted hover:text-foreground hover:border-muted transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <div className="text-sm text-muted space-y-1">
              <p>zhangandrew2@gmail.com</p>
              <p>(949) 529-8128</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-muted">
            © {currentYear} Andrew Zhang. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
