import { useEffect, useState } from "react";
import { Dropdown, Label } from "@heroui/react";
import { Home, User, MessageCircle, Menu } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/favicon.svg";
import { sidebarItems } from "../../constants/sidebarItems";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/", label: "Feed", icon: Home },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/notifications", label: "Notifications", icon: MessageCircle, badge: 1 },
];

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches
  );

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

export default function Navbar() {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const { logout, user: me } = useAuth();

  const handleAction = (key: React.Key) => {
    const sidebarItem = sidebarItems.find((item) => item.label === key);
    if (sidebarItem) navigate(sidebarItem.to);
    if (key === "profile") navigate("/profile");
    if (key === "settings") navigate("/settings");
    if (key === "logout") {
      logout();
      navigate("/auth", { replace: true });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex w-full items-center justify-between gap-2 px-3 py-2 sm:px-4 md:px-8 lg:px-20">
        <div className="flex shrink-0 items-center gap-x-2 sm:gap-x-3">
          <img
            src={logo}
            alt="Blink Logo"
            className="size-9 rounded-xl sm:size-10"
          />
          <h1 className="hidden text-xl font-extrabold sm:block">Blink</h1>
        </div>

        <div className="flex items-center gap-x-4 rounded-2xl border border-gray-300 bg-[#f7faff] px-3 py-2.5 text-sm font-extrabold text-gray-600 sm:gap-x-7 sm:px-4">
          {links.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              aria-label={label}
              className={({ isActive }) =>
                [
                  "flex items-center gap-x-1.5",
                  badge ? "relative" : "",
                  isActive ? "text-blue-600" : "",
                ].join(" ")
              }
            >
              <Icon className="size-5" aria-hidden="true" />
              {badge ? (
                <span className="absolute -top-2.5 left-3 flex size-4 items-center justify-center rounded-full bg-red-400 text-[10px] text-white sm:size-5 sm:text-xs">
                  {badge}
                </span>
              ) : null}
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </div>

        <div className="relative shrink-0">
          <Dropdown>
            <Dropdown.Trigger>
              <div className="flex cursor-pointer items-center gap-x-2 rounded-2xl border border-gray-300 bg-[#f7faff] p-1.5 sm:p-2">
                <img
                  src={
                    me?.photo ||
                    "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"
                  }
                  alt={me?.name || "User"}
                  className="size-8 rounded-full object-cover"
                />
                <span className="hidden text-sm font-extrabold capitalize md:inline">
                  {me?.name}
                </span>
                <Menu className="size-3" aria-hidden="true" />
              </div>
            </Dropdown.Trigger>

            <Dropdown.Popover>
              <Dropdown.Menu onAction={handleAction}>
                {!isDesktop &&
                  sidebarItems.map((item) => (
                    <Dropdown.Item
                      key={item.label}
                      id={item.label}
                      textValue={item.label}
                    >
                      <item.icon className="size-4" />
                      <Label>{item.label}</Label>
                    </Dropdown.Item>
                  ))}
                <Dropdown.Item id="profile" textValue="Profile">
                  <Label>Profile</Label>
                </Dropdown.Item>
                <Dropdown.Item id="settings" textValue="Settings">
                  <Label>Settings</Label>
                </Dropdown.Item>
                <Dropdown.Item id="logout" textValue="Logout" variant="danger">
                  <Label>Logout</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </div>
    </nav>
  );
}