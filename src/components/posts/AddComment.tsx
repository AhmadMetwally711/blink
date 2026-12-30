import { useState } from "react";
import { Send } from "lucide-react";
import { Spinner } from "@heroui/react";
import toast from "react-hot-toast";
import { createComment } from "../../services/commentService";

export default function AddComment({
  postId,
  refresh,
}: {
  postId: string;
  refresh: () => Promise<void>;
}) {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || isLoading) return;

    setIsLoading(true);
    try {
      await createComment(postId, content.trim());
      setContent("");
      await refresh();
      toast.success("Comment added");
    } catch (error) {
      console.error("Error adding comment:", error);
      toast.error("Failed to add comment");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-3 sm:p-4">
      <input
        aria-label="Comment"
        placeholder="Write a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-2 text-sm outline-none"
      />
      <button
        type="submit"
        aria-label="Send comment"
        disabled={isLoading || !content.trim()}
        className="rounded-full bg-blue-500 p-2.5 text-white disabled:opacity-50"
      >
        {isLoading ? <Spinner size="sm" color="current" /> : <Send size={16} />}
      </button>
    </form>
  );
}