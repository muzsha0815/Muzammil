"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Briefcase, Code, GraduationCap } from "lucide-react";

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
  delay: number;
}

function StatCounter({ icon, value, label, suffix = "", delay }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 1.5; // seconds
    const totalSteps = 50;
    const stepTime = (duration * 1000) / totalSteps;
    const increment = (end - start) / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded-3xl border border-border bg-card shadow-sm hover:shadow-md hover:border-primary/20 dark:hover:border-accent/20 transition-all flex flex-col items-center text-center space-y-3"
    >
      <div className="p-3.5 rounded-2xl bg-muted text-primary dark:text-accent shrink-0 shadow-inner">
        {icon}
      </div>
      <div className="space-y-1">
        <span className="text-4xl font-extrabold tracking-tight text-foreground">
          {count}
          {suffix}
        </span>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest font-sans">{label}</p>
      </div>
    </motion.div>
  );
}

export default function Stats() {
  const statsList = [
    {
      icon: <Briefcase className="w-6 h-6" />,
      value: 2,
      label: "Years Experience",
      suffix: "+",
    },
    {
      icon: <Code className="w-6 h-6" />,
      value: 5,
      label: "Projects Completed",
      suffix: "+",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      value: 10,
      label: "Tech Skills Learned",
      suffix: "+",
    },
    {
      icon: <Award className="w-6 h-6" />,
      value: 4,
      label: "Certifications",
      suffix: "",
    },
  ];

  return (
    <section className="py-16 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {statsList.map((stat, index) => (
            <StatCounter
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
