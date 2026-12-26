import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60svh] flex-col items-start justify-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-5xl leading-[1.05]">This page doesn’t exist</h1>
      <p className="copy mt-4">The link may be old, or the page may have moved.</p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to the homepage
      </Link>
    </div>
  );
}
