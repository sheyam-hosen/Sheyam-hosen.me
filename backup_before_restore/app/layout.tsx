import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Sheyam Hosen | Junior Frontend Developer",
  description:
    "Sheyam Hosen (MOHAMMAD SHEYAM HOSEN) is a passionate Junior Frontend Developer from Bangladesh specializing in React.js, Next.js, and TypeScript. Explore verified GitHub projects, tech stack, and resume.",
  keywords: [
    "Sheyam Hosen",
    "MOHAMMAD SHEYAM HOSEN",
    "Junior Frontend Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Frontend Developer Bangladesh",
    "Portfolio",
  ],
  authors: [{ name: "Sheyam Hosen", url: "https://github.com/sheyam-hosen" }],
  creator: "Sheyam Hosen",
  metadataBase: new URL("https://portfolio-website-ashy-seven-20.vercel.app/"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-website-ashy-seven-20.vercel.app/",
    title: "Sheyam Hosen | Junior Frontend Developer",
    description:
      "Passionate Junior Frontend Developer specializing in React.js, Next.js & TypeScript. Building high-performance, user-friendly digital experiences.",
    siteName: "Sheyam Hosen Portfolio",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1254,
        height: 1254,
        alt: "Sheyam Hosen - Junior Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sheyam Hosen | Junior Frontend Developer",
    description:
      "Passionate Junior Frontend Developer specializing in React.js, Next.js & TypeScript.",
    images: ["/images/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sheyam Hosen",
    alternateName: "MOHAMMAD SHEYAM HOSEN",
    jobTitle: "Junior Frontend Developer",
    url: "https://portfolio-website-ashy-seven-20.vercel.app/",
    sameAs: [
      "https://github.com/sheyam-hosen",
      "https://www.linkedin.com/in/sheyam-hosen/",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "Bangladesh",
    },
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "REST APIs",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="dark scroll-smooth h-full antialiased"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#030712] text-zinc-100 selection:bg-cyan-500/30 selection:text-cyan-200"
      >
        {children}
      </body>
    </html>
  );
}
