import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SearchProvider } from "@/components/search-provider";
import { SearchDialog } from "@/components/search-dialog";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Ion UI — Modern React Component Library",
  description: "A curated set of accessible, customizable React components built on Tailwind CSS and Radix UI. Copy, paste, and own your UI.",
  keywords: ["UI library", "React components", "Tailwind CSS", "TypeScript", "design system", "Radix UI", "accessible components"],
  authors: [{ name: "Ion UI" }],
  openGraph: {
    title: "Ion UI — Modern React Component Library",
    description: "Copy-paste React components with built-in accessibility and full TypeScript support.",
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
          <SearchProvider>
            <Navbar />
            <main>{children}</main>
            <SearchDialog />
          </SearchProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
