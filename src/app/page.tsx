import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Muzammil Shaikh",
    "jobTitle": "Web Designer & Software Developer",
    "url": "https://muzammil-shaikh.vercel.app",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Margao",
      "addressRegion": "Goa",
      "addressCountry": "IN"
    },
    "email": "ms7333326@gmail.com",
    "telephone": "+919637336447",
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "VVM’s Shree Damodar College of Commerce and Economics, Goa"
      },
      {
        "@type": "EducationalOrganization",
        "name": "RMS Higher Secondary School, Goa"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Loyola High School, Goa"
      }
    ],
    "knowsAbout": [
      "Python programming",
      "Java programming",
      "C Language",
      "Website Designing",
      "Tailwind CSS Layouts",
      "Fitness Instruction",
      "Event Organization & Crowd Control"
    ]
  };

  return (
    <>
      {/* Inject Structured Data (JSON-LD) for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Single Page Portfolio Structure */}
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Stats />
        <Experience />
        <Projects />
        <Education />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
