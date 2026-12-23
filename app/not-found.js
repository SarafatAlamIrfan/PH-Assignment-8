import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-cream min-h-[calc(100vh-64px)] flex flex-col items-center justify-center gap-4 px-4 py-20 text-center">
      <p className="font-heading text-8xl md:text-9xl font-bold text-mango">404</p>
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-ink">This page is not on our shelf</h1>
      <p className="text-muted max-w-md">
        The page you are looking for does not exist or was moved. Let&apos;s go back and find a good book.
      </p>
      <Link href="/" className="btn bg-ink hover:bg-ink/90 text-white border-none rounded-full px-8 h-12 text-base">
        Back to Home
      </Link>
    </div>
  );
}
