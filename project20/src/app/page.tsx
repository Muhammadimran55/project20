import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white px-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          Creative Digital Studio
        </h1>
        <p className="text-lg md:text-xl mb-8 text-white/90">
          We blend design, technology, and strategy into memorable web experiences.
        </p>
        <Link
          href="/contact"
          className="inline-block px-6 py-3 bg-white text-indigo-700 font-medium rounded-md hover:bg-gray-100 transition"
        >
          Start a Project
        </Link>
      </div>
    </main>
  )
}
