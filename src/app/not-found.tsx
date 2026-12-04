import Link from "next/link";

export default function NotFound() {
  return (
    <section className="chapter-ink flex min-h-[80svh] flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow text-gold">404</p>
      <h1 className="font-display mt-6 text-6xl font-light">This page stepped out.</h1>
      <Link href="/" className="btn btn-gold mt-10">
        Back to the studio
      </Link>
    </section>
  );
}
