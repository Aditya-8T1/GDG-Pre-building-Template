import type { Metadata } from "next";
// Google Sans Flex, the open-source typeface Google uses across its own products.
// "rond" is the variant that includes the roundness axis used on headings.
import "@fontsource-variable/google-sans-flex/rond.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { themeInitScript } from "@/components/ThemeToggle";
import { site } from "@/data/site";

export const metadata: Metadata = {
  // The live address. Link previews need it to find the preview image.
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.shortName}` },
  description: site.description,
};

// The root layout wraps every page: theme script, navbar, page content, footer.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the theme script sets data-theme before React loads.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-tile focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <div className="scroll-progress" aria-hidden />
        <MotionProvider>
          <Navbar />
          {/* overflow-x-clip: a mosaic tile sliding off the edge of the grid is cut off
              at the page edge instead of making the page scroll sideways. */}
          <main id="main" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
