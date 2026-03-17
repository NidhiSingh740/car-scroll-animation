import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "ITZ FIZZ | Future of Motion",
  description: "Scroll-driven hero experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}