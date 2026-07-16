import { useEffect, useRef } from "react";

export default function Modal({
  post,
  onClose,
}) {
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          width: "400px",
          borderRadius: "8px",
        }}
      >
        <h2>Reply to Post</h2>

        <p>
          <strong>{post.title}</strong>
        </p>

        <input
          ref={inputRef}
          type="text"
          placeholder="Write your reply..."
          style={{
            width: "90%",
            padding: "10px",
            marginTop: "15px",
          }}
        />

        <div style={{ marginTop: "20px" }}>
          <button onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}