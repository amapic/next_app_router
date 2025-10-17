/**
 * 🧭 Liste des articles blog
 */

export const metadata = {
  title: "Blog | Next.js App Router",
  description: "Découvrez nos articles sur Next.js",
};

export default function BlogIndexPage() {
  const articles = [
    {
      slug: "nextjs-fundamentals",
      title: "📚 Next.js Fundamentals",
      excerpt: "Apprenez les bases de Next.js 14 avec le App Router",
      date: "2025-10-15",
      readTime: "5 min",
    },
    {
      slug: "server-components",
      title: "⚡ React Server Components",
      excerpt: "Comprendre les Server Components et leurs avantages",
      date: "2025-10-14",
      readTime: "8 min",
    },
    {
      slug: "performance-tips",
      title: "🚀 Performance Tips",
      excerpt: "10 conseils pour optimiser votre app Next.js",
      date: "2025-10-13",
      readTime: "6 min",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">📖 Blog Next.js</h1>
        <p className="text-gray-600">
          Explorez nos articles sur Next.js et le App Router
        </p>
      </div>

      <div className="space-y-4">
        {articles.map((article) => (
          <a
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="block bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-l-4 border-blue-500 hover:border-blue-600"
          >
            <h2 className="text-xl font-bold mb-2 text-gray-900">
              {article.title}
            </h2>
            <p className="text-gray-600 mb-3">{article.excerpt}</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>📅 {article.date}</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                {article.readTime}
              </span>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Structure de routing</h3>
        <pre className="text-xs text-blue-800 overflow-x-auto">
          {`app/
├─ blog/
│  ├─ layout.tsx          # 💫 Layout partagé (persiste)
│  ├─ page.tsx            # /blog
│  └─ [slug]/
│     └─ page.tsx         # /blog/:slug`}
        </pre>
      </div>
    </div>
  );
}
