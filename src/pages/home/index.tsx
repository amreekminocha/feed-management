import { useState, useEffect, type FC } from "react";
import { InputBox } from "./input-box";
import { Card } from "./card";
import { useAuthModal, useGlobalState } from "../../hooks";
import type { Post } from "../../types";
import { POSTS_STORAGE_KEY } from "../../constants";

const Home: FC = () => {
  useAuthModal();

  const { currentUser } = useGlobalState();

  const [posts, setPosts] = useState<Post[]>(() => {
    const savedPosts = localStorage.getItem(POSTS_STORAGE_KEY);
    if (savedPosts) {
      try {
        return JSON.parse(savedPosts);
      } catch (error) {
        console.error("Failed to parse saved posts:", error);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  const handleAddPost = (
    post: Omit<Post, "time" | "avatar" | "name" | "id">
  ) => {
    const finalPost = {
      id: Date.now(),
      avatar: `https://avatar.iran.liara.run/public/${currentUser?.id}`,
      name: currentUser?.email || "",
      time: Date.now(),
      ...post,
    };
    setPosts((prev) => [finalPost, ...prev]);
  };

  return (
    <div className="overflow-y-auto">
      <div className="w-[40%] mx-auto flex flex-col gap-6 mt-25 mb-10 overflow-y-auto">
        <InputBox onAddPost={handleAddPost} />
        {posts.map((post) => (
          <Card key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
};

export default Home;
