import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div
      style={{
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1>Oops! Something went wrong.</h1>

      <p>
        {error?.statusText ||
          "An unexpected error occurred."}
      </p>

      <Link to="/">Back to Feed</Link>
    </div>
  );
}