import { getCurrentUser } from "../API/user";

export async function loader() {
  try {
    const user = await getCurrentUser();

    return user;
  } catch (error) {
    throw new Response("Unable to load user profile", {
      status: 500,
      statusText: error.message,
    });
  }
} 