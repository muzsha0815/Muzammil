import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muzammil Shaikh | Web Designer & Software Developer",
  description: "Explore the personal portfolio of Muzammil Shaikh. A Goa-based Web Designer, Software Developer (Python, Java, C), and Wellness Coach blending creative design with logic.",
  keywords: [
    "Muzammil Shaikh",
    "Muzammil",
    "Muzammil Shaikh Goa",
    "Web Designer Goa",
    "Software Developer India",
    "Python Developer",
    "Gym Trainer Margao",
    "Personal Portfolio",
  ],
  authors: [{ name: "Muzammil Shaikh" }],
  creator: "Muzammil Shaikh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://muzammil-shaikh.vercel.app", // standard portfolio format
    title: "Muzammil Shaikh | Web Designer & Software Developer",
    description: "Explore the personal portfolio of Muzammil Shaikh. A Goa-based Web Designer, Software Developer, and Wellness Coach.",
    siteName: "Muzammil Shaikh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muzammil Shaikh | Web Designer & Software Developer",
    description: "Explore the personal portfolio of Muzammil Shaikh. A Goa-based Web Designer, Software Developer, and Wellness Coach.",
    creator: "@ms_muzammil", // placeholder handle
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeScript = `
    (function() {
      try {
        var savedTheme = localStorage.getItem('theme');
        var systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      className="h-full scroll-smooth antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans bg-background text-foreground selection:bg-primary/30 dark:selection:bg-accent/30 selection:text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
