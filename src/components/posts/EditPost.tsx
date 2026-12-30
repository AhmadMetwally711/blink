import { Image, X } from "lucide-react";
import { Spinner } from "@heroui/react";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { updatePost } from "../../services/postService";
import { useAuth } from "../../context/AuthContext";
import type { Post } from "../../types/post";

const defaultPhoto =
  "https://route-posts.routemisr.com/uploads/default-profile.png";

export default function EditPost({
  post,
  fetchPosts,
  onClose,
}: {
  post: Post;
  fetchPosts: () => Promise<void>;
  onClose: () => void;
}) {
  const { user } = useAuth();
  const [postBody, setPostBody] = useState(post.body ?? "");
  const [newImage, setNewImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isImageRemoved, setIsImageRemoved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // الصورة الجديدة ليها الأولوية، وبعدها القديمة لو متمسحتش
  const imageUrl = previewUrl || (isImageRemoved ? "" : (post.image ?? ""));

  const hasChanges =
    postBody.trim() !== (post.body ?? "").trim() ||
    newImage !== null ||
    isImageRemoved;
  const isEmpty = !postBody.trim() && !imageUrl;

  // نظف الـ object URL لما الصورة تتغير أو الكومبوننت يتقفل
  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function handlePostImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setNewImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setIsImageRemoved(false);
    }
    e.target.value = "";
  }

  function removeImage() {
    setNewImage(null);
    setPreviewUrl("");
    setIsImageRemoved(Boolean(post.image));
  }

  async function handleUpdate() {
    if (isEmpty || !hasChanges) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append("body", postBody.trim());
    if (newImage) formData.append("image", newImage);
    // اتأكد من اسم الحقل ده من الـ API بتاعك
    else if (isImageRemoved) formData.append("removeImage", "true");

    try {
      await updatePost(post._id, formData);
      await fetchPosts();
      toast.success("Post updated successfully");
      onClose();
    } catch (error) {
      toast.error("Failed to update post");
      console.error("Error updating post:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mb-5 rounded-3xl bg-white shadow-lg">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 pb-3">
        <img
          src={user?.photo || defaultPhoto}
          alt={user?.name || "User"}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-900">{user?.name}</p>
          <p className="text-xs text-slate-500">Edit post</p>
        </div>

        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          disabled={isLoading}
          className="cursor-pointer rounded-full p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
        >
          <X size={18} />
        </button>
      </div>

      {/* Composer */}
      <div className="px-4 pb-3">
        <textarea
          aria-label="Post text"
          rows={4}
          autoFocus
          className="w-full resize-none rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          value={postBody}
          onChange={(e) => setPostBody(e.target.value)}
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
        <label className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
          <Image size={18} className="text-green-500" />
          {imageUrl ? "Change photo" : "Add photo"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePostImage}
          />
        </label>

        <div className="mr-2 flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleUpdate}
            disabled={isLoading || isEmpty || !hasChanges}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? <Spinner size="sm" color="current" /> : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}