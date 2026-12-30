import axios from "axios";
import type { ProfileResponse, UserProfile } from "../types/profile";
import type { Post } from "../types/post";


export async function getProfile(): Promise<UserProfile> {
  const { data } = await axios.get<ProfileResponse>(
    "https://route-posts.routemisr.com/users/profile-data",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return data.data.user;
}

export async function getUserPosts(userId: string): Promise<Post[]> {
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/users/${userId}/posts`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return data.data.posts;
}

export async function getBookmarks(): Promise<Post[]> {
  const { data } = await axios.get(
    "https://route-posts.routemisr.com/users/bookmarks",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return data.data.bookmarks;
}
export async function getUserProfile(userId: string): Promise<UserProfile> {
  const { data } = await axios.get<ProfileResponse>(
    `https://route-posts.routemisr.com/users/${userId}/profile`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return data.data.user;
}
export async function toggleFollow(userId: string) {
  const { data } = await axios.put(
    `https://route-posts.routemisr.com/users/${userId}/follow`,
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return data;
}
export async function changePassword(password: string, newPassword: string) {
  const { data } = await axios.patch(
    "https://route-posts.routemisr.com/users/change-password",
    { password, newPassword },
    { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } },
  );
  return data;
}