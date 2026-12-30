import { useEffect, useState } from "react";
import Sidebar from "../components/posts/Sidebar";
import PostCard from "../components/posts/PostCard";
import SuggestionsSidebar from "../components/posts/SuggestionsSidebar";
import { getPosts } from "../services/postService";
import type { Post } from "../types/post";
import { PostSkeleton } from "../components/posts/PostSkeleton";
import AddPost from "../components/posts/AddPost";

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
async function fetchPosts() {
      try {
        const { data } = await getPosts();
        setPosts(data.data.posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    }
  useEffect(() => {
    

    fetchPosts();
  }, []);

  return (
    
    <>
    <title>Feed</title>
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-5 lg:grid-cols-[256px_1fr] xl:grid-cols-[256px_1fr_320px]">
      <aside className="hidden lg:block">
        <div className="sticky top-20">
          <Sidebar />
        </div>
      </aside>

      <main className="min-w-0 space-y-5">
        <AddPost fetchPosts={fetchPosts} />
        {posts.length === 0 ? <PostSkeleton /> : posts.map((post) => <PostCard key={post._id} post={post} fetchPosts={fetchPosts} />)}
        
      </main>

      <aside className="hidden xl:block">
        <div className="sticky top-20">
          <SuggestionsSidebar />
        </div>
      </aside>
    </div>
    </>
  );
}