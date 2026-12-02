import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "BorrowLoop — Borrow what you need, Lend what you don't",
  description:
    "A student-to-student borrowing platform. Share items on campus instead of buying things you'll only use once.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
