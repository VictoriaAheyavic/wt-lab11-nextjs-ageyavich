import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "WT-11 | Next.js Store",
  description: "Обзорная работа по Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <header className="navbar">
          <Link href="/" className="logo">
            NextStore
          </Link>
          <nav>
            <ul className="nav-links">
              <li>
                <Link href="/">Главная</Link>
              </li>
              <li>
                <Link href="/products">Товары</Link>
              </li>
              <li>
                <Link href="/about">О приложении</Link>
              </li>
            </ul>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
