import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhavesh Karapu | Associate Software Engineer at BNP Paribas",
  description:
    "Portfolio of Bhavesh Karapu, Associate Software Engineer at BNP Paribas India Solutions. Specializing in enterprise banking backend systems, ISO 20022 payment migrations, and Agentic AI workflows.",
  keywords: [
    "Bhavesh Karapu",
    "BNP Paribas",
    "Associate Software Engineer",
    "ISO 20022",
    "Spring Boot",
    "FastAPI",
    "Agentic AI",
    "Model Context Protocol",
    "MCP",
    "Full-Stack Developer",
    "Software Portfolio",
    "LoanIQ",
  ],
  authors: [{ name: "Bhavesh Karapu", url: "https://github.com/bhavesh090802" }],
  creator: "Bhavesh Karapu",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bhaveshkarapu.vercel.app",
    title: "Bhavesh Karapu | Associate Software Engineer at BNP Paribas",
    description:
      "Enterprise Backend Specialist (ISO 20022), Agentic AI & MCP Workflow Pioneer, Rising Star Award Recipient at BNP Paribas.",
    siteName: "Bhavesh Karapu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavesh Karapu | Associate Software Engineer at BNP Paribas",
    description:
      "Enterprise Backend Specialist (ISO 20022), Agentic AI & MCP Workflow Pioneer at BNP Paribas.",
    creator: "@bhavesh090802",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased min-h-screen selection:bg-indigo-500 selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
