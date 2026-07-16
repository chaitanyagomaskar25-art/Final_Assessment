const BASE_URL = "https://dummyjson.com/users";

export async function getCurrentUser() {
  const response = await fetch(`${BASE_URL}/1`);

  if (!response.ok) {
    throw new Error("Failed to fetch user profile");
  }

  return response.json();
}