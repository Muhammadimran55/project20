'use client'

export default function ContactPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-6">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-8 rounded-xl w-full max-w-md text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center">Let’s Talk</h2>
        <form className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              required
              placeholder="Jane Doe"
              className="w-full px-4 py-3 rounded-md bg-white/10 text-white border border-white/30 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-md bg-white/10 text-white border border-white/30 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              required
              placeholder="Tell us about your project..."
              className="w-full px-4 py-3 rounded-md bg-white/10 text-white border border-white/30 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-md transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  )
}
