import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Users, 
  Building, 
  ListChecks, 
  BarChart3, 
  CreditCard, 
  Settings, 
  LogOut,
  Menu,
  Bell,
  Search,
  ChevronDown,
  UserCheck,
  TrendingUp,
  DollarSign,
  Package,
  Lightbulb,
  LayoutDashboard,
  Monitor,
  Eye,
  ClipboardList,
  Sliders,
  Palette,
  MessageSquare,
  CircleDot,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href?: string;
  icon: any;
  badge?: string;
  roles?: string[];
  subItems?: NavItem[];
}

const navigationItems: NavItem[] = [
  // Super Admin Navigation
  { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard, roles: ["super_admin", "org_admin", "manager", "employee"] },
  { label: "Organizations", href: "/app/organizations", icon: Building, roles: ["super_admin"] },
  { label: "Subscriptions", href: "/app/subscriptions", icon: Package, roles: ["super_admin"] },
  { label: "Revenue Reports", href: "/app/revenue", icon: DollarSign, roles: ["super_admin"] },
  { label: "Billing & Payments", href: "/app/billing", icon: CreditCard, roles: ["super_admin"] },
  
  // Org Admin Navigation
  { label: "Branches", href: "/app/branches", icon: Building, roles: ["org_admin"] },
  { label: "User Management", href: "/app/staff", icon: Users, roles: ["org_admin"] },
  { label: "Manage Counter", href: "/app/counters", icon: ListChecks, roles: ["org_admin"] },
  { label: "Plan & Billing", href: "/app/billing", icon: CreditCard, roles: ["org_admin"] },
  { label: "Report & Analytics", href: "/app/reports", icon: BarChart3, roles: ["org_admin", "employee"] },
  { label: "Queue Monitoring", href: "/app/queues", icon: Eye, roles: ["org_admin"] },
  { label: "Roster Monitoring", href: "/app/roster", icon: ClipboardList, roles: ["org_admin"] },
  { label: "Customer Insights", href: "/app/customer-insights", icon: UserCheck, roles: ["org_admin"] },
  { label: "Manage Display", href: "/app/display", icon: Monitor, roles: ["org_admin", "manager"] },
  { label: "Preferences", href: "/app/preferences", icon: Lightbulb, roles: ["org_admin"] },
  { 
    label: "Settings", 
    icon: Settings, 
    roles: ["org_admin"],
    subItems: [
      { label: "Queue Settings", href: "/app/settings/general", icon: Sliders },
      { label: "Brand Theme", href: "/app/settings/application", icon: Palette },
      { label: "Notification", href: "/app/settings/notifications", icon: Bell },
      { label: "Token Settings", href: "/app/settings/developer", icon: CircleDot },
      { label: "Feedback", href: "/app/feedback", icon: MessageSquare },
    ]
  },
  
  // Manager Navigation
  { label: "User Management", href: "/app/staff", icon: Users, roles: ["manager"] },
  { label: "Queue Monitoring", href: "/app/queues", icon: Eye, roles: ["manager"] },
  { label: "Assign Counter", href: "/app/assign-counter", icon: CircleDot, roles: ["manager"] },
  { label: "Manage Counter", href: "/app/counters", icon: ListChecks, roles: ["manager"] },
  { label: "Manage Roster", href: "/app/roster", icon: ClipboardList, roles: ["manager"] },
  { label: "Team Performance", href: "/app/team-performance", icon: TrendingUp, roles: ["manager"] },
  { label: "Customer Insights", href: "/app/customer-insights", icon: UserCheck, roles: ["manager"] },
  { label: "Report & Analytics", href: "/app/reports", icon: BarChart3, roles: ["manager"] },
  { label: "Preferences", href: "/app/preferences", icon: Lightbulb, roles: ["manager"] },
  { label: "Settings", href: "/app/settings/general", icon: Settings, roles: ["manager"] },
  
  // Employee Navigation
  { label: "Operation Screen", href: "/app/operation-screen", icon: Monitor, roles: ["employee"] },
  
  // Super Admin only items
  { label: "Customer Insights", href: "/app/insights", icon: UserCheck, roles: ["super_admin"] },
  { label: "Preferences", href: "/app/preferences", icon: Lightbulb, roles: ["super_admin"] },
  { label: "Settings", href: "/app/settings/general", icon: Settings, roles: ["super_admin"] },
];

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  // Get user data from localStorage or use defaults
  const user = {
    name: "John Smith",
    email: localStorage.getItem('userEmail') || "john@example.com",
    role: localStorage.getItem('userRole') || "employee",
    organization: "QueueFlow Admin",
    avatar: "/api/placeholder/32/32"
  };

  const handleSignOut = () => {
    // Clear any stored auth data
    localStorage.clear();
    sessionStorage.clear();
    // Navigate to login
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className={cn(
        "bg-card border-r border-border transition-all duration-300 ease-in-out",
        sidebarOpen ? "w-64" : "w-16"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ListChecks className="w-5 h-5 text-primary-foreground" />
              </div>
              {sidebarOpen && (
                <div>
                  <h1 className="font-semibold text-base">AQMS</h1>
                  <p className="text-xs text-muted-foreground">Queue Management</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {navigationItems.map((item, index) => {
              // Role-based filtering
              if (item.roles && !item.roles.includes(user.role)) {
                return null;
              }

              // Check if this item or any of its sub-items is active
              const isActive = item.href === location.pathname;
              const hasActiveSubItem = item.subItems?.some(subItem => subItem.href === location.pathname);
              const isExpanded = expandedMenus[item.label];

              // If item has sub-items
              if (item.subItems) {
                return (
                  <div key={`${item.label}-${index}`}>
                    <div
                      onClick={() => sidebarOpen && toggleMenu(item.label)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm cursor-pointer",
                        hasActiveSubItem || isExpanded
                          ? "bg-primary text-primary-foreground" 
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      <item.icon className="w-4 h-4 flex-shrink-0" />
                      {sidebarOpen && (
                        <>
                          <span className="font-normal flex-1">{item.label}</span>
                          <ChevronRight className={cn(
                            "w-4 h-4 transition-transform",
                            isExpanded && "rotate-90"
                          )} />
                        </>
                      )}
                    </div>
                    
                    {sidebarOpen && isExpanded && (
                      <div className="ml-4 mt-1 space-y-1">
                        {item.subItems.map((subItem, subIndex) => {
                          const isSubActive = location.pathname === subItem.href;
                          return (
                            <Link key={`${subItem.href}-${subIndex}`} to={subItem.href || "#"}>
                              <div className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-sm",
                                isSubActive
                                  ? "bg-accent text-accent-foreground font-medium" 
                                  : "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground"
                              )}>
                                <subItem.icon className="w-3 h-3 flex-shrink-0" />
                                <span className="text-xs">{subItem.label}</span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              // Regular menu item
              return (
                <Link key={`${item.href}-${index}`} to={item.href || "#"}>
                  <div className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm",
                    isActive 
                      ? "bg-primary text-primary-foreground" 
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}>
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    {sidebarOpen && (
                      <>
                        <span className="font-normal">{item.label}</span>
                        {item.badge && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-border">
            {sidebarOpen ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start gap-3 p-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.organization}</p>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Avatar className="w-8 h-8 mx-auto">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              <div className="relative w-96">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search queues, customers, staff..." 
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <Badge variant="destructive" className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center p-0 text-xs">
                  3
                </Badge>
              </Button>
              
              <div className="text-right">
                <p className="font-medium text-sm">{user.organization}</p>
                <p className="text-xs text-muted-foreground capitalize">{user.role.replace('_', ' ')}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-muted/30">
          <Outlet />
        </main>
      </div>
    </div>
  );
}