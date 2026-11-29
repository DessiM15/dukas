import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[90svh] flex-col items-center justify-center px-6 text-center">
      <p className="label text-gold">404</p>
      <h1 className="display mt-6 text-[clamp(3rem,12vw,9rem)]">
        This pair has <em>left.</em>
      </h1>
      <Link href="/collection/all" className="btn mt-10">
        See everything
      </Link>
    </div>
  );
}
