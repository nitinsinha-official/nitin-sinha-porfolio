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

export const metadata: Metadata = {
  title: "Nitin Sinha — Co-Founder, LeoVantage Web Studio | 3D Artist & Game Dev",
  description:
    "Personal portfolio of Nitin Sinha — Co-Founder of LeoVantage Web Studio, B.Tech CSE student at CSIT Durg (CSVTU Bhilai), 3D Artist in Blender, and aspiring Game Developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${metalMania.variable} ${dosis.variable} antialiased`}
    >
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
