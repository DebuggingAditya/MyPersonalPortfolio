import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Aditya Prakash | Full Stack Developer",
  description:
    "MCA student specializing in full-stack web development. Passionate about clean coding, Agile practices, and leveraging technology to deliver impactful solutions.",
  keywords: [
    "Aditya Prakash",
    "Full Stack Developer",
    "MCA",
    "React",
    "JavaScript",
    "Portfolio",
  ],
  authors: [{ name: "Aditya Prakash" }],
  openGraph: {
    title: "Aditya Prakash | Full Stack Developer",
    description:
      "MCA student specializing in full-stack web development with strong skills in programming, database management, and modern frameworks.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#141821" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
