import { createContext, useCallback, useContext, useState, type ReactElement } from "react";
import { useAuth } from "./AuthContext";
import { getProfile, getUserProfile, getUserPosts, getBookmarks } from "../services/userService";
import type { UserProfile } from "../types/profile";
import type { Post } from "../types/post";

// بيتعامل مع الحالتين: array من الـ ids أو array من objects
function toIds(list: unknown[]): string[] {
  return list.map((item) =>
    typeof item === "string" ? item : (item as { _id: string })._id
  );
}

function useProfileData() {
  const { setUser: setMe } = useAuth();

  const [user, setUser] = useState<UserProfile | null>(null);
  const [isOwnProfile, setIsOwnProfile] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [myPosts, setMyPosts] = useState<Post[]>([]);
  const [savedPosts, setSavedPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<"posts" | "saved">("posts");
  const [error, setError] = useState(false);

  const fetchData = useCallback(
    async (userId?: string) => {
      setUser(null);
      setError(false);
      setActiveTab("posts");

      try {
        const me = await getProfile();
        setMe(me); // بيحدّث بياناتك في AuthContext
        const own = !userId || userId === me._id;
        const profile = own ? me : await getUserProfile(userId);

        setUser(profile);
        setIsOwnProfile(own);
        setIsFollowing(toIds(me.following).includes(profile._id));

        const [posts, saved] = await Promise.all([
          getUserPosts(profile._id),
          own ? getBookmarks() : Promise.resolve([] as Post[]),
        ]);
        setMyPosts(posts);
        setSavedPosts(saved);
      } catch (err) {
        console.error("Error fetching profile data:", err);
        setError(true);
      }
    },
    [setMe]
  );

  return {
    fetchData, user, setUser, isOwnProfile, isFollowing, setIsFollowing,
    myPosts, savedPosts, activeTab, setActiveTab, error,
  };
}

const UserContext = createContext<ReturnType<typeof useProfileData> | null>(null);

export function UserContextProvider({ children }: { children: ReactElement }) {
  const value = useProfileData();
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useProfile() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useProfile must be used inside UserContextProvider");
  return context;
}