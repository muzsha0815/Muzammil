"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Landmark, MapPin } from "lucide-react";

interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  location: string;
  dates: string;
  status?: string;
  coursework?: string[];
}

export default function Education() {
  const educationList: EducationItem[] = [
    {
      id: 1,
      degree: "Undergraduate Degree Program",
      institution: "VVM’s Shree Damodar College of Commerce and Economics",
      boardOrUniversity: "Goa University",
      location: "Margao, Goa",
      dates: "2024 - 2027 (Expected)",
      status: "In Progress",
      coursework: [
        "Business Economics & Financial Accounting",
        "Digital Technology & E-commerce Layouts",
        "Business Communication & Statistics",
        "Computer Application Concepts"
      ]
    },
    {
      id: 2,
      degree: "Higher Secondary School Certificate (HSSC - Commerce)",
      institution: "RMS Higher Secondary School",
      boardOrUniversity: "Goa Board of Secondary & Higher Secondary Education",
      location: "Margao, Goa",
      dates: "2022 - 2024",
      status: "Completed",
      coursework: [
        "Accountancy & Finance",
        "Business Studies & Management Foundations",
        "Economics & Commercial Geography",
        "Information Practice (Basics of programming)"
      ]
    },
    {
      id: 3,
      degree: "Secondary School Certificate (SSC)",
      institution: "Loyola High School",
      boardOrUniversity: "Goa Board of Secondary & Higher Secondary Education",
      location: "Margao, Goa",
      dates: "2020 - 2022",
      status: "Completed",
      coursework: [
        "General Science & Physics Foundations",
        "Mathematics & Algebra",
        "Social Sciences & History",
        "English, Hindi, and regional languages"
      ]
    }
  ];

  return (
    <section id="education" className="py-24 bg-card/45 relative border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest text-primary dark:text-accent font-bold"
          >
            Academic Details
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-foreground"
          >
            Education Timeline
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Education Timeline Cards */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          {/* Side timeline line decoration for aesthetic */}
          <div className="absolute left-6 md:left-8 top-4 bottom-4 w-0.5 bg-border hidden sm:block" />

          {educationList.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-0 sm:pl-16"
            >
              {/* Timeline dot icon decoration */}
              <div className="absolute left-3 md:left-5 top-1.5 w-6 h-6 rounded-full bg-background border border-primary dark:border-accent hidden sm:flex items-center justify-center -translate-x-1/2 z-10">
                <GraduationCap className="w-3.5 h-3.5 text-primary dark:text-accent" />
              </div>

              {/* Card Container */}
              <div className="p-6 rounded-3xl border border-border bg-card shadow-sm hover:shadow-md hover:border-primary/20 dark:hover:border-accent/20 transition-all grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Degree Info */}
                <div className="md:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-xl font-bold text-foreground">{edu.degree}</h4>
                    {edu.status && (
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        edu.status === "In Progress"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
                      }`}>
                        {edu.status}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5 text-sm text-muted-foreground font-sans">
                    <p className="font-bold text-foreground flex items-center">
                      <Landmark className="w-4 h-4 mr-1.5 text-secondary shrink-0" />
                      <span>{edu.institution}</span>
                    </p>
                    <p className="flex items-center text-xs">
                      <span className="font-semibold">{edu.boardOrUniversity}</span>
                    </p>
                    <p className="flex items-center text-xs">
                      <MapPin className="w-3.5 h-3.5 mr-1.5 text-muted-foreground shrink-0" />
                      <span>{edu.location}</span>
                    </p>
                  </div>

                  {/* Coursework lists */}
                  {edu.coursework && (
                    <div className="pt-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-foreground mb-1.5">Key Focus Areas:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-sans text-muted-foreground">
                        {edu.coursework.map((course, idx) => (
                          <div key={idx} className="flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/60 dark:bg-accent/60 shrink-0" />
                            <span>{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Date Side */}
                <div className="md:col-span-4 flex md:justify-end items-center">
                  <span className="inline-flex items-center text-xs font-bold text-primary dark:text-accent bg-primary/5 dark:bg-accent/5 px-3 py-1.5 rounded-xl border border-primary/10 dark:border-accent/10">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                    <span>{edu.dates}</span>
                  </span>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
