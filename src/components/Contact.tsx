"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success">("idle");

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:ms7333326@gmail.com?subject=${subject}&body=${body}`;
    setIsSubmitting(false);
    setSubmitStatus("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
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
            Get In Touch
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-foreground"
          >
            Contact Information & Form
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Left Side: Contact Information & Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-foreground">Let&apos;s build something great</h4>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                Whether you have an event planning opportunity, need fitness wellness consulting, 
                or want to collaborate on a software/web design build, send a message!
              </p>

              {/* Information Badges */}
              <div className="space-y-4 font-sans">
                <a
                  href="mailto:ms7333326@gmail.com"
                  className="p-4 rounded-2xl border border-border bg-card flex items-center space-x-4 hover:border-primary/45 dark:hover:border-accent/45 transition-colors group cursor-pointer"
                >
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary dark:text-accent group-hover:scale-105 transition-transform shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Email Address</p>
                    <p className="text-sm font-bold text-foreground">ms7333326@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+919637336447"
                  className="p-4 rounded-2xl border border-border bg-card flex items-center space-x-4 hover:border-primary/45 dark:hover:border-accent/45 transition-colors group cursor-pointer"
                >
                  <div className="p-2.5 rounded-xl bg-secondary/10 text-secondary group-hover:scale-105 transition-transform shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Mobile Number</p>
                    <p className="text-sm font-bold text-foreground">+91 9637336447</p>
                  </div>
                </a>

                <div className="p-4 rounded-2xl border border-border bg-card flex items-center space-x-4">
                  <div className="p-2.5 rounded-xl bg-accent/10 text-accent group-hover:scale-105 transition-transform shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Primary Location</p>
                    <p className="text-sm font-bold text-foreground">Margao, Goa, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Google Maps visual placeholder */}
            <div className="relative h-44 rounded-3xl border border-border overflow-hidden bg-muted/60 flex flex-col items-center justify-center p-4">
              {/* Map grid decorative lines */}
              <div className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
                  backgroundSize: "20px 20px"
                }}
              />
              <div className="relative flex flex-col items-center text-center space-y-2 z-10">
                <div className="p-3 rounded-full bg-primary/20 animate-bounce">
                  <MapPin className="w-6 h-6 text-primary dark:text-accent" />
                </div>
                <span className="text-xs font-bold text-foreground">Margao, Goa, India</span>
                <span className="text-[10px] text-muted-foreground font-semibold tracking-wider font-sans">
                  Lat: 15.2736° N, Long: 73.9582° E
                </span>
              </div>
            </div>

          </motion.div>

          {/* Right Side: Clean validation Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl border border-border bg-card shadow-sm flex flex-col justify-between h-full space-y-4"
              noValidate
            >
              <h4 className="text-xl font-bold text-foreground">Send a Message</h4>

              {/* Status Banner */}
              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 text-xs font-bold flex items-center space-x-2 font-sans"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
                    <span>Your email app should open with the message ready to send.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Input Fields */}
              <div className="space-y-4 font-sans">
                {/* Name */}
                <div className="space-y-1">
                  <label htmlFor="name" className="text-xs font-bold text-foreground uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-background text-sm focus:outline-none transition-all ${
                      errors.name ? "border-red-500 ring-1 ring-red-500" : "border-border focus:border-primary"
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <p className="text-[10px] text-red-500 font-bold flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-bold text-foreground uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-background text-sm focus:outline-none transition-all ${
                      errors.email ? "border-red-500 ring-1 ring-red-500" : "border-border focus:border-primary"
                    }`}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <p className="text-[10px] text-red-500 font-bold flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs font-bold text-foreground uppercase tracking-wider">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-background text-sm focus:outline-none transition-all resize-none ${
                      errors.message ? "border-red-500 ring-1 ring-red-500" : "border-border focus:border-primary"
                    }`}
                    placeholder="Enter message details (minimum 10 characters)..."
                  />
                  {errors.message && (
                    <p className="text-[10px] text-red-500 font-bold flex items-center">
                      <AlertCircle className="w-3 h-3 mr-1" /> {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center space-x-2 transition-all hover:bg-primary/95 hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-primary/25 dark:shadow-none font-sans"
              >
                {isSubmitting ? (
                  <span>Preparing email...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
