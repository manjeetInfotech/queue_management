import { Link, Outlet, useLocation } from "react-router-dom";
import { Settings, FileText, Code, Bell, List, Palette, Coins, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";

interface SettingsNavItem {
  title: string;
  href: string;
  icon: any;
  roles?: string[];
}

const settingsNavItems: SettingsNavItem[] = [
  {
    title: "General Settings",
    href: "/app/settings/general",
    icon: Settings,
    roles: ["super_admin", "manager"], // Exclude org_admin
  },
  {
    title: "Application Settings",
    href: "/app/settings/application",
    icon: FileText,
    roles: ["super_admin", "manager"], // Exclude org_admin
  },
  {
    title: "Developer Settings",
    href: "/app/settings/developer",
    icon: Code,
    roles: ["super_admin", "manager"], // Exclude org_admin
  },
  {
    title: "Notification Settings",
    href: "/app/settings/notifications",
    icon: Bell,
  },
  {
    title: "Queue Settings",
    href: "/app/settings/queue",
    icon: List,
    roles: ["org_admin"],
  },
  {
    title: "Brand Theme",
    href: "/app/settings/brand",
    icon: Palette,
    roles: ["org_admin"],
  },
  {
    title: "Token Settings",
    href: "/app/settings/tokens",
    icon: Coins,
    roles: ["org_admin"],
  },
  {
    title: "Feedback Settings",
    href: "/app/settings/feedback",
    icon: MessageSquare,
    roles: ["org_admin"],
  },
];

export default function SettingsLayout() {
  const location = useLocation();
  const [userRole, setUserRole] = useState<string>("");

  useEffect(() => {
    const role = localStorage.getItem("userRole") || "";
    setUserRole(role);
  }, []);

  const filteredNavItems = settingsNavItems.filter((item) => {
    if (!item.roles) return true;
    return item.roles.includes(userRole);
  });

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 border-r bg-card p-4">
        <div className="flex items-center gap-2 mb-6 px-3">
          <Settings className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Settings</h2>
        </div>
        <nav className="space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
