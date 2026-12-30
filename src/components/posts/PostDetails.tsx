import {
  Globe,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Share2,
  X,
  Smile,
  Send,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import { Spinner } from "@heroui/react";
import toast from "react-hot-toast";
import { getPostDetails } from "../../services/postService";
import { createComment, getComments } from "../../services/commentService";
import { useAuth } from "../../context/AuthContext";
import type { Comment, Post } from "../../types/post";
import { PostSkeleton } from "./PostSkeleton";
import CommentItem from "./CommentItem";

const defaultPhoto =
  "https://route-posts.routemisr.com/uploads/default-profile.png";

export default function PostDetails() {
  const { postId } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);

  // بتتنادى أول مرة، وبعد أي إضافة أو تعديل أو مسح
  const loadData = useCallback(async () => {
    if (!postId) return;

    async function fetchPost(id: string) {
      try {
        const { data } = await getPostDetails(id);
        setPost(data.data.post);
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    }

    async function fetchComments(id: string) {
      try {
        const { data } = await getComments(id);
        setComments(data.data.comments);
      } catch (error) {
        console.error("Error fetching comments:", error);
      }
    }

    await Promise.all([fetchPost(postId), fetchComments(postId)]);
  }, [postId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!postId || !content.trim() || isSending) return;

    setIsSending(true);
    try {
      await createComment(postId, content.trim());
      setContent("");
      await loadData();
      toast.success("Comment added");
    } catch (error) {
      console.error("Error adding comment:", error);
      toast.error("Failed to add comment");
    } finally {
      setIsSending(false);
    }
  }

  if (!post) {
    return <PostSkeleton />;
  }

  const displayPost = post.sharedPost || post;

  return (
    <div className="flex items-start gap-3 bg-gray-100 p-4">
      {/* Close */}
      <Link
        to="/feed"
        className="mt-2 shrink-0 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </Link>

      <div className="flex h-[calc(100vh-7rem)] min-w-0 flex-1 overflow-hidden rounded-xl bg-white shadow-sm">
        {/* Left: Post Image / Content */}
        <div className="flex flex-1 items-center justify-center bg-gray-900">
          {displayPost.image ? (
            <img
              src={displayPost.image}
              alt="Post attachment"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <p className="max-w-xl px-8 text-center text-xl leading-relaxed text-white">
              {displayPost.body || "No post content"}
            </p>
          )}
        </div>

        {/* Right: Post Details */}
        <div className="flex w-full max-w-md flex-col border-l border-gray-200">
          {/* Header */}
          <div className="flex items-start gap-3 border-b border-gray-200 p-4">
            <img
              src={post.user.photo}
              alt={post.user.name}
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-[15px] font-semibold text-gray-900">
                {post.user.name}
              </h3>
              <p className="truncate text-sm text-gray-500">
                @{post.user.username}
              </p>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                <span>{new Date(post.createdAt).toLocaleString()}</span>
                <span>·</span>
                <Globe className="h-3 w-3" />
                <span>{post.privacy}</span>
              </div>
            </div>

            <button
              type="button"
              className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
              aria-label="More options"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {post.body && (
              <p className="text-[15px] leading-relaxed text-gray-900">
                {post.body}
              </p>
            )}

            {/* Shared Post */}
            {post.sharedPost && (
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 p-3">
                  <img
                    src={post.sharedPost.user.photo}
                    alt={post.sharedPost.user.name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">
                      {post.sharedPost.user.name}
                    </h4>
                    <p className="text-xs text-gray-500">
                      @{post.sharedPost.user.username}
                    </p>
                  </div>
                </div>

                {post.sharedPost.body && (
                  <p className="px-3 pb-3 text-sm text-gray-800">
                    {post.sharedPost.body}
                  </p>
                )}

                {post.sharedPost.image && (
                  <img
                    src={post.sharedPost.image}
                    alt="Shared post"
                    className="max-h-80 w-full object-cover"
                  />
                )}
              </div>
            )}

            {/* Stats */}
            <div className="flex items-center justify-between py-2.5 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-white">
                  <ThumbsUp className="h-3 w-3 fill-white" />
                </span>
                <span>{post.likesCount}</span>
              </div>

              <div className="flex items-center gap-3">
                <span>{post.commentsCount} comments</span>
                <span>{post.sharesCount} shares</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex border-t border-b border-gray-200 py-1">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
                <ThumbsUp className="h-5 w-5" />
                Like
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
                <MessageCircle className="h-5 w-5" />
                Comment
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
                <Share2 className="h-5 w-5" />
                Share
              </button>
            </div>

            {/* Comments */}
            {comments.length === 0 ? (
              <p className="text-center text-sm text-gray-400">
                No comments yet.
              </p>
            ) : (
              comments.map((comment) => (
                <CommentItem
                  key={comment._id}
                  postId={post._id}
                  comment={comment}
                  refresh={loadData}
                />
              ))
            )}
          </div>

          {/* Comment Input */}
          <div className="border-t border-gray-200">
            <form
              onSubmit={handleAddComment}
              className="flex items-center gap-2 p-3"
            >
              <img
                src={user?.photo || defaultPhoto}
                alt={user?.name || "You"}
                className="h-8 w-8 shrink-0 rounded-full object-cover"
              />

              <div className="flex flex-1 items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
                <input
                  type="text"
                  aria-label="Comment"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
                />

                <button
                  type="button"
                  className="text-gray-500 hover:text-gray-700"
                  aria-label="Emoji"
                >
                  <Smile className="h-5 w-5" />
                </button>

                <button
                  type="submit"
                  aria-label="Send comment"
                  disabled={isSending || !content.trim()}
                  className="text-blue-500 hover:text-blue-600 disabled:opacity-40"
                >
                  {isSending ? (
                    <Spinner size="sm" color="current" />
                  ) : (
                    <Send className="h-5 w-5" />
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}