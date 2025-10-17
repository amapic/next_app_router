/**
 * ⚙️ DÉMONSTRATION: Server Actions
 * 
 * Les Server Actions permettent d'appeler du code serveur directement
 * depuis un formulaire, sans créer un endpoint API!
 */

'use client';

import { submitContactForm, getSubmissions } from '@/app/server-actions';
import { useState, useTransition } from 'react';

interface FormSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

export default function ServerActionsDemo() {
  const [isPending, startTransition] = useTransition();
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [response, setResponse] = useState<{ success?: boolean; message?: string }>({});
  const [showSubmissions, setShowSubmissions] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const result = await submitContactForm(formData);
        setResponse(result);
        (e.target as HTMLFormElement).reset();
        // Recharger les soumissions
        const updated = await getSubmissions();
        setSubmissions(updated);
      } catch (error: unknown) {
        setResponse({
          success: false,
          message: `❌ Erreur: ${error instanceof Error ? error.message : 'Une erreur est survenue'}`,
        });
      }
    });
  };

  const loadSubmissions = async () => {
    startTransition(async () => {
      const data = await getSubmissions();
      setSubmissions(data);
      setShowSubmissions(!showSubmissions);
    });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">⚙️ Server Actions</h1>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6">
        <p className="text-sm text-gray-700">
          <strong>Ce qu'il se passe :</strong> Le formulaire appelle une Server
          Action directement. Pas d'API Route nécessaire! Le code serveur
          s'exécute en sécurité sur le serveur.
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">📬 Formulaire de contact</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nom
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Votre nom"
              disabled={isPending}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="votre@email.com"
              disabled={isPending}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Votre message..."
              disabled={isPending}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 rounded-lg transition"
          >
            {isPending ? '⏳ Envoi en cours...' : '✉️ Envoyer le formulaire'}
          </button>
        </form>

        {/* Response */}
        {response.message && (
          <div
            className={`mt-4 p-4 rounded-lg ${
              response.success
                ? 'bg-green-100 text-green-800 border border-green-300'
                : 'bg-red-100 text-red-800 border border-red-300'
            }`}
          >
            {response.message}
          </div>
        )}
      </div>

      {/* Submissions List */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">📋 Soumissions</h2>
          <button
            onClick={loadSubmissions}
            disabled={isPending}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition"
          >
            {isPending ? '⏳ Chargement...' : '🔄 Charger les soumissions'}
          </button>
        </div>

        {submissions.length === 0 && showSubmissions ? (
          <p className="text-gray-500 text-center py-8">
            Aucune soumission pour le moment.
          </p>
        ) : showSubmissions ? (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <div
                key={submission.id}
                className="border-l-4 border-blue-500 bg-gradient-to-r from-blue-50 to-transparent p-4 rounded"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-gray-900">{submission.name}</p>
                    <p className="text-sm text-gray-600">{submission.email}</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {new Date(submission.timestamp).toLocaleString('fr-FR')}
                  </p>
                </div>
                <p className="text-gray-700 mt-2">{submission.message}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {/* Info */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-lg">
          <h3 className="font-bold text-amber-900 mb-3">🎯 Caractéristiques</h3>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>✓ Appelé directement du client</li>
            <li>✓ Exécuté côté serveur</li>
            <li>✓ Zéro exposition d'API</li>
            <li>✓ Type-safe avec TypeScript</li>
            <li>✓ Validation côté serveur</li>
          </ul>
        </div>

        <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-lg">
          <h3 className="font-bold text-purple-900 mb-3">💻 Code côté client</h3>
          <code className="text-xs text-purple-800 block bg-purple-100 p-2 rounded">
            {`const result = await submitContactForm(formData);`}
          </code>
          <p className="text-xs text-purple-700 mt-2">
            C'est tout ce qu'il faut! La Server Action gère le reste! ✨
          </p>
        </div>
      </div>
    </div>
  );
}
