import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="rounded-full border border-[#e4e4e7] bg-[#faf7f2] px-3 py-1 text-xs font-semibold text-[#5f733a]">
        404 · Out of Bounds
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#18181b]">
        We couldn&apos;t find that guide
      </h1>
      <p className="mt-2 text-sm text-[#52525b]">
        Drop back in the fairway with our interactive Golf Ball Budget Calculator or explore our live
        editorial hubs.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn-obsidian">
          Back to Homepage
        </Link>
        <Link href="/guides/" className="btn-outline">
          Browse All Guides
        </Link>
      </div>
    </div>
  );
}
