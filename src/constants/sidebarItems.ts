import { Newspaper, Sparkles, Globe, Bookmark } from "lucide-react";

export const sidebarItems = [
  { label: "Feed", icon: Newspaper, to: "/" },
  { label: "My Posts", icon: Sparkles, to: "/my-posts" },
  { label: "Community", icon: Globe, to: "/community" },
  { label: "Saved", icon: Bookmark, to: "/saved" },
];