import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { NavigationTabs } from "@/components/NavigationTabs";
import PageTransition from "@/components/PageTransition";
import { Sidebar } from "@/components/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Cahyo R A - Portfolio",
  description: "Full Stack Engineer Portfolio showcasing projects and skills.",
  icons: {
    icon: "/profile.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <div className="min-h-screen bg-white dark:bg-[#0d1117] transition-colors duration-300">
          <LanguageProvider>
            <ThemeProvider>
              <div className="relative z-50">
                <Header />
              </div>
              <div className="relative z-40">
                <NavigationTabs />
              </div>

              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Sidebar Area (Left Column) */}
                  <div className="lg:col-span-1">
                    <Sidebar />
                  </div>

                  {/* Main Content Area (Right Column) */}
                  <main className="lg:col-span-3 w-full min-w-0">
                    <PageTransition>
                      {children}
                    </PageTransition>
                  </main>
                </div>
              </div>
            </ThemeProvider>
          </LanguageProvider>
        </div>
      </body>
    </html>
  );
}
