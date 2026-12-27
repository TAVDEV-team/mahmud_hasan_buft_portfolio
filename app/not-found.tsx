import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
      <div>
        <p className="text-xs uppercase tracking-widest text-accent">404</p>
        <h1 className="mt-3 font-serif text-4xl">Page Not Found</h1>
        <Link
          href="/"
          className="mt-6 inline-flex bg-accent px-5 py-3 text-sm text-white transition-colors hover:bg-accent-dark"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
