"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

interface TestimonialItem {
  id: number;
  quote: string;
  title: string;
  context: string;
  proof: string;
  rating: number;
}

export default function Testimonials() {
  const reviews: TestimonialItem[] = [
    {
      id: 1,
      quote: "Structured fitness instruction, clear posture guidance, and practical progress tracking for clients who need steady accountability.",
      title: "Fitness Coaching",
      context: "Part-time trainer",
      proof: "Personalized routines and safe exercise demos",
      rating: 5,
    },
    {
      id: 2,
      quote: "Reliable coordination under pressure, especially around checkposts, crowd flow, access zones, and team communication.",
      title: "Event Operations",
      context: "Freelance coordination",
      proof: "Crowd control, logistics, and problem solving",
      rating: 5,
    },
    {
      id: 3,
      quote: "A design-minded developer who can turn rough ideas into clean, responsive interfaces with readable code and polished micro-interactions.",
      title: "Web Design",
      context: "Portfolio projects",
      proof: "Responsive layouts and accessible navigation",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-card/45 relative border-y border-border">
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
            Working Style
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-foreground"
          >
            Proof Points
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Proof-point cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl border border-border bg-card shadow-sm hover:shadow-md hover:border-primary/20 dark:hover:border-accent/20 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Quote Icon */}
                <div className="text-primary/25 dark:text-accent/25">
                  <Quote className="w-8 h-8 transform rotate-180" />
                </div>
                
                {/* Quote Text */}
                <p className="text-sm text-muted-foreground font-sans leading-relaxed italic">
                  {rev.quote}
                </p>
              </div>

              {/* Proof info */}
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h4 className="font-bold text-foreground text-sm">{rev.title}</h4>
                  <p className="text-[10px] text-muted-foreground font-medium">{rev.context} / {rev.proof}</p>
                </div>
                {/* Star Ratings */}
                <div className="flex space-x-0.5 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
