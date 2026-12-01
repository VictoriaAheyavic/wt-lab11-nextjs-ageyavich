import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <div className="hero">
        <h1>Web-технологии</h1>
        <p>Обзорная работа по Next.js</p>
        <p>
          Разработка современных веб-приложений с использованием React и Next.js.
        </p>

        <div className="btn-group">
          <Link href="/products" className="btn">
            Перейти к товарам
          </Link>
          <Link href="/about" className="btn btn-outline">
            О приложении
          </Link>
        </div>
      </div>
    </main>
  );
}
