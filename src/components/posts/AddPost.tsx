import { Lock, ChevronDown, Image, Smile, Send, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Spinner } from "@heroui/react";
import toast from "react-hot-toast";
import { addPost } from "../../services/postService";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const defaultPhoto =
  "https://route-posts.routemisr.com/uploads/default-profile.png";

export default function AddPost({
  fetchPosts,
}: {
  fetchPosts: () => Promise<void>;
}) {
  const { user } = useAuth();
  const [postBody, setPostBody] = useState("");
  const [postImage, setPostImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

 

  function handlePostBody(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setPostBody(e.target.value);
  }

  function handlePostImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPostImage(file);
      setImageUrl(URL.createObjectURL(file));
    }
    e.target.value = "";
  }

  function removeImage() {
    setImageUrl("");
    setPostImage(null);
  }

  async function handlePostSubmit() {
    if (!postBody.trim() && !postImage) return;

    setIsLoading(true);
    const formData = new FormData();
    if (postBody.trim()) formData.append("body", postBody);
    if (postImage) formData.append("image", postImage);

    try {
      await addPost(formData);
      setPostBody("");
      removeImage();
      await fetchPosts();
      toast.success("Post added successfully");
    } catch (error) {
      toast.error("Failed to add post");
      console.error("Error adding post:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mb-5 rounded-3xl bg-white shadow-lg">
      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-3">
        <Link to="/profile" className="shrink-0">
          <img
            src={user?.photo || defaultPhoto}
            alt={user?.name || "User"}
            className="h-10 w-10 rounded-full object-cover"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <Link
            to="/profile"
            className="text-sm font-bold text-slate-900 hover:underline"
          >
            {user?.name}
          </Link>

          {/* Privacy */}
          <button
            type="button"
            className="mt-1 flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
          >
            <Lock size={12} />
            Only me
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Composer */}
      <div className="px-4 pb-3">
        <textarea
          placeholder={
            user ? `What's on your mind, ${user.name}?` : "What's on your mind?"
          }
          rows={4}
          className="w-full resize-none rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          value={postBody}
          onChange={handlePostBody}
        />
      </div>

      <div className="mx-4 border-t border-slate-200" />

      {/* Image Preview */}
      {imageUrl && (
        <div className="relative mx-4 mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 p-3">
          <img
            src={imageUrl}
            alt="Post Preview"
            className="max-h-80 w-full bg-slate-50 object-contain"
          />

          <button
            type="button"
            aria-label="Remove image"
            className="absolute right-2 top-2 cursor-pointer rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            onClick={removeImage}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between px-2 py-2">
        <div className="flex items-center">
          <label className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Image size={18} className="text-green-500" />
            Photo/video
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePostImage}
            />
          </label>

          <button
            type="button"
            className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Smile size={18} className="text-amber-400" />
            Feeling/activity
          </button>
        </div>

        <button
          type="button"
          onClick={handlePostSubmit}
          disabled={isLoading || (!postBody.trim() && !postImage)}
          className="mr-2 flex cursor-pointer items-center gap-2 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <Spinner size="sm" color="current" />
          ) : (
            <>
              Post
              <Send size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}