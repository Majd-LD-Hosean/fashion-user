import Link from "next/link";

export default function RootNotFound() {
  return (
    <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-4xl font-semibold text-neutral-900">404</h1>
      <p className="max-w-md text-neutral-600">This page could not be found.</p>
      <Link
        href="/en"
        className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-800"
      >
        Go to home
      </Link>
    </div>
  );
}
