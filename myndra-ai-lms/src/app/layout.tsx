import "./globals.css";
import { Navbar } from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";

export const metadata = {
  title: "Myndra LMS",
  description: "Build in-demand skills with Myndra LMS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />

        {/* Add this line to show the Myndra icon in the browser tab */}
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body className="root-body">
        <Navbar />
        <main className="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}