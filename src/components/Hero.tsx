"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Code, Palette, Dumbbell, Calendar, ArrowDown } from "lucide-react";

const roles = ["Web Designer", "Software Developer", "Python Developer", "Fitness Trainer"];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 55;
  const delayBetweenRoles = 2200;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = roles[currentRoleIndex];

    if (!isDeleting) {
      if (currentText.length < fullText.length) {
        timer = setTimeout(() => {
          setCurrentText(fullText.substring(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => setIsDeleting(true), delayBetweenRoles);
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullText.substring(0, currentText.length - 1));
        }, deletingSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, deletingSpeed);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const handleDownloadCv = () => {
    // Keep the portfolio self-contained until a designed PDF resume is added.
    const cvContent = `
MUZAMMIL SHAIKH
Mobile: +91 9637336447 | Email: ms7333326@gmail.com
Location: Margao, Goa, India

PROFESSIONAL SUMMARY
Motivated developer and website designer based in Goa. Combines programming logic with creative website layout styling to construct responsive, high-performing frontend web environments. Highly effective collaborator, event coordinator, and fitness instructor.

ACADEMICS
- Goa University | VVM’s Shree Damodar College of Commerce & Economics (Degree in Progress, Expected 2027)
- RMS Higher Secondary School | HSSC Commerce (Passed 2024)
- Loyola High School | SSC (Passed 2022)

TECHNICAL SKILLS
- Programming: Python, C, Java, JavaScript
- Web Development: HTML5, CSS3, Tailwind CSS, Responsive Web Design
- Productivity: MS Word, PowerPoint
- Professional: Business Communication, Crowd Management, Event Organization, Teamwork

WORK EXPERIENCE
- Part-Time GYM Trainer & Fitness Coach (Current)
- Freelance Event & Crowd Coordinator (Various Events, Margao)
    `;
    const blob = new Blob([cvContent.trim()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Muzammil_Shaikh_CV.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background"
    >
      {/* Premium Animated Ambient Gradients in Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 45, -30, 0],
            y: [0, -70, 50, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-5%] left-[-5%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] rounded-full bg-primary/10 dark:bg-primary/20 blur-[90px] sm:blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -50, 40, 0],
            y: [0, 60, -40, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] rounded-full bg-secondary/15 dark:bg-secondary/25 blur-[90px] sm:blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, 30, -35, 0],
            y: [0, 50, 60, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[45%] left-[25%] w-[220px] sm:w-[350px] h-[220px] sm:h-[350px] rounded-full bg-accent/10 dark:bg-accent/15 blur-[70px] sm:blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Side: Professional pitch */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex self-center lg:self-start items-center space-x-2 px-3.5 py-1.5 rounded-full border border-primary/20 dark:border-accent/20 bg-primary/5 dark:bg-accent/5 text-primary dark:text-accent text-xs font-semibold tracking-wider uppercase"
          >
            <span>Welcome to my professional space</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black font-sans leading-none tracking-tight text-foreground"
            >
              Hi, I&apos;m <span className="gradient-text">Muzammil Shaikh</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl sm:text-2xl md:text-3xl font-bold font-sans text-muted-foreground flex items-center justify-center lg:justify-start h-10"
            >
              <span>A&nbsp;</span>
              <span className="text-primary dark:text-accent underline decoration-2 decoration-secondary underline-offset-4">
                {currentText}
              </span>
              <span className="animate-[pulse_1s_infinite] ml-1">|</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            I intend to be part of a progressive organization where I can leverage my programming 
            skills (Python, Java, C) and web design expertise. I bridge the gap between creative visual layouts 
            and logical implementation, bringing digital concepts to life.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={() => handleScrollTo("projects")}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center space-x-2 transition-all hover:bg-primary/95 hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer shadow-lg shadow-primary/25 dark:shadow-none"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleDownloadCv}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-border bg-card text-foreground font-semibold flex items-center justify-center space-x-2 transition-all hover:bg-muted hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </button>

            <button
              onClick={() => handleScrollTo("contact")}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-primary/25 dark:border-accent/25 text-primary dark:text-accent font-semibold flex items-center justify-center space-x-2 transition-all hover:bg-primary/5 dark:hover:bg-accent/5 hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </div>

        {/* Right Side: Animated Photo Avatar / Creative Placeholder */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80"
          >
            {/* Visual Halo / Rotating Gradient Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-primary via-secondary to-accent opacity-75 blur-md"
            />

            {/* Inner Border Card */}
            <div className="absolute inset-2 rounded-[2.2rem] bg-background border border-border overflow-hidden flex flex-col items-center justify-center shadow-2xl z-10 glass-panel">
              {/* Profile Image/Avatar styling */}
              <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-primary/25 to-secondary/25 border-2 border-border flex items-center justify-center shadow-inner mb-4 overflow-hidden">
                <span className="text-3xl font-black text-primary dark:text-accent">MS</span>
              </div>
              <h3 className="text-lg font-bold text-foreground">Muzammil Shaikh</h3>
              <p className="text-xs text-muted-foreground tracking-wide font-medium mt-0.5">Goa, India</p>

              <div className="flex gap-2 mt-4 px-4 flex-wrap justify-center">
                <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary dark:text-accent rounded-full font-bold">Tech</span>
                <span className="text-[10px] px-2 py-0.5 bg-secondary/10 text-secondary dark:text-secondary-foreground rounded-full font-bold">Design</span>
                <span className="text-[10px] px-2 py-0.5 bg-accent/10 text-accent-foreground dark:text-accent rounded-full font-bold">Fitness</span>
              </div>
            </div>

            {/* Floating Badges around the avatar card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-12 h-12 bg-card border border-border shadow-lg rounded-2xl flex items-center justify-center z-20 cursor-default"
              title="Web Design"
            >
              <Palette className="w-5 h-5 text-secondary" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-6 -left-6 w-12 h-12 bg-card border border-border shadow-lg rounded-2xl flex items-center justify-center z-20 cursor-default"
              title="Software Developer"
            >
              <Code className="w-5 h-5 text-primary" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 right-10 w-12 h-12 bg-card border border-border shadow-lg rounded-2xl flex items-center justify-center z-20 cursor-default"
              title="Gym Trainer"
            >
              <Dumbbell className="w-5 h-5 text-accent" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute top-16 -left-6 w-12 h-12 bg-card border border-border shadow-lg rounded-2xl flex items-center justify-center z-20 cursor-default"
              title="Event Management"
            >
              <Calendar className="w-5 h-5 text-emerald-500" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Bottom Arrow indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer pointer-events-none z-10">
        <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80 mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  );
}
