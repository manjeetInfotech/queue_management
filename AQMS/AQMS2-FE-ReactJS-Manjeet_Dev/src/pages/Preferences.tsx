import { useState, useEffect } from "react";
import OrgAdminPreferences from "./orgadmin/Preferences";
import SuperAdminPreferences from "./superadmin/Preferences";
import ManagerPreferences from "./manager/Preferences";

export default function Preferences() {
  const [userRole, setUserRole] = useState<string>("");

  useEffect(() => {
    const role = localStorage.getItem("userRole") || "";
    setUserRole(role);
  }, []);

  if (userRole === "org_admin") {
    return <OrgAdminPreferences />;
  }

  if (userRole === "super_admin") {
    return <SuperAdminPreferences />;
  }

  if (userRole === "manager") {
    return <ManagerPreferences />;
  }

  // Default fallback for other roles (employee, etc.)
  return (
    <div className="p-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-muted-foreground">
          You don't have permission to access this page.
        </p>
      </div>
    </div>
  );
}
