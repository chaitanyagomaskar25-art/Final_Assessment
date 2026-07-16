import React, { useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likePost } from "../API/post";

function Post({ post, onReply }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: likePost,

    onMutate: async (postId) => {
      await queryClient.cancelQueries({
        queryKey: ["posts"],
      });

      const previousPosts = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            posts: page.posts.map((p) =>
              p.id === postId
                ? {
                    ...p,
                    reactions: {
                      ...p.reactions,
                      likes: p.reactions.likes + 1,
                    },
                  }
                : p
            ),
          })),
        };
      });

      return { previousPosts };
    },

    onError: (err, variables, context) => {
      queryClient.setQueryData(["posts"], context.previousPosts);
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
    },
  });

  const handleLike = useCallback(() => {
    mutation.mutate(post.id);
  }, [mutation, post.id]);

  const handleReply = useCallback(() => {
    onReply(post);
  }, [onReply, post]);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        marginBottom: "15px",
        borderRadius: "8px",
      }}
    >
      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <p> Likes: {post.reactions?.likes || 0}</p>

      <button onClick={handleLike}>Like</button>

      <button
        onClick={handleReply}
        style={{ marginLeft: "10px" }}
      >
        Reply
      </button>
    </div>
  );
}

export default React.memo(Post);