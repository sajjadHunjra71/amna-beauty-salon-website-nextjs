import type { Metadata } from "next";
import { imageSources } from "@/lib/images";

export const metadata: Metadata = { title: "Photo & Film Credits", alternates: { canonical: "/credits" }, robots: { index: false } };

const films = [
  ["bride-powder.mp4", "https://mixkit.co/free-stock-video/makeup-artist-powdering-a-bride-40556/"],
  ["makeup-base-brush.mp4", "https://mixkit.co/free-stock-video/a-skilled-makeup-artist-applies-makeup-base-to-a-young-52046/"],
];

export default function Credits() {
  return (
    <section className="chapter-light min-h-screen pb-24 pt-36">
      <div className="container-x max-w-3xl">
        <h1 className="font-display text-6xl font-light">Credits</h1>
        <p className="mt-6 leading-relaxed text-ink/70">
          This is a portfolio concept site. The bridal red portraits, bridal hairstyles, manicure and pedicure images belong to the salon; other photography is from Unsplash under the Unsplash License, and film from Mixkit under the Mixkit Free License. All images are colour-graded for a consistent look. The Amna logo and logo film are original work.
        </p>
        <h2 className="font-display mt-14 text-3xl">Photography (Unsplash)</h2>
        <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10 text-sm">
          {Object.values(imageSources).filter((s): s is Extract<typeof s, { unsplash: string }> => "unsplash" in s).map((s) => (
            <li key={s.file} className="flex justify-between gap-6 py-3">
              <span>{s.alt}</span>
              <a className="whitespace-nowrap text-wine underline-offset-4 hover:underline" href={`https://images.unsplash.com/${s.unsplash}`} target="_blank" rel="noopener">
                Source
              </a>
            </li>
          ))}
        </ul>
        <h2 className="font-display mt-14 text-3xl">Film (Mixkit)</h2>
        <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10 text-sm">
          {films.map(([f, u]) => (
            <li key={f} className="flex justify-between gap-6 py-3">
              <span>{f}</span>
              <a className="text-wine underline-offset-4 hover:underline" href={u} target="_blank" rel="noopener">
                Source
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
