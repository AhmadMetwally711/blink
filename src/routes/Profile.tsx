import { Mail, Users, FileText, Bookmark, Camera, UserPlus, UserCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Skeleton } from "@heroui/react";
import toast from "react-hot-toast";
import PostCard from "../components/posts/PostCard";
import { toggleFollow } from "../services/userService";
import { useProfile } from "../context/UserContext";

export default function Profile() {
  const { userId } = useParams();
  const {
    fetchData, user, setUser, isOwnProfile, isFollowing, setIsFollowing,
    myPosts, savedPosts, activeTab, setActiveTab, error,
  } = useProfile();
  const [isFollowLoading, setIsFollowLoading] = useState(false);

  useEffect(() => {
    fetchData(userId);
  }, [userId, fetchData]);

  async function handleFollow() {
    if (!user) return;

    setIsFollowLoading(true);
    try {
      await toggleFollow(user._id);
      setUser({
        ...user,
        followersCount: user.followersCount + (isFollowing ? -1 : 1),
      });
      setIsFollowing((prev) => !prev);
    } catch (err) {
      console.error("Error toggling follow:", err);
      toast.error("Something went wrong");
    } finally {
      setIsFollowLoading(false);
    }
  }

  if (error) {
    return (
      <p className="p-6 text-center text-red-500">Failed to load profile.</p>
    );
  }

  if (!user) {
    return (
      <main>
        <div className="mx-auto max-w-7xl p-6">
          <div className="overflow-hidden rounded-3xl bg-white pb-10 shadow-lg">
            <Skeleton className="h-80 w-full" />

            <div className="relative mx-12 -mt-24 rounded-3xl bg-white p-8 shadow-lg">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="flex items-center gap-5">
                  <Skeleton className="h-32 w-32 shrink-0 rounded-full" />
                  <div className="space-y-3">
                    <Skeleton className="h-9 w-56 rounded-lg" />
                    <Skeleton className="h-5 w-32 rounded-lg" />
                    <Skeleton className="h-8 w-36 rounded-full" />
                  </div>
                </div>

                <div className="flex gap-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-24 w-36 rounded-2xl" />
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-5">
                <Skeleton className="col-span-2 h-48 rounded-2xl" />
                <div className="flex flex-col gap-5">
                  <Skeleton className="flex-1 rounded-2xl" />
                  <Skeleton className="flex-1 rounded-2xl" />
                </div>
              </div>
            </div>
          </div>

          <Skeleton className="mt-5 h-20 w-full rounded-3xl" />

          <div className="mt-5 space-y-4 rounded-3xl bg-white p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-32 rounded-lg" />
                <Skeleton className="h-3 w-20 rounded-lg" />
              </div>
            </div>
            <Skeleton className="h-4 w-3/4 rounded-lg" />
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        </div>
      </main>
    );
  }

  const currentPosts = activeTab === "posts" ? myPosts : savedPosts;

  return (
    <>
    <title>Profile</title>
    <main>
      <div className="mx-auto max-w-7xl p-6">
        {/* Header card */}
        <div className="overflow-hidden rounded-3xl bg-white pb-10 shadow-lg">
          {/* Cover */}
          <div className="relative h-80 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-400">
            {user.cover && (
              <img
                src={user.cover}
                alt="Cover"
                className="h-full w-full object-cover"
              />
            )}

            {isOwnProfile && (
              <button className="absolute right-6 top-6 flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900/50 px-4 py-2.5 text-sm font-bold text-white backdrop-blur hover:bg-slate-900/70">
                <Camera size={18} />
                Add cover
              </button>
            )}
          </div>

          {/* Profile card */}
          <div className="relative mx-12 -mt-24 rounded-3xl bg-gradient-to-b from-slate-50 to-white p-8 shadow-lg">
            {/* Identity + stats */}
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-center gap-5">
                {user.photo ? (
                  <img
                    src={user.photo}
                    alt={user.name}
                    className="h-32 w-32 shrink-0 rounded-full bg-slate-200 object-cover ring-8 ring-white"
                  />
                ) : (
                  <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-slate-200 text-5xl font-bold text-slate-600 ring-8 ring-white">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}

                <div>
                  <h2 className="text-4xl font-bold text-slate-900">
                    {user.name}
                  </h2>
                  <p className="text-xl text-slate-400">@{user.username}</p>

                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span className="flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-500">
                      <Users size={16} />
                      Blink member
                    </span>

                    {!isOwnProfile && (
                      <button
                        onClick={handleFollow}
                        disabled={isFollowLoading}
                        className={`flex cursor-pointer items-center gap-2 rounded-full px-5 py-1.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                          isFollowing
                            ? "bg-slate-200 text-slate-700 hover:bg-slate-300"
                            : "bg-blue-500 text-white hover:bg-blue-600"
                        }`}
                      >
                        {isFollowing ? (
                          <>
                            <UserCheck size={16} />
                            Following
                          </>
                        ) : (
                          <>
                            <UserPlus size={16} />
                            Follow
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="min-w-36 rounded-2xl border border-slate-100 bg-white px-6 py-4 text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    Followers
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">
                    {user.followersCount}
                  </p>
                </div>

                <div className="min-w-36 rounded-2xl border border-slate-100 bg-white px-6 py-4 text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    Following
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">
                    {user.followingCount}
                  </p>
                </div>

                {isOwnProfile && (
                  <div className="min-w-36 rounded-2xl border border-slate-100 bg-white px-6 py-4 text-center shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                      Bookmarks
                    </p>
                    <p className="mt-1 text-3xl font-bold text-slate-900">
                      {user.bookmarksCount}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="mt-6 grid grid-cols-3 gap-5">
              {/* About */}
              <div className="col-span-2 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                <h3 className="font-bold text-slate-900">About</h3>

                <div className="mt-4 flex items-center gap-3 text-slate-700">
                  <Mail size={18} className="text-slate-500" />
                  {user.email}
                </div>

                <div className="mt-3 flex items-center gap-3 text-slate-700">
                  <Users size={18} className="text-slate-500" />
                  Active on Blink
                </div>
              </div>

              {/* Counters */}
              <div className="col-span-1 flex flex-col gap-5">
                <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-900">
                    {isOwnProfile ? "My posts" : "Posts"}
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">
                    {myPosts.length}
                  </p>
                </div>

                {isOwnProfile && (
                  <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-900">
                      Saved posts
                    </p>
                    <p className="mt-1 text-3xl font-bold text-slate-900">
                      {savedPosts.length}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex items-center justify-between rounded-3xl bg-white p-3 shadow-lg">
          <div className="flex items-center gap-1 rounded-2xl bg-slate-100 p-1">
            <button
              onClick={() => setActiveTab("posts")}
              className={`flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-base font-bold ${
                activeTab === "posts"
                  ? "bg-white text-blue-500 shadow-sm"
                  : "text-slate-700 hover:bg-slate-200"
              }`}
            >
              <FileText size={20} />
              {isOwnProfile ? "My Posts" : "Posts"}
            </button>

            {isOwnProfile && (
              <button
                onClick={() => setActiveTab("saved")}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-base font-bold ${
                  activeTab === "saved"
                    ? "bg-white text-blue-500 shadow-sm"
                    : "text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Bookmark size={20} />
                Saved
              </button>
            )}
          </div>

          <span className="mr-3 rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-500">
            {currentPosts.length}
          </span>
        </div>

        {/* Posts */}
        <div className="mt-5">
          {currentPosts.length === 0 ? (
            <div className="rounded-3xl bg-white p-6 text-slate-500 shadow-lg">
              {activeTab === "saved"
                ? "No saved posts yet."
                : isOwnProfile
                  ? "You have not posted yet."
                  : "No posts yet."}
            </div>
          ) : (
           currentPosts.map((post) => (
  <PostCard
    key={post._id}
    post={post}
    fetchPosts={() => fetchData(userId)}
  />
))
          )}
        </div>
      </div>
    </main>
    </>
  );
}