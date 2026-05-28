import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Loga FM Radio | Premium Radio Streaming",
  description: "Experience world-class, futuristic Global FM streaming with a cinematic, glassmorphism-based UI.",
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="bg-dark text-white antialiased min-h-screen flex flex-col selection:bg-neon-green selection:text-black font-sans">
        {children}
      </body>
    </html>
  );
}
