import "./globals.css";
import type { RootLayoutProps } from "./types/index";
import Navbar from "./components/Navbar";

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
