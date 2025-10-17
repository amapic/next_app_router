/**
 * 🧠 DÉMONSTRATION: Rendu Côté Serveur (SSR)
 * 
 * Ce composant est AUTOMATIQUEMENT rendu sur le serveur car :
 * - Il est async
 * - Il utilise fetch directement (pas de client-side API)
 * - Aucun hook interactif (useState, useEffect)
 * 
 * Résultat : HTML complet envoyé au client ✨
 */

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export const metadata = {
  title: "SSR Demo | Next.js App Router",
  description: "Démonstration du Server-Side Rendering avec Next.js",
};

export default async function SSRPage() {
  // Fetch côté serveur - SÉCURISÉ, clés API jamais exposées
  const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
  const posts: Post[] = await response.json();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🧠 Rendu Côté Serveur (SSR)</h1>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
        <p className="text-sm text-gray-700">
          <strong>Ce qu'il se passe :</strong> Cette page est entièrement rendue
          sur le serveur avant d'être envoyée au navigateur. Google voit l'HTML
          complet directement ✨
        </p>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500"
          >
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600 text-sm">{post.body}</p>
            <p className="text-xs text-gray-400 mt-2">ID Post: {post.id}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded">
        <h3 className="font-semibold text-green-900 mb-2">✅ Avantages du SSR</h3>
        <ul className="text-sm text-green-800 space-y-1">
          <li>✓ SEO optimal : Google voit l'HTML complet</li>
          <li>✓ First Paint plus rapide</li>
          <li>✓ Sécurité : clés API ne transitent pas par le client</li>
          <li>✓ Données fraîches à chaque requête</li>
        </ul>
      </div>
    </div>
  );
}
