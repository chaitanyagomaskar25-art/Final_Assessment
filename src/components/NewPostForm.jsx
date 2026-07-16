import { Form, useNavigation } from "react-router-dom";

export default function NewPostForm() {
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  return (
    <div
      style={{
        marginBottom: "30px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "20px",
      }}
    >
      <h2>Create New Post</h2>

      <Form method="post">
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            name="title"
            placeholder="Post Title"
            required
            style={{
              width: "90%",
              padding: "10px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <textarea
            name="deatils"
            rows="5"
            placeholder="What's on your mind?"
            required
            style={{
              width: "90%",
              padding: "10px",
            }}
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Posting..." : "Post"}
        </button>
      </Form>
    </div>
  );
}