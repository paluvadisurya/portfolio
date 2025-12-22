import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { ReloadRedirect } from "@/components/reload-redirect";
import { BackToTop } from "@/components/back-to-top";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paluvadi Surya | Senior Product Data Scientist",
  description:
    "Personal portfolio of Paluvadi Surya. Data Scientist and Builder at Uber. 8+ years of turning chaos into clarity with data, AI, and code.",
  keywords: [
    "Data Scientist",
    "Product",
    "Machine Learning",
    "Uber",
    "Analytics",
    "AI",
  ],
  authors: [{ name: "Paluvadi Surya" }],
  openGraph: {
    title: "Paluvadi Surya | Data Scientist",
    description:
      "Turning chaos into clarity with data, AI, and code.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <ReloadRedirect />
          {children}
          <BackToTop />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
