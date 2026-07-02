"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, PenTool, Briefcase, FileSpreadsheet } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // 0 to 100
}

interface SkillCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("languages");

  const categories: SkillCategory[] = [
    {
      id: "languages",
      label: "Languages",
      icon: <Code2 className="w-4 h-4" />,
      skills: [
        { name: "Python", level: 85 },
        { name: "Java", level: 75 },
        { name: "C Language", level: 80 },
        { name: "JavaScript", level: 70 },
      ],
    },
    {
      id: "web-design",
      label: "Web & Design",
      icon: <PenTool className="w-4 h-4" />,
      skills: [
        { name: "Website Designing", level: 90 },
        { name: "HTML5 / CSS3", level: 88 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Responsive UI layouts", level: 90 },
      ],
    },
    {
      id: "productivity",
      label: "Office Tools",
      icon: <FileSpreadsheet className="w-4 h-4" />,
      skills: [
        { name: "MS Word", level: 90 },
        { name: "PowerPoint", level: 85 },
        { name: "Excel & Data entry", level: 70 },
      ],
    },
    {
      id: "professional",
      label: "Soft Skills",
      icon: <Briefcase className="w-4 h-4" />,
      skills: [
        { name: "Teamwork & Collaboration", level: 95 },
        { name: "Business Communication", level: 85 },
        { name: "Event Management", level: 90 },
        { name: "Crowd Organization", level: 88 },
        { name: "Gym Instruction", level: 90 },
      ],
    },
  ];

  const currentCategory = categories.find((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest text-primary dark:text-accent font-bold"
          >
            My Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-foreground"
          >
            Skills Matrix & Capabilities
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`relative px-5 py-3 rounded-xl text-sm font-semibold flex items-center space-x-2 transition-all cursor-pointer border ${
                activeTab === category.id
                  ? "border-primary/20 text-primary dark:text-accent font-bold shadow-sm"
                  : "border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {category.icon}
              <span>{category.label}</span>
              {activeTab === category.id && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 bg-primary/5 dark:bg-accent/5 rounded-xl -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Skill Bars Panel */}
        <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl glass-panel min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 w-full"
            >
              {currentCategory?.skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-primary dark:text-accent">{skill.level}%</span>
                  </div>
                  
                  {/* Progress Container */}
                  <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden border border-border/20">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Visual Badge Showcase (Bottom Callout) */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto mt-12">
          <span className="text-xs uppercase font-bold text-muted-foreground mr-2">Featured Badges:</span>
          {["Problem Solving", "C/Python/Java", "Web Layouts", "Client Motivation", "Leadership", "Logistics"].map((badge) => (
            <span
              key={badge}
              className="px-3 py-1 rounded-full text-xs font-semibold border border-border bg-card text-muted-foreground cursor-default transition-all hover:border-primary hover:text-primary dark:hover:border-accent dark:hover:text-accent"
            >
              {badge}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
