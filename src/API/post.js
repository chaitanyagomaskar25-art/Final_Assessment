const BASE_URL = "https://dummyjson.com/posts";

export async function getPosts({ pageParam = 0 }) {
  const limit = 10;

  const response = await fetch(
    `${BASE_URL}?limit=${limit}&skip=${pageParam}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }
  return response.json();
}

export async function likePost(postId) {
  const response = await fetch(`${BASE_URL}/${postId}`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Failed to like post");
  }

  return response.json();
}

export async function createPost(formData) {
  const body = {
    title: formData.get("title"),
    deatils: formData.get("deatils"),
    userId: Date.now(),
  };
  const response = await fetch(`${BASE_URL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to create post");
  }

  return response.json();
}


