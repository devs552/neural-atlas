import Link from "next/link";
import { getTopics } from "../lib/db";
import "./globals.css";

export const metadata = { title: "Neural Atlas", description: "Advanced notes on ML, generative AI and neural networks" };

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  const topics = await getTopics().catch(() => []);
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/" className="brand"><span>NA</span> Neural Atlas</Link>
          <Link href="/student">Student</Link>
          <Link href="/teacher">Teacher</Link>
          {topics.slice(0, 3).map((t) => <Link key={t.slug} href={`/${t.slug}`}>{t.title}</Link>)}
          <Link href="/admin" className="nav-admin">Studio</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
