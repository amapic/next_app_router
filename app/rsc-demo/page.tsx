/**
 * ⚡ DÉMONSTRATION: React Server Components (RSC)
 * 
 * Les Server Components :
 * - S'exécutent UNIQUEMENT sur le serveur
 * - Pas de JavaScript envoyé au client pour ce code
 * - Accès direct à la base de données / API privées
 * - Zéro overhead côté client 🚀
 */

interface User {
  id: number;
  name: string;
  email: string;
}

// Simulation d'une base de données
const mockDatabase: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com" },
  { id: 4, name: "Diana Prince", email: "diana@example.com" },
  { id: 5, name: "Ethan Hunt", email: "ethan@example.com" },
];

// Simulation d'une requête DB
async function getUsers(): Promise<User[]> {
  // Simule une latence réseau
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockDatabase;
}

export const metadata = {
  title: "RSC Demo | Next.js App Router",
  description: "Démonstration des React Server Components",
};

export default async function RSCPage() {
  const users = await getUsers();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">⚡ React Server Components (RSC)</h1>

      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6">
        <p className="text-sm text-gray-700">
          <strong>Ce qu'il se passe :</strong> Cette liste de users est chargée
          DIRECTEMENT depuis la "base de données" sur le serveur. Zéro JavaScript
          supplémentaire pour ce composant côté client.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4">
          <h2 className="font-bold">Utilisateurs (Server Component)</h2>
          <p className="text-sm opacity-90">{users.length} utilisateurs trouvés</p>
        </div>

        <div className="divide-y">
          {users.map((user, index) => (
            <div key={user.id} className="p-4 hover:bg-purple-50 transition">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
                <div className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                  ID: {user.id}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="p-4 bg-green-50 border border-green-200 rounded">
          <h3 className="font-semibold text-green-900 mb-2">✅ Avantages</h3>
          <ul className="text-sm text-green-800 space-y-1">
            <li>✓ Moins de JS au client</li>
            <li>✓ Pas de re-render côté client</li>
            <li>✓ Accès direct à la DB</li>
            <li>✓ Plus sécurisé</li>
          </ul>
        </div>

        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
          <h3 className="font-semibold text-yellow-900 mb-2">💡 Cas d'usage</h3>
          <ul className="text-sm text-yellow-800 space-y-1">
            <li>✓ Listes statiques</li>
            <li>✓ Affichage de données</li>
            <li>✓ Sans interactivité</li>
            <li>✓ Templates HTML</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
