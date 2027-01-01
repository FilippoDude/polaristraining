import type { Metadata } from "next";
import "./globals.css";
import localFont from 'next/font/local'

const ClashGroteskVariable = localFont({
  src: '../../public/fonts/ClashGrotesk-Variable.woff2',
  variable: "--font-clash-grotesk-variable",
  display: 'swap',
});
const ClashDisplayVariable = localFont({
  src: '../../public/fonts/ClashDisplay-Variable.woff2',
  variable: "--font-clash-display-variable",
  display: 'swap',
});


export const metadata: Metadata = {
  metadataBase: new URL("https://polaristraining.filippodude.com"),
  title: "Polaris Training: animated car dashboard by Filippo Grochala",
  description:
    "An animated car dashboard interface, built from a Polaris design with Next.js and GSAP by Filippo Grochala.",
  authors: [{ name: "Filippo Grochala", url: "https://filippodude.com" }],
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ClashGroteskVariable.variable} ${ClashDisplayVariable.variable} antialiased`}
      >
        {children}
        <footer className="bg-[#070808] w-[2042px] px-10 py-6 text-sm text-white/70">
          Made by <a href="https://filippodude.com" className="underline">Filippo Grochala</a>
        </footer>
      </body>
    </html>
  );
}