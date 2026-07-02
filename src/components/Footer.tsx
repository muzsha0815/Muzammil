"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="py-12 bg-background border-t border-border mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Copy */}
          <div className="text-center md:text-left space-y-1">
            <h4 className="text-sm font-bold text-foreground">Muzammil Shaikh</h4>
            <p className="text-xs text-muted-foreground font-sans">
              © {currentYear} Muzammil Shaikh. All Rights Reserved.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-muted-foreground">
            {["hero", "about", "skills", "experience", "projects", "education", "contact"].map((id) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="hover:text-foreground cursor-pointer transition-colors uppercase tracking-wider text-[10px]"
              >
                {id === "hero" ? "Home" : id}
              </button>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            <a
              href="tel:+919637336447"
              className="p-2.5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:scale-105 transition-all shadow-sm flex items-center justify-center"
              aria-label="Call Muzammil"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href="mailto:ms7333326@gmail.com"
              className="p-2.5 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:scale-105 transition-all shadow-sm flex items-center justify-center"
              aria-label="Email Muzammil"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-primary text-primary-foreground border border-primary-foreground/10 hover:bg-primary/90 transition-all hover:scale-110 active:scale-95 shadow-xl flex items-center justify-center cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
