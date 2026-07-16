import { redirect } from "react-router-dom";
import { queryClient } from "../queryClient";
import { createPost } from "../API/post";

export async function action({ request }) {
  try {
    const formData = await request.formData();

    await createPost(formData);
    return redirect("/");
  } catch (error) {
    throw new Response("Failed to create post", {
      status: 500,
      statusText: error.message,
    });
  }
}