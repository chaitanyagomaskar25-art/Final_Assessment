import { useInfiniteQuery } from "@tanstack/react-query";
import { getPosts } from "../API/post";
import { useCallback, useState } from "react";

import NewPostForm from "./NewPostForm";
import Post from "./Post";
import Modal from "./Modal";

export default function Feed() {
  const [selectedPost, setSelectedPost] = useState(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    initialPageParam: 0,

    getNextPageParam: (lastPage, pages) => {
      const nextSkip = pages.length * 10;

      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });

  const openReply = useCallback((post) => {
    setSelectedPost(post);
  }, []);

  const closeReply = useCallback(() => {
    setSelectedPost(null);
  }, []);

  if (isLoading) return <h2>Loading posts...</h2>;

  if (error) return <h2>Failed to load posts.</h2>;

  const posts = data.pages.flatMap((page) => page.posts);
  return (
    <>
      <NewPostForm />

      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
          onReply={openReply}
        />
      ))}

      <div style={{ marginTop: "20px" }}>
        {hasNextPage && (
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? "Loading..." : "Load More"}
          </button>
        )}
      </div>

      {selectedPost && (
        <Modal
          post={selectedPost}
          onClose={closeReply}
        />
      )}
    </>
  );
}