import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-page flex-col items-center justify-center px-5 text-center">
      <p className="ref-index mb-4">[404 · NO MATCH]</p>
      <h1 className="font-display text-[3rem] italic leading-none text-text sm:text-[4.5rem]">
        Nothing retrieved.
      </h1>
      <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
        That page isn&apos;t in the index. Let&apos;s get you back to something
        real.
      </p>
      <Link
        href="/"
        className="glass glass-rim mt-8 rounded-full px-5 py-2.5 text-sm text-text transition-transform duration-200 ease-spring hover:-translate-y-0.5"
      >
        Back home
      </Link>
    </div>
  );
}
