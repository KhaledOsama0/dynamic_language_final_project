import type { Metadata } from "next";
import "@fontsource-variable/alexandria";
import "@fontsource-variable/noto-serif-jp";
import "./globals.css";
import { Header, StudyProvider } from "./study";

export const metadata: Metadata = {
  title: {
    default: "كوتوبا | تعلّم اليابانية بالعربية",
    template: "%s | كوتوبا",
  },
  description: "تعلّم كلمات يابانية في جمل قصيرة، مع النطق والمعنى بالعربية.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <StudyProvider>
          <Header />
          {children}
        </StudyProvider>
      </body>
    </html>
  );
}
