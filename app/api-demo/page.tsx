/**
 * 🧰 DÉMONSTRATION: API Routes et Server Actions
 */

'use client';

import { useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function APIRoutesDemo() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [message, setMessage] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data.data);
      setMessage('✅ Utilisateurs chargés!');
    } catch (error) {
      setMessage('❌ Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setMessage('❌ Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setUsers([...users, data.data]);
        setFormData({ name: '', email: '' });
        setMessage('✅ Utilisateur créé!');
      } else {
        setMessage('❌ Erreur lors de la création');
      }
    } catch (error) {
      setMessage('❌ Erreur réseau');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🧰 API Routes et Server Actions</h1>

      <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
        <p className="text-sm text-gray-700">
          <strong>Ce qu'il se passe :</strong> Nous appelons une API Route Next.js
          depuis le client. L'endpoint /api/users gère GET et POST.
        </p>
      </div>

      {/* Message */}
      {message && (
        <div className="mb-4 p-3 bg-blue-100 text-blue-800 rounded-lg">
          {message}
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">➕ Ajouter un utilisateur</h2>
        <form onSubmit={addUser} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Nom
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Jean Dupont"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="jean@example.com"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition"
          >
            {loading ? 'Envoi...' : 'Créer utilisateur'}
          </button>
        </form>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">👥 Liste des utilisateurs</h2>
          <button
            onClick={fetchUsers}
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition"
          >
            {loading ? '⏳ Chargement...' : '🔄 Charger'}
          </button>
        </div>

        {users.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Aucun utilisateur. Cliquez sur "Charger" ou créez-en un.
          </p>
        ) : (
          <div className="space-y-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border-l-4 border-blue-500"
              >
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
                  ID: {user.id}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <h3 className="font-bold text-purple-900 mb-2">📍 API Route</h3>
          <p className="text-sm text-purple-800">
            <code className="bg-purple-100 px-2 py-1 rounded">
              /api/users/route.ts
            </code>
          </p>
          <p className="text-xs text-purple-700 mt-2">
            Gère GET et POST pour les utilisateurs
          </p>
        </div>

        <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
          <h3 className="font-bold text-orange-900 mb-2">⚙️ Server Actions</h3>
          <p className="text-sm text-orange-800">
            Utilisez 'use server' pour appeler du code serveur
          </p>
          <p className="text-xs text-orange-700 mt-2">
            Directement depuis les formulaires (prochaine démo!)
          </p>
        </div>
      </div>
    </div>
  );
}
