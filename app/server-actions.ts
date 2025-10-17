/**
 * ⚙️ Server Actions
 * 
 * Une Server Action est une fonction asynchrone marquée avec 'use server'
 * Elle s'exécute UNIQUEMENT sur le serveur et peut être appelée directement
 * depuis un formulaire ou un bouton client.
 */

'use server';

interface FormSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

// Simuler une base de données en mémoire
const submissions: FormSubmission[] = [];

/**
 * Server Action: Traiter un formulaire de contact
 * 
 * Appelée directement depuis le client via formAction
 * Aucun endpoint API nécessaire!
 */
export async function submitContactForm(
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  // Validation côté serveur
  if (!name || !email || !message) {
    throw new Error('Tous les champs sont requis');
  }

  if (!email.includes('@')) {
    throw new Error('Email invalide');
  }

  // Simuler un délai de traitement
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Sauvegarder dans la "base de données"
  const submission: FormSubmission = {
    id: Date.now().toString(),
    name,
    email,
    message,
    timestamp: new Date().toISOString(),
  };

  submissions.push(submission);

  // Vous pourriez ici :
  // - Envoyer un email
  // - Sauvegarder en BDD
  // - Faire une requête à une API externe
  // - Tout cela SANS exposer vos clés API

  return {
    success: true,
    message: `✅ Message reçu! Merci ${name}, nous vous répondrons bientôt.`,
  };
}

/**
 * Server Action: Récupérer les soumissions
 */
export async function getSubmissions(): Promise<FormSubmission[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return submissions;
}
