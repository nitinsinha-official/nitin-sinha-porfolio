import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const metalMania = localFont({
  src: "../fonts/metal-mania/MetalMania-Regular.ttf",
  variable: "--font-metal-mania",
  display: "swap",
});

const dosis = localFont({
  src: "../fonts/dosis/Dosis-VariableFont_wght.ttf",
  variable: "--font-dosis",
  weight: "200 800",
  display: "swap",
});

const SITE_URL = "https://nitinsinha-official.github.io/nitin-sinha-porfolio";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  alternates: {
    canonical: "./",
  },
  title: {
    default:
      "Nitin Sinha — Co-Founder, LeoVantage Web Studio | Full-Stack Dev, 3D Artist & Game Dev",
    template: "%s | Nitin Sinha",
  },
  description:
    "Official portfolio of Nitin Sinha — Co-Founder & Product Head at LeoVantage Web Studio, B.Tech CSE student at CSIT Durg (CSVTU Bhilai), Full-Stack Web & Mobile App Developer, Blender 3D Artist, and Game Developer from Chhattisgarh, India.",
  keywords: [
    "Nitin Sinha",
    "Nitin",
    "Nitin Sinha portfolio",
    "Nitin Sinha CSIT Durg",
    "Nitin Sinha Chhattisgarh",
    "LeoVantage",
    "LeoVantage Web Studio",
    "Co-founder of LeoVantage",
    "Nitin Sinha LeoVantage",
    "nitinsinha-official",
    "nitinsinha.official",
    "Full Stack Developer Durg Bhilai",
    "Blender 3D Artist India",
    "Game Developer CSVTU",
    "Patel Institute Dongargaon website app developer",
  ],
  authors: [{ name: "Nitin Sinha", url: SITE_URL }],
  creator: "Nitin Sinha",
  publisher: "Nitin Sinha",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: "Nitin Sinha — Portfolio",
    title:
      "Nitin Sinha — Co-Founder, LeoVantage Web Studio | Web Dev, 3D Artist & Game Dev",
    description:
      "Explore the portfolio of Nitin Sinha — Co-Founder of LeoVantage Web Studio, B.Tech CSE student at CSIT Durg, Blender 3D Artist, and Full-Stack Web & App Developer.",
    images: [
      {
        url: `${SITE_URL}/nitin-cutout.png`,
        width: 800,
        height: 1000,
        alt: "Nitin Sinha — Co-Founder of LeoVantage Web Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nitin Sinha — Co-Founder, LeoVantage Web Studio",
    description:
      "Official portfolio of Nitin Sinha: Full-Stack Web & App Developer, Co-Founder of LeoVantage Web Studio, Blender 3D Artist & Game Developer.",
    images: [`${SITE_URL}/nitin-cutout.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: "Nitin Sinha — Official Portfolio",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Nitin Sinha",
      alternateName: ["Nitin", "nitinsinha.official", "nitinsinha-official"],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/nitin-cutout.png`,
      description:
        "Nitin Sinha is the Co-Founder & Product Head of LeoVantage Web Studio, a B.Tech Computer Science & Engineering student at CSIT Durg (CSVTU Bhilai), a Full-Stack Web & Mobile App Developer, a Blender 3D Artist, and an aspiring Game Developer from Durg / Bhilai, Chhattisgarh, India.",
      jobTitle: "Co-Founder & Product Head",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Chhatrapati Shivaji Institute of Technology (CSIT), Durg — CSVTU Bhilai",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Durg / Bhilai",
        addressRegion: "Chhattisgarh",
        addressCountry: "IN",
      },
      email: "mailto:nitinsinhacsit@gmail.com",
      telephone: "+91-6265946072",
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "Mobile App Development",
        "Firebase",
        "Blender 3D Modeling",
        "Three.js",
        "Game Development",
        "Unity",
        "Godot",
        "UI/UX Design",
      ],
      sameAs: [
        "https://leovantagewebstudio.com",
        "https://instagram.com/nitinsinha.official",
        "https://github.com/nitinsinha-official",
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "LeoVantage Web Studio",
      alternateName: "LeoVantage",
      url: "https://leovantagewebstudio.com",
      founder: [
        { "@id": `${SITE_URL}/#person` },
        { "@type": "Person", name: "Gulesh Patel" },
      ],
      description:
        "AI-first digital product and web studio co-founded by Nitin Sinha and Gulesh Patel, building websites, custom web applications, mobile apps, and ERP/CMS platforms.",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Nitin Sinha?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nitin Sinha is the Co-Founder & Product Head of LeoVantage Web Studio, a B.Tech Computer Science & Engineering student at CSIT Durg (CSVTU Bhilai), a Full-Stack Web and Android App Developer, a Blender 3D Artist, and an aspiring Game Developer based in Durg / Bhilai, Chhattisgarh, India.",
          },
        },
        {
          "@type": "Question",
          name: "Who is the co-founder of LeoVantage Web Studio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "LeoVantage Web Studio was co-founded by Nitin Sinha and Gulesh Patel. Nitin Sinha serves as Co-Founder & Product Head, leading full-stack web development, UI/UX design, mobile applications, and digital systems.",
          },
        },
        {
          "@type": "Question",
          name: "What projects has Nitin Sinha built?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nitin Sinha has built production platforms including the LeoVantage Web Studio official website, the Patel Institute Dongargaon (PID) digital ecosystem (website, admin portal, Student & Parent Android apps, and ESP32 RFID attendance sync), Vastu Purush / Vastutej Infratech Construction ERP, Architect Sohan Mali's real-time portfolio and custom CMS, and real-time 3D WebGL builds such as the Hoonicorn RTR widebody Blender model.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${metalMania.variable} ${dosis.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${dosis.className} min-h-screen flex flex-col bg-[#F5F2EB] text-[#1C1B19] font-sans selection:bg-[#D94E28] selection:text-[#F5F2EB] overflow-x-clip`}
      >
        {/* Lightweight static paper grain overlay (zero live SVG filter overhead) */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(rgba(28, 27, 25, 0.35) 0.5px, transparent 0.5px)",
            backgroundSize: "6px 6px",
          }}
          className="pointer-events-none fixed inset-0 z-[9999] h-full w-full opacity-[0.04]"
        />

        {children}
      </body>
    </html>
  );
}
