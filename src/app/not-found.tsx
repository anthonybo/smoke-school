import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1440px] px-2 py-3 sm:px-6 sm:py-5">
      <main id="main" className="flyer relative px-6 py-12 sm:px-10">
        <h1 className="font-display text-[clamp(2.5rem,8vw,5rem)] leading-none uppercase">Not on the menu</h1>
        <p className="paper mt-4 inline-block px-4 py-2 text-lg font-extrabold">That page doesn&apos;t exist. The lesson is six steps.</p>
        <p className="mt-6">
          <Link href="/learn/basics" prefetch className="bg-ink text-flyer font-display inline-block px-6 py-3 text-3xl uppercase">
            Go to step 1
          </Link>
        </p>
      </main>
    </div>
  );
}
