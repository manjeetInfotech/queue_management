import { useState, useEffect } from "react";
import OrgAdminBillingPayments from "./orgadmin/BillingPayments";
import SuperAdminBillingPayments from "./superadmin/BillingPayments";

export default function BillingPayments() {
  const [userRole, setUserRole] = useState<string>("");

  useEffect(() => {
    const role = localStorage.getItem("userRole") || "org_admin";
    setUserRole(role);
  }, []);

  if (userRole === "org_admin") {
    return <OrgAdminBillingPayments />;
  }

  if (userRole === "super_admin") {
    return <SuperAdminBillingPayments />;
  }

  // Default fallback for other roles (staff, manager)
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
