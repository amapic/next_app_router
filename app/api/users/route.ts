/**
 * 🧰 API Route Example
 * 
 * Cet endpoint peut être appelé comme une API REST classique:
 * GET /api/users
 * GET /api/users/123
 * POST /api/users
 */

interface User {
  id: number;
  name: string;
  email: string;
}

const mockUsers: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
];

export async function GET(request: Request) {
  // Récupère les paramètres de la requête
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  // Si un ID est spécifié, retourner cet utilisateur
  if (id) {
    const user = mockUsers.find((u) => u.id === parseInt(id));
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }
    return Response.json(user);
  }

  // Sinon, retourner tous les utilisateurs
  return Response.json({
    success: true,
    message: "Tous les utilisateurs",
    data: mockUsers,
    count: mockUsers.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validation simple
    if (!body.name || !body.email) {
      return Response.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Créer un nouvel utilisateur
    const newUser: User = {
      id: Math.max(...mockUsers.map((u) => u.id)) + 1,
      name: body.name,
      email: body.email,
    };

    mockUsers.push(newUser);

    return Response.json(
      {
        success: true,
        message: "Utilisateur créé",
        data: newUser,
      },
      { status: 201 }
    );
  } catch (error) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}
