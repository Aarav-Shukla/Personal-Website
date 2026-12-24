import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/layout/Controls";
import { Header, Footer } from "@/components/layout/Shell";
import { personal } from "@/data/personal";
import { baseUrl } from "@/lib/utils";
export const metadata = {
  metadataBase: baseUrl,
  title: {
    default: personal.name + " | " + personal.degree,
    template: "%s | " + personal.name,
  },
  description:
    personal.degree + " at " + personal.school + ". " + personal.intro,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <body id="home">
        <Providers>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          <main className="wrap" id="main">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
