/**
 * 📂 Layout partagé pour les pages blog
 * 
 * Ce layout :
 * - N'est montré qu'UNE FOIS
 * - Persiste entre les pages blog
 * - Pas de re-render complet à chaque navigation
 * - Idéal pour la navigation, barres latérales, etc.
 */

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Sidebar - persiste */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 p-8">
          <aside className="bg-white rounded-lg shadow-md p-6 h-fit md:sticky md:top-8">
            <h3 className="text-lg font-bold mb-4">📖 Navigation Blog</h3>
            <nav className="space-y-2">
              <a
                href="/blog"
                className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition"
              >
                ← Articles
              </a>
              <a
                href="/blog/nextjs-fundamentals"
                className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition"
              >
                📚 Next.js Fundamentals
              </a>
              <a
                href="/blog/server-components"
                className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition"
              >
                ⚡ Server Components
              </a>
              <a
                href="/blog/performance-tips"
                className="block px-4 py-2 text-gray-700 hover:bg-blue-100 rounded-lg transition"
              >
                🚀 Performance Tips
              </a>
            </nav>

            <div className="mt-8 pt-6 border-t">
              <h4 className="font-semibold text-sm text-gray-600 mb-3">
                ℹ️ À propos
              </h4>
              <p className="text-xs text-gray-500">
                Ce layout persiste à chaque navigation entre articles.
                C'est un exemple de layout persistant ! 💫
              </p>
            </div>
          </aside>

          {/* Main Content - change */}
          <div className="md:col-span-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
