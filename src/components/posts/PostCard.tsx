import { useState } from "react";
import {
  Globe,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Share2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { Post } from "../../types/post";
import EditPost from "./EditPost";
interface PostCardProps {
  post: Post;
  fetchPosts: () => Promise<void>;
}
import { AlertDialog, Dropdown, Label, Button, Spinner } from "@heroui/react";
import toast from "react-hot-toast";
import { deletePost } from "../../services/postService";
import AddComment from "./AddComment";
import CommentItem from "./CommentItem";

export default function PostCard({ post, fetchPosts }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const { user: me } = useAuth();
  const [isEditing, setIsEditing] = useState(false);


  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
const [isDeleting, setIsDeleting] = useState(false);

async function handleDelete() {
  setIsDeleting(true);
  try {
    await deletePost(post._id);
    setIsDeleteOpen(false);
    toast.success("Post deleted successfully");
    await fetchPosts();
  } catch (error) {
    console.error("Error deleting post:", error);
    toast.error("Failed to delete post");
  } finally {
    setIsDeleting(false);
  }
}

  if (isEditing) {
  return (
    <EditPost
      post={post}
      fetchPosts={fetchPosts}
      onClose={() => setIsEditing(false)}
    />
  );
}

  return (
    <div className="mb-4 w-full overflow-hidden rounded-2xl bg-white shadow-md sm:mb-5 sm:rounded-3xl sm:shadow-lg">
      {/* Header */}
      <div className="flex items-start gap-2 p-3 pb-2 sm:gap-3 sm:p-4 sm:pb-3">
        <Link to={`/profile/${post.user._id}`} className="shrink-0">
          <img
            src={post.user.photo}
            alt={post.user.name}
            className="size-9 rounded-full object-cover sm:size-10"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <Link
            to={`/profile/${post.user._id}`}
            className="block truncate text-sm font-bold text-slate-900 hover:underline"
          >
            {post.user.name}
          </Link>

          <Link
            to={`/profile/${post.user._id}`}
            className="block truncate text-xs text-slate-400 hover:underline"
          >
            @{post.user.username}
          </Link>

          <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
            <span>
              {new Date(post.createdAt).toLocaleString("en-GB", {
                dateStyle: "full",
                timeStyle: "short",
              })}
            </span>
            <span>·</span>
            <Globe size={12} />
            <span>{post.privacy}</span>
          </div>
        </div>

        {me?._id === post.user._id && (
          <Dropdown>
            <Button aria-label="Menu" variant="ghost" isIconOnly>
              <MoreHorizontal size={20} />
            </Button>

            <Dropdown.Popover>
              <Dropdown.Menu>
                <Dropdown.Item id="edit-post" textValue="Edit Post"  onClick={() => setIsEditing(true)}>
                  <Label>Edit Post</Label>
                </Dropdown.Item>

                <Dropdown.Item
  id="delete-post"
  textValue="Delete Post"
  variant="danger"
  onAction={() => setIsDeleteOpen(true)}
>
  <Label>Delete Post</Label>
</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        )}
      </div>

      {/* Body */}
      {post.body && (
        <div className="break-words px-3 pb-3 text-sm leading-6 text-slate-800 sm:px-4">
          {post.body}
        </div>
      )}

      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="max-h-[300px] w-full object-cover sm:max-h-[500px]"
        />
      )}

      {/* Shared Post */}
      {post.sharedPost && (
        <div className="mx-3 mb-3 overflow-hidden rounded-xl border border-slate-200 sm:mx-4 sm:rounded-2xl">
          <div className="flex items-center gap-2 p-3">
            <Link
              to={`/profile/${post.sharedPost.user._id}`}
              className="shrink-0"
            >
              <img
                src={post.sharedPost.user.photo}
                alt={post.sharedPost.user.name}
                className="size-8 rounded-full object-cover sm:size-9"
              />
            </Link>

            <div className="min-w-0">
              <Link
                to={`/profile/${post.sharedPost.user._id}`}
                className="block truncate text-sm font-bold text-slate-900 hover:underline"
              >
                {post.sharedPost.user.name}
              </Link>
              <Link
                to={`/profile/${post.sharedPost.user._id}`}
                className="block truncate text-xs text-slate-400 hover:underline"
              >
                @{post.sharedPost.user.username}
              </Link>
            </div>
          </div>

          {post.sharedPost.body && (
            <p className="break-words px-3 pb-3 text-sm text-slate-800">
              {post.sharedPost.body}
            </p>
          )}

          {post.sharedPost.image && (
            <img
              src={post.sharedPost.image}
              alt="Shared post"
              className="max-h-[250px] w-full object-cover sm:max-h-[400px]"
            />
          )}
        </div>
      )}

      {/* Counts */}
      <div className="flex items-center justify-between px-3 py-2.5 text-xs text-slate-500 sm:px-4 sm:py-3">
        <div className="flex items-center gap-1">
          <span className="flex size-5 items-center justify-center rounded-full bg-blue-500">
            <ThumbsUp size={12} className="text-white" fill="white" />
          </span>

          <span>{post.likesCount} likes</span>
        </div>

        <div className="flex gap-2 sm:gap-3">
          <span>{post.commentsCount} comments</span>
          <span>{post.sharesCount} shares</span>
        </div>
      </div>

      <div className="mx-3 border-t border-slate-200 sm:mx-4" />

      {/* Actions */}
      <div className="flex items-center justify-around px-1 py-1 sm:px-2">
        <button
          onClick={() => setIsLiked((prev) => !prev)}
          className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition sm:gap-2 sm:py-2.5 sm:text-sm ${
            isLiked ? "text-blue-500" : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <ThumbsUp className="size-4 sm:size-[18px]" />
          Like
        </button>

        <Link
          to={`/postDetails/${post.id}`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 sm:gap-2 sm:py-2.5 sm:text-sm"
        >
          <MessageCircle className="size-4 sm:size-[18px]" />
          Comment
        </Link>

        <button className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 sm:gap-2 sm:py-2.5 sm:text-sm">
          <Share2 className="size-4 sm:size-[18px]" />
          Share
        </button>
      </div>

      <div className="mx-3 border-t border-slate-200 sm:mx-4" />

      {post.topComment && (
  <div className="px-3 pt-3 sm:px-4">
    <CommentItem
      postId={post._id}
      comment={post.topComment}
      refresh={fetchPosts}
    />
    <Link
      to={`/postDetails/${post.id}`}
      className="ml-9 text-sm font-semibold text-slate-500 sm:ml-10"
    >
      View more comments
    </Link>
  </div>
)}

<AddComment postId={post._id} refresh={fetchPosts} />
       <AlertDialog.Backdrop
        isOpen={isDeleteOpen}
        onOpenChange={(open) => !isDeleting && setIsDeleteOpen(open)}
      >
      <AlertDialog.Container>
    <AlertDialog.Dialog className="sm:max-w-[400px]">
      <AlertDialog.Header>
        <AlertDialog.Icon status="danger" />
        <AlertDialog.Heading>Delete this post?</AlertDialog.Heading>
      </AlertDialog.Header>

      <AlertDialog.Body>
        <p>This can't be undone.</p>
      </AlertDialog.Body>

      <AlertDialog.Footer>
        <Button slot="close" variant="tertiary" isDisabled={isDeleting}>
          Cancel
        </Button>
        <Button variant="danger" onPress={handleDelete} isDisabled={isDeleting}>
          {isDeleting ? <Spinner size="sm" color="current" /> : "Delete"}
        </Button>
      </AlertDialog.Footer>
    </AlertDialog.Dialog>
  </AlertDialog.Container>
</AlertDialog.Backdrop>
    </div>
  );
}