"use client";

import { motion } from "framer-motion";
import { Award, Compass, Heart, Shield } from "lucide-react";

export default function About() {
  const strengths = [
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Analytical Thinker",
      description: "Combines strict logical structures (C, Java, Python) with aesthetic interfaces.",
    },
    {
      icon: <Compass className="w-6 h-6 text-secondary" />,
      title: "Adaptability",
      description: "Fast learner, researching and experimenting with new tech to expand capability.",
    },
    {
      icon: <Heart className="w-6 h-6 text-accent" />,
      title: "Passionate",
      description: "Highly committed to physical wellness, design quality, and continuous learning.",
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: "Event Leadership",
      description: "Experienced in managing logistics, coordination, and crowd security in high-stakes environments.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-card/45 relative border-y border-border">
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
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-foreground"
          >
            Discover My Professional Narrative
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: About Text & Objective */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h4 className="text-2xl font-bold text-foreground">
              Bridging programming syntax with creative web layouts.
            </h4>
            <p className="text-muted-foreground leading-relaxed font-sans">
              Hello, I&apos;m Muzammil Shaikh. I am a passionate programmer, web designer, and wellness coach currently 
              based in Goa, India. I am pursuing my undergraduate degree at VVM’s Shree Damodar College of Commerce and Economics. 
              My technical foundation spans across object-oriented programming (Java, C, Python) and creative web design, 
              giving me a unique perspective that merges software engineering with intuitive user interfaces.
            </p>
            <p className="text-muted-foreground leading-relaxed font-sans">
              Beyond standard coding, I am deeply involved in physical fitness and event management. Working as a part-time gym trainer 
              has strengthened my communication, personal instruction, and client motivation skills. Organizing crowded local events 
              has taught me teamwork, rapid problem-solving, and crowd organization. I translate these soft skills directly into 
              my engineering practice—building user-centric, accessible, and structured applications.
            </p>

            {/* Objective Card */}
            <div className="p-6 rounded-2xl glass-panel border-l-4 border-l-primary/80 space-y-2 mt-8">
              <h5 className="font-bold text-foreground text-sm uppercase tracking-wider">Career Objective</h5>
              <p className="text-muted-foreground italic text-sm leading-relaxed font-sans">
                &quot;I intend to be a part of an organization where I can make the best use of my skills for the 
                growth of the company while consistently learning and developing my knowledge.&quot;
              </p>
            </div>
          </motion.div>

          {/* Right Side: Core Strengths (Card Items) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {strengths.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl border border-border bg-card shadow-sm flex space-x-4 items-start transition-all"
              >
                <div className="p-3 rounded-xl bg-muted shrink-0 flex items-center justify-center">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-foreground">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
