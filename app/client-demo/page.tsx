'use client';

/**
 * 🧩 DÉMONSTRATION: Client Components
 * 
 * Le marqueur 'use client' indique que ce composant :
 * - S'exécute UNIQUEMENT côté navigateur
 * - Peut utiliser des hooks (useState, useEffect)
 * - Peut gérer des événements utilisateur
 * - Est interactif ! 🎯
 */

import { useState, useEffect } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function ClientComponentDemo() {
  const [count, setCount] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Ce hook ne s'exécute QUE côté client
  useEffect(() => {
    setMounted(true);
    console.log('🎯 Client Component montré au client');
  }, []);

  const products = [
    { id: 1, name: '📱 Téléphone', price: 999 },
    { id: 2, name: '💻 Laptop', price: 1299 },
    { id: 3, name: '⌚ Montre', price: 299 },
  ];

  const addToCart = (product: (typeof products)[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!mounted) return null;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">🧩 Client Components - Interactif</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              darkMode
                ? 'bg-yellow-500 text-gray-900'
                : 'bg-gray-900 text-yellow-500'
            }`}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900 border-l-4 border-blue-500 p-4 mb-6">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Ce qu'il se passe :</strong> Ce composant s'exécute UNIQUEMENT
            côté client. Les interactions sont immédiates, sans latence serveur.
          </p>
        </div>

        {/* Counter */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">⚡ Compteur Interactif</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCount((c) => Math.max(0, c - 1))}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold text-xl hover:bg-gray-100 transition"
            >
              −
            </button>
            <span className="text-6xl font-bold min-w-[120px] text-center">{count}</span>
            <button
              onClick={() => setCount((c) => c + 1)}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold text-xl hover:bg-gray-100 transition"
            >
              +
            </button>
          </div>
        </div>

        {/* Product Listing */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">🛍️ Panier d'Achat</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {products.map((product) => (
              <div
                key={product.id}
                className={`border-2 rounded-lg p-4 transition ${
                  darkMode
                    ? 'border-gray-700 bg-gray-800'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                <p className="text-2xl font-bold text-green-500 mb-4">
                  ${product.price}
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg transition"
                >
                  Ajouter au panier
                </button>
              </div>
            ))}
          </div>

          {/* Cart */}
          <div className={`border-2 rounded-lg p-6 ${
            darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'
          }`}>
            <h3 className="text-xl font-bold mb-4">
              🛒 Panier ({cart.length} articles)
            </h3>
            {cart.length === 0 ? (
              <p className="text-gray-500">Panier vide...</p>
            ) : (
              <>
                <div className="space-y-2 mb-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className={`flex justify-between items-center p-3 rounded ${
                        darkMode ? 'bg-gray-700' : 'bg-white'
                      }`}
                    >
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {item.quantity} × ${item.price} = $
                          {item.quantity * item.price}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3">
                  <p className="text-lg font-bold">
                    Total: <span className="text-green-500">${cartTotal}</span>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="bg-purple-50 dark:bg-purple-900 border border-purple-200 dark:border-purple-700 rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3">✅ Caractéristiques Client</h3>
          <ul className="space-y-2 text-sm">
            <li>✓ Utilise useState et useEffect</li>
            <li>✓ Interactivité immédiate (pas de latence)</li>
            <li>✓ Gère les événements utilisateur</li>
            <li>✓ Re-render rapide côté client</li>
            <li>✓ S'exécute UNIQUEMENT dans le navigateur</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
