/**
 * 🧭 Page d'article dynamique avec slug
 */

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

const articleData: Record<
  string,
  {
    title: string;
    date: string;
    author: string;
    content: string;
    readTime: string;
  }
> = {
  "nextjs-fundamentals": {
    title: "📚 Next.js Fundamentals",
    date: "2025-10-15",
    author: "Dev Team",
    readTime: "5 min",
    content: `
# Next.js Fundamentals

Next.js est un framework React qui simplifie le développement d'applications web modernes.

## Points clés

### ✨ App Router
Le nouveau App Router utilise une structure de dossiers intuitive pour organiser vos routes.

### 🚀 Performance
- SSR (Server-Side Rendering)
- SSG (Static Site Generation)
- ISR (Incremental Static Regeneration)

### 💻 Developer Experience
- TypeScript intégré
- Hot reload automatique
- Optimisation automatique des images

Next.js vous permet de construire des applications fast, secure et scalable. ✨
    `,
  },
  "server-components": {
    title: "⚡ React Server Components",
    date: "2025-10-14",
    author: "Dev Team",
    readTime: "8 min",
    content: `
# React Server Components

Les Server Components sont une révolution dans React. Ils permettent d'exécuter du code React directement sur le serveur.

## Avantages

### 🔒 Sécurité
Vos données sensibles n'iront jamais au client.

### 📉 Bundle Réduit
Moins de JavaScript envoyé au navigateur = page plus rapide.

### ⚡ Performance
Accès direct à la base de données sans latence réseau.

## Cas d'usage

- Affichage de listes (utilisateurs, produits)
- Requêtes BDD complexes
- Contenu statique

Les Server Components changent la façon de penser React ! 🚀
    `,
  },
  "performance-tips": {
    title: "🚀 Performance Tips",
    date: "2025-10-13",
    author: "Dev Team",
    readTime: "6 min",
    content: `
# 10 Performance Tips

Optimisez votre app Next.js avec ces 10 conseils.

## 1. Utilisez les Server Components
Déléguez le rendu au serveur quand c'est possible.

## 2. Optimisez les Images
Utilisez \`next/image\` pour l'optimisation automatique.

## 3. Code Splitting
Next.js le fait automatiquement, mais pensez-y pour les gros composants.

## 4. Caching
Exploitez le caching des données avec revalidate.

## 5. Streaming
Utilisez Suspense pour un rendu progressif.

Chaque optimisation compte pour une meilleure UX ! 💨
    `,
  },
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articleData[slug];

  return {
    title: `${article?.title} | Blog`,
    description: article?.content.substring(0, 160),
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articleData[slug];

  if (!article) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600">Article non trouvé</h1>
        <a
          href="/blog"
          className="text-blue-500 hover:underline mt-4 inline-block"
        >
          ← Retour aux articles
        </a>
      </div>
    );
  }

  return (
    <article className="bg-white rounded-lg shadow-lg p-8">
      <header className="mb-8 pb-6 border-b">
        <h1 className="text-4xl font-bold mb-2">{article.title}</h1>
        <div className="flex gap-4 text-sm text-gray-500">
          <span>📅 {article.date}</span>
          <span>✍️ {article.author}</span>
          <span>⏱️ {article.readTime}</span>
        </div>
      </header>

      <div className="prose max-w-none">
        {article.content.split("\n").map((line, idx) => {
          if (line.startsWith("# ")) {
            return (
              <h2
                key={idx}
                className="text-2xl font-bold mt-6 mb-4 text-gray-900"
              >
                {line.slice(2)}
              </h2>
            );
          }
          if (line.startsWith("## ")) {
            return (
              <h3
                key={idx}
                className="text-xl font-semibold mt-4 mb-2 text-gray-800"
              >
                {line.slice(3)}
              </h3>
            );
          }
          if (line.startsWith("- ")) {
            return (
              <li key={idx} className="ml-6 text-gray-700">
                {line.slice(2)}
              </li>
            );
          }
          if (line.trim()) {
            return (
              <p key={idx} className="text-gray-700 mb-3 leading-relaxed">
                {line}
              </p>
            );
          }
          return null;
        })}
      </div>

      <footer className="mt-12 pt-6 border-t">
        <a
          href="/blog"
          className="inline-flex items-center text-blue-500 hover:text-blue-700"
        >
          ← Retour aux articles
        </a>
      </footer>
    </article>
  );
}
