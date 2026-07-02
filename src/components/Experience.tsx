"use client";

import { motion } from "framer-motion";
import { Dumbbell, Calendar, Users, Award } from "lucide-react";

interface TimelineItem {
  id: number;
  role: string;
  organization: string;
  dates: string;
  icon: React.ReactNode;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
}

export default function Experience() {
  const experiences: TimelineItem[] = [
    {
      id: 1,
      role: "Part-Time Gym Instructor & Trainer",
      organization: "Local Fitness Center (Margao, Goa)",
      dates: "June 2024 - Present",
      icon: <Dumbbell className="w-5 h-5 text-accent" />,
      responsibilities: [
        "Instruct clients on safe posture, alignment, and physical health exercises.",
        "Assess fitness levels and formulate custom wellness guides.",
        "Demonstrate standard operation of weights, resistance machines, and core training gear."
      ],
      achievements: [
        "Enhanced member retention by 15% through motivating, personalized advice.",
        "Supervised and logged workout schedules for over 35 active gym patrons."
      ],
      skills: ["Fitness coaching", "Client Communication", "Motivation", "Scheduling"]
    },
    {
      id: 2,
      role: "Event & Crowd Coordinator",
      organization: "Freelance Services (Various Venues, Goa)",
      dates: "December 2022 - Present (Project Basis)",
      icon: <Users className="w-5 h-5 text-primary" />,
      responsibilities: [
        "Coordinate with team members to monitor event checkpoints and access zones.",
        "Assist in logistics organization, equipment setup, and schedule management.",
        "Address client queries and ensure safe transitions for crowds in crowded venues."
      ],
      achievements: [
        "Co-managed crowd control operations for local community events with 1,000+ attendees.",
        "Lauded by event organizers for outstanding teamwork, prompt responses, and crowd stability."
      ],
      skills: ["Logistics", "Crowd Control", "Rapid Problem Solving", "Teamwork"]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-card/45 relative border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest text-primary dark:text-accent font-bold"
          >
            Employment
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-foreground"
          >
            Work History & Key Roles
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-stretch">
                  {/* Outer Wrapper for alignment */}
                  <div className={`w-full md:w-1/2 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:order-last"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6 }}
                      className="p-6 rounded-3xl border border-border bg-card shadow-sm hover:shadow-md hover:border-primary/30 dark:hover:border-accent/30 transition-all space-y-4"
                    >
                      {/* Dates and Organization */}
                      <div className={`flex flex-col ${isEven ? "md:items-end" : "md:items-start"}`}>
                        <span className="text-xs font-bold text-primary dark:text-accent flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 inline mr-1" />
                          <span>{exp.dates}</span>
                        </span>
                        <h4 className="text-xl font-bold text-foreground mt-1.5">{exp.role}</h4>
                        <p className="text-sm font-semibold text-muted-foreground">{exp.organization}</p>
                      </div>

                      {/* Responsibilities list */}
                      <div className={`text-sm text-muted-foreground space-y-2 font-sans ${isEven ? "md:text-right" : "text-left"}`}>
                        <p className="font-semibold text-foreground text-xs uppercase tracking-wider">Duties & Scope</p>
                        <ul className="space-y-1.5 list-none">
                          {exp.responsibilities.map((resp, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Achievements list */}
                      <div className={`text-sm text-muted-foreground space-y-2 font-sans ${isEven ? "md:text-right" : "text-left"}`}>
                        <span className="inline-flex items-center text-xs font-bold text-foreground uppercase tracking-wider">
                          <Award className="w-3.5 h-3.5 text-secondary mr-1" /> Key Achievements
                        </span>
                        <ul className="space-y-1 list-none">
                          {exp.achievements.map((ach, idx) => (
                            <li key={idx} className="italic text-foreground/90 leading-relaxed">
                              &quot;{ach}&quot;
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech/Skill Badges */}
                      <div className={`flex flex-wrap gap-1.5 pt-2 ${isEven ? "md:justify-end" : "justify-start"}`}>
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-border bg-muted text-muted-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Circle Indicator Icon in Center Line */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-9 h-9 rounded-full bg-card border-2 border-primary dark:border-accent flex items-center justify-center -translate-x-1/2 z-20 shadow-md">
                    {exp.icon}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
