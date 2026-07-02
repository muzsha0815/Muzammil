"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, Dumbbell, Code, CheckCircle, Flame, Layers } from "lucide-react";
import { GithubIcon } from "@/components/icons";

interface ProjectItem {
  id: number;
  title: string;
  category: "Python" | "Frontend" | "Java" | "Design";
  description: string;
  tech: string[];
  features: string[];
  challenges: string;
  githubUrl: string;
  demoUrl: string;
  icon: React.ReactNode;
  gradient: string;
}

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const categories = ["All", "Python", "Frontend", "Java", "Design"];

  const projects: ProjectItem[] = [
    {
      id: 1,
      title: "FitFlow - Fitness Tracker",
      category: "Python",
      description: "A Python-based dashboard for coaches and clients to track workouts, log daily metrics, and generate customized exercises.",
      tech: ["Python", "Flask", "SQLite", "Chart.js", "HTML5", "CSS3"],
      features: [
        "Workout routine generator based on goal weights.",
        "Interactive line charts visualizing progress logs over time.",
        "Responsive, easy-to-use client intake form."
      ],
      challenges: "Optimizing the database query layer to load and render historical analytics quickly without client latency.",
      githubUrl: "https://github.com/muzammil-shaikh/fitflow-tracker",
      demoUrl: "#",
      icon: <Dumbbell className="w-8 h-8 text-white" />,
      gradient: "from-blue-600 to-cyan-500"
    },
    {
      id: 2,
      title: "NovaDesign - Creative Agency Page",
      category: "Design",
      description: "A premium glassmorphic concept website for design agencies featuring smooth floating layouts, scroll animations, and CSS filters.",
      tech: ["React", "Tailwind CSS", "Framer Motion", "TypeScript"],
      features: [
        "Interactive fluid floating backgrounds.",
        "Dark / Light theme toggles with smooth state shifts.",
        "Fully responsive and compliant accessibility navigation."
      ],
      challenges: "Attaining 99+ Lighthouse performance scores while displaying intensive backdrop-filter CSS properties.",
      githubUrl: "https://github.com/muzammil-shaikh/novadesign-agency",
      demoUrl: "#",
      icon: <Layers className="w-8 h-8 text-white" />,
      gradient: "from-purple-600 to-indigo-500"
    },
    {
      id: 3,
      title: "EventSync - Java Workflow Utility",
      category: "Java",
      description: "A desktop scheduling manager created in Java applying strict OOP structures. Helps co-manage checklists and checkpoint allocations.",
      tech: ["Java", "JavaFX", "OOP Patterns", "XML"],
      features: [
        "Interactive dashboard listing checkposts and coordinators.",
        "Auto-scheduling conflict detector algorithm.",
        "Local file storage with fast XML read/writes."
      ],
      challenges: "Building a thread-safe scheduler to handle real-time notification warnings for checkpoint safety without crashes.",
      githubUrl: "https://github.com/muzammil-shaikh/eventsync-manager",
      demoUrl: "#",
      icon: <Code className="w-8 h-8 text-white" />,
      gradient: "from-slate-800 to-slate-700 dark:from-slate-700 dark:to-slate-600"
    }
  ];

  // Filtering Logic
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest text-primary dark:text-accent font-bold"
          >
            My Works
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-foreground"
          >
            Portfolio & Creative Projects
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12 max-w-5xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "border-border text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64 order-1 md:order-2">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search tech or project..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sans"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                {/* Visual Header Banner */}
                <div className={`h-40 bg-gradient-to-tr ${project.gradient} relative flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/10" />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="p-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg"
                  >
                    {project.icon}
                  </motion.div>
                  <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/30 backdrop-blur-md text-white border border-white/20 uppercase tracking-wide">
                    {project.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-foreground">{project.title}</h4>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-[10px] font-bold border border-border/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Accordion Expand for Details (Features / Challenges) */}
                  <div className="border-t border-border/60 pt-3">
                    <button
                      onClick={() => setExpandedCard(expandedCard === project.id ? null : project.id)}
                      className="text-xs font-bold text-primary dark:text-accent flex items-center space-x-1 cursor-pointer hover:underline"
                    >
                      <span>{expandedCard === project.id ? "Hide details" : "View features & challenges"}</span>
                    </button>

                    <AnimatePresence>
                      {expandedCard === project.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mt-3 space-y-3 pt-2 text-xs text-muted-foreground border-t border-dashed border-border/60"
                        >
                          <div className="space-y-1.5 font-sans">
                            <p className="font-bold text-foreground flex items-center">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mr-1 shrink-0" /> Core Features:
                            </p>
                            <ul className="list-disc list-inside pl-1 space-y-1">
                              {project.features.map((f, i) => (
                                <li key={i}>{f}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-1 font-sans">
                            <p className="font-bold text-foreground flex items-center">
                              <Flame className="w-3.5 h-3.5 text-amber-500 mr-1 shrink-0" /> Challenge Solved:
                            </p>
                            <p className="leading-relaxed pl-1 italic">
                              &quot;{project.challenges}&quot;
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-border/20 mt-auto">
                  <a
                    href={`mailto:ms7333326@gmail.com?subject=${encodeURIComponent(`Source request: ${project.title}`)}`}
                    className="flex items-center space-x-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Request Source</span>
                  </a>

                  <a
                    href="#contact"
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-primary/5 hover:bg-primary/10 text-primary dark:text-accent dark:hover:bg-accent/10 border border-primary/15 dark:border-accent/15 transition-all"
                  >
                    <span>Discuss Build</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 max-w-md mx-auto">
            <p className="text-muted-foreground font-sans">No projects match your query. Try clearing filters or search inputs.</p>
          </div>
        )}

      </div>
    </section>
  );
}
