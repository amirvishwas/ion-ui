import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Ion UI — Modern Component Library",
  description: "A beautifully crafted component library built for modern React applications. Accessible, customizable, and production-ready.",
  keywords: ["UI library", "React components", "Tailwind CSS", "TypeScript", "design system"],
  authors: [{ name: "Ion UI Team" }],
  openGraph: {
    title: "Ion UI — Modern Component Library",
    description: "Beautiful, accessible components for modern React apps.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
