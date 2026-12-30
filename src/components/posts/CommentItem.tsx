import { useState } from "react";
import { Link } from "react-router-dom";
import { MoreHorizontal } from "lucide-react";
import { AlertDialog, Button, Dropdown, Label, Spinner } from "@heroui/react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { deleteComment, updateComment } from "../../services/commentService";

interface CommentData {
  _id: string;
  content: string;
  createdAt: string;
  commentCreator: { _id: string; name: string; photo: string };
}

export default function CommentItem({
  postId,
  comment,
  refresh,
}: {
  postId: string;
  comment: CommentData;
  refresh: () => Promise<void>;
}) {
  const { user: me } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const creator = comment.commentCreator;

  function startEditing() {
    setContent(comment.content);
    setIsEditing(true);
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || isLoading) return;

    setIsLoading(true);
    try {
      await updateComment(postId, comment._id, content.trim());
      await refresh();
      setIsEditing(false);
      toast.success("Comment updated");
    } catch (error) {
      console.error("Error updating comment:", error);
      toast.error("Failed to update comment");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete() {
    setIsLoading(true);
    try {
      await deleteComment(postId, comment._id);
      setIsDeleteOpen(false);
      toast.success("Comment deleted");
      await refresh();
    } catch (error) {
      console.error("Error deleting comment:", error);
      toast.error("Failed to delete comment");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mb-3 flex gap-2">
      <Link to={`/profile/${creator._id}`} className="shrink-0">
        <img
          src={creator.photo}
          alt={creator.name}
          className="size-7 rounded-full object-cover sm:size-8"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-1 rounded-2xl bg-slate-100 px-3 py-2">
          <div className="min-w-0 flex-1">
            <Link
              to={`/profile/${creator._id}`}
              className="block truncate text-xs font-bold text-slate-900 hover:underline"
            >
              {creator.name}
            </Link>

            {isEditing ? (
              <form onSubmit={handleUpdate} className="mt-1 space-y-2">
                <input
                  aria-label="Edit comment"
                  autoFocus
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full rounded-xl bg-white px-3 py-1.5 text-sm outline-none"
                />
                <div className="flex gap-3 text-xs font-semibold">
                  <button
                    type="submit"
                    disabled={isLoading || !content.trim()}
                    className="text-blue-500 disabled:opacity-50"
                  >
                    {isLoading ? "Saving..." : "Save"}
                  </button>
                  <button type="button" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <p className="break-words text-sm text-slate-800">
                {comment.content}
              </p>
            )}
          </div>

          {me?._id === creator._id && !isEditing && (
            <Dropdown>
              <Button aria-label="Comment menu" variant="ghost" isIconOnly>
                <MoreHorizontal size={20} />
              </Button>
              <Dropdown.Popover>
                <Dropdown.Menu>
                  <Dropdown.Item
                    id="edit-comment"
                    textValue="Edit Comment"
                    onAction={startEditing}
                  >
                    <Label>Edit Comment</Label>
                  </Dropdown.Item>
                  <Dropdown.Item
                    id="delete-comment"
                    textValue="Delete Comment"
                    variant="danger"
                    onAction={() => setIsDeleteOpen(true)}
                  >
                    <Label>Delete Comment</Label>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          )}
        </div>

        <div className="mt-1 flex gap-3 px-3 text-xs font-medium text-gray-500">
          <button type="button" className="hover:underline">Like</button>
          <button type="button" className="hover:underline">Reply</button>
          <span>{new Date(comment.createdAt).toLocaleDateString("en-GB")}</span>
        </div>
      </div>

      <AlertDialog.Backdrop
        isOpen={isDeleteOpen}
        onOpenChange={(open) => !isLoading && setIsDeleteOpen(open)}
      >
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete this comment?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>This can't be undone.</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary" isDisabled={isLoading}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onPress={handleDelete}
                isDisabled={isLoading}
              >
                {isLoading ? <Spinner size="sm" color="current" /> : "Delete"}
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </div>
  );
}