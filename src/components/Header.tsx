"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useZoneStore } from "@/store/useZoneStore";
import type { ZoneId } from "@/store/useZoneStore";
import { zones } from "@/data/zones";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeZone = useZoneStore((s) => s.activeZone);
  const setActiveZone = useZoneStore((s) => s.setActiveZone);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = zones.map((zone) => ({
    zoneId: zone.id,
    label: zone.label,
  }));

  const handleNavClick = (zoneId: ZoneId) => {
    setActiveZone(zoneId);
    setIsMobileMenuOpen(false);

    if (zoneId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document
        .querySelector(`[data-zone="${zoneId}"]`)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogoClick = () => {
    setActiveZone("hero");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="text-lg font-medium text-foreground hover:text-accent transition-colors"
          >
            Andrew Zhang
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.zoneId}
                onClick={() => handleNavClick(item.zoneId)}
                className={`text-sm transition-colors ${
                  activeZone === item.zoneId
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-muted hover:text-foreground transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="container-custom py-4">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.zoneId}
                    onClick={() => handleNavClick(item.zoneId)}
                    className={`py-3 px-4 rounded-lg text-sm transition-colors text-left ${
                      activeZone === item.zoneId
                        ? "text-accent bg-card-bg"
                        : "text-muted hover:text-foreground hover:bg-card-bg"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
