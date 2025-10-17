export default function Home() {
  const demos = [
    {
      emoji: '🧠',
      title: 'SSR - Rendu Serveur',
      description: 'Fetch côté serveur et HTML pré-rendu',
      href: '/ssr-demo',
      color: 'from-blue-500 to-blue-600',
    },
    {
      emoji: '⚡',
      title: 'RSC - Server Components',
      description: 'Composants exécutés uniquement sur le serveur',
      href: '/rsc-demo',
      color: 'from-purple-500 to-purple-600',
    },
    {
      emoji: '🧩',
      title: 'Client Components',
      description: 'Interactivité avec useState et hooks',
      href: '/client-demo',
      color: 'from-pink-500 to-pink-600',
    },
    {
      emoji: '🧭',
      title: 'Routing & Layouts',
      description: 'Navigation dynamique avec layout persistant',
      href: '/blog',
      color: 'from-green-500 to-green-600',
    },
    {
      emoji: '🧰',
      title: 'API Routes',
      description: 'Endpoints REST intégrés',
      href: '/api-demo',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      emoji: '⚙️',
      title: 'Server Actions',
      description: 'Formulaires sans API route',
      href: '/server-actions-demo',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white mb-4">
            🚀 Next.js App Router Demo
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            Les 10 points clés de Next.js avec le dossier /app
          </p>
          <p className="text-gray-400">
            Cliquez sur une démo pour explorer chaque fonctionnalité
          </p>
        </div>

        {/* Demos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {demos.map((demo) => (
            <a
              key={demo.href}
              href={demo.href}
              className="group relative overflow-hidden rounded-xl bg-gray-800 p-6 transition-all hover:scale-105 hover:shadow-2xl cursor-pointer"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${demo.color} opacity-0 group-hover:opacity-20 transition-opacity`}
              />

              {/* Content */}
              <div className="relative z-10">
                <div className="text-5xl mb-3">{demo.emoji}</div>
                <h2 className="text-xl font-bold text-white mb-2">
                  {demo.title}
                </h2>
                <p className="text-gray-300 text-sm mb-4">{demo.description}</p>

                <div className="flex items-center text-gray-400 group-hover:text-white transition">
                  <span className="text-sm font-semibold">Découvrir →</span>
                </div>
              </div>

              {/* Hover border */}
              <div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${demo.color} opacity-0 group-hover:opacity-10 transition-opacity -z-10 blur-xl`}
              />
            </a>
          ))}
        </div>

        {/* Features Table */}
        <div className="bg-gray-800 rounded-xl p-8 overflow-x-auto">
          <h2 className="text-2xl font-bold text-white mb-6">📊 Résumé des fonctionnalités</h2>

          <table className="w-full text-left text-gray-300 text-sm">
            <thead className="border-b border-gray-600">
              <tr>
                <th className="pb-3 font-semibold text-white">Fonctionnalité</th>
                <th className="pb-3 font-semibold text-white">Description</th>
                <th className="pb-3 font-semibold text-white">Exécution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              <tr>
                <td className="py-3 font-semibold">Server Components</td>
                <td>Code sur serveur, pas de JS au client</td>
                <td className="text-blue-400">🖥️ Serveur</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">Client Components</td>
                <td>Interactivité (useState, événements)</td>
                <td className="text-pink-400">🌐 Navigateur</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">Layouts persistants</td>
                <td>Ne se rechargent pas entre pages</td>
                <td className="text-green-400">🖥️ Serveur</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">Streaming SSR</td>
                <td>Affichage progressif de la page</td>
                <td className="text-purple-400">🖥️ Serveur</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">API Routes</td>
                <td>Endpoints backend intégrés</td>
                <td className="text-yellow-400">🖥️ Serveur</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">Server Actions</td>
                <td>Code serveur depuis formulaires</td>
                <td className="text-orange-400">🖥️ Serveur</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">Routing automatique</td>
                <td>Basé sur l'arborescence /app</td>
                <td className="text-indigo-400">🖥️ + 🌐</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">Data Fetching unifié</td>
                <td>SSR, SSG, ISR dans la même logique</td>
                <td className="text-cyan-400">🖥️ Serveur</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-400 text-sm">
          <p>💡 Utilisez le middleware pour l'authentification et les redirections</p>
          <p className="mt-2">📚 Consultez la documentation Next.js pour plus de détails</p>
        </div>
      </div>
    </main>
  );
}
