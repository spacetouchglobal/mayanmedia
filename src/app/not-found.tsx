import Link from "next/link"

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="bg-gradient-to-r from-teal-500 to-amber-500 bg-clip-text text-8xl font-extrabold text-transparent">
        404
      </span>
      <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you’re looking for doesn’t exist or has moved.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gradient-to-r from-teal-600 to-teal-500 px-7 py-3 text-sm font-semibold text-white"
      >
        Back to home
      </Link>
    </section>
  )
}
