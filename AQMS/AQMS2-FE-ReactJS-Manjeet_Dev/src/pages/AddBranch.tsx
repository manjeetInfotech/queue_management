import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

import { getUsersByCompanyId, addBranch, updateBranch, getBranchById } from "@/services/BranchServices";

export default function AddBranch() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Get mode and branch ID from URL params
  const mode = searchParams.get("mode") || "add"; // add, view, or edit
  const branchId = searchParams.get("id");

  // Static location data
  const countries = [
    { id: "country-uuid-1", name: "India" },
    { id: "country-uuid-2", name: "United States" },
    { id: "country-uuid-3", name: "United Kingdom" },
    { id: "country-uuid-4", name: "Canada" },
    { id: "country-uuid-5", name: "Australia" },
  ];

  const states = [
    { id: "state-uuid-1", name: "Delhi", countryId: "country-uuid-1" },
    { id: "state-uuid-2", name: "Maharashtra", countryId: "country-uuid-1" },
    { id: "state-uuid-3", name: "California", countryId: "country-uuid-2" },
    { id: "state-uuid-4", name: "Texas", countryId: "country-uuid-2" },
    { id: "state-uuid-5", name: "London", countryId: "country-uuid-3" },
    { id: "state-uuid-6", name: "Ontario", countryId: "country-uuid-4" },
    { id: "state-uuid-7", name: "New South Wales", countryId: "country-uuid-5" },
  ];

  const cities = [
    { id: "city-uuid-1", name: "New Delhi", stateId: "state-uuid-1" },
    { id: "city-uuid-2", name: "Mumbai", stateId: "state-uuid-2" },
    { id: "city-uuid-3", name: "Los Angeles", stateId: "state-uuid-3" },
    { id: "city-uuid-4", name: "San Francisco", stateId: "state-uuid-3" },
    { id: "city-uuid-5", name: "Houston", stateId: "state-uuid-4" },
    { id: "city-uuid-6", name: "London", stateId: "state-uuid-5" },
    { id: "city-uuid-7", name: "Toronto", stateId: "state-uuid-6" },
    { id: "city-uuid-8", name: "Sydney", stateId: "state-uuid-7" },
  ];

  // -------------------- STATE --------------------
  const [users, setUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingBranch, setLoadingBranch] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Determine if form should be read-only
  const isReadOnly = mode === "view";

  const [branchForm, setBranchForm] = useState({
    name: "",
    branchManagerUuid: "",
    email: "",
    phone: "",
    status: "Active",
    countryId: "country-uuid-1",
    stateId: "state-uuid-1",
    cityId: "city-uuid-1",
    zipCode: "",
    address: "",
    managerName: "",
  });

  // -------------------- FILTERED LISTS --------------------
  const filteredStates = states.filter((s) => s.countryId === branchForm.countryId);
  const filteredCities = cities.filter((c) => c.stateId === branchForm.stateId);

  // -------------------- FETCH USERS --------------------
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoadingUsers(true);
        const res = await getUsersByCompanyId();

        if (res?.status && Array.isArray(res.data)) {
          setUsers(res.data);

          // Set default manager (first user) only if not in view/edit mode
          if (mode === "add" && res.data.length > 0) {
            setBranchForm((prev) => ({
              ...prev,
              branchManagerUuid: res.data[0].uuid || res.data[0].id?.toString(),
            }));
          }
        }
      } catch (err) {
        console.error("Error loading users:", err);
      } finally {
        setLoadingUsers(false);
      }
    };

    loadUsers();
  }, [mode]);

  // -------------------- FETCH BRANCH DATA (for view/edit mode) --------------------
  useEffect(() => {
    const loadBranch = async () => {
      if (!branchId || mode === "add") return;

      try {
        setLoadingBranch(true);
        const res = await getBranchById(Number(branchId));

        if (res?.status && res.data) {
          const branch = res.data;
          console.log("Branch Response"+JSON.stringify(branch));
          setBranchForm({
            name: branch.name || "",
            branchManagerUuid: branch.branchManagerUuid || branch.managerUuid || "",
            email: branch.branchEmail || branch.email || "manjeet.goyal@gmail.com",
            phone: branch.branchPhone || branch.phone || "9876543210",
            status: branch.status === true || branch.isActive === true ? "Active" : "Inactive",
            countryId: branch.countryId?.toString() || "country-uuid-1",
            stateId: branch.stateId?.toString() || "state-uuid-1",
            cityId: branch.cityId?.toString() || "city-uuid-1",
            zipCode: branch.zipCode || "841401",
            address: branch.address || "",
            managerName: branch.name || "Branch Manager",
          });
        }
      } catch (err) {
        console.error("Error loading branch:", err);
      } finally {
        setLoadingBranch(false);
      }
    };

    loadBranch();
  }, [branchId, mode]);

  // -------------------- SELECT HANDLERS --------------------
  const handleCountryChange = (countryId: string) => {
    const newState = states.find((s) => s.countryId === countryId)?.id || "";
    const newCity = cities.find((c) => c.stateId === newState)?.id || "";

    setBranchForm((prev) => ({
      ...prev,
      countryId,
      stateId: newState,
      cityId: newCity,
    }));
  };

  const handleStateChange = (stateId: string) => {
    const newCity = cities.find((c) => c.stateId === stateId)?.id || "";

    setBranchForm((prev) => ({
      ...prev,
      stateId,
      cityId: newCity,
    }));
  };

  // -------------------- SAVE BRANCH --------------------
  const handleSave = async () => {
    if (isReadOnly) return; // Don't save in view mode

    try {
      setIsSubmitting(true);

      const payload = {
        name: branchForm.name,
        branchManagerUuid: branchForm.branchManagerUuid,
        branchEmail: branchForm.email,
        branchPhone: branchForm.phone,
        status: branchForm.status === "Active",
        countryId: branchForm.countryId,
        stateId: branchForm.stateId,
        cityId: branchForm.cityId,
        zipCode: branchForm.zipCode,
        address: branchForm.address,
        companyId: 0
      };

      console.log("Saving branch:", payload);

      if (mode === "edit" && branchId) {
        await updateBranch(Number(branchId), payload);
      } else {
        await addBranch(payload);
      }

      navigate("/app/branches");
    } catch (error) {
      console.error("Error saving branch:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // -------------------- CANCEL --------------------
  const handleCancel = () => navigate("/app/branches");

  // -------------------- JSX --------------------
  const getTitle = () => {
    if (mode === "view") return "View Branch";
    if (mode === "edit") return "Edit Branch";
    return "Add New Branch";
  };

  const getSubtitle = () => {
    if (mode === "view") return "View branch details";
    if (mode === "edit") return "Update branch details and operating hours";
    return "Fill out the branch details and operating hours";
  };

  if (loadingBranch) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span>Loading branch details...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={handleCancel}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{getTitle()}</h1>
            <p className="text-muted-foreground mt-1">
              {getSubtitle()}
            </p>
          </div>
        </div>

        {!isReadOnly && (
          <Button onClick={handleSave} disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : mode === "edit" ? "Update Branch" : "Save Branch"}
          </Button>
        )}
      </div>

      {/* ---------- BRANCH DETAILS ---------- */}
      <Card>
        <CardHeader>
          <CardTitle>Branch Details</CardTitle>
          <CardDescription>Fill out branch information</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* 4 Column Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Branch Name */}
            <div className="space-y-2">
              <Label>Branch Name</Label>
              <Input
                value={branchForm.name}
                onChange={(e) => setBranchForm({ ...branchForm, name: e.target.value })}
                disabled={isReadOnly}
              />
            </div>

            {/* Branch Manager */}
          {/* Branch Manager */}
<div className="space-y-2">
  <Label>Branch Manager</Label>

  <Select
    value={branchForm.branchManagerUuid}
    onValueChange={(value) => setBranchForm({ ...branchForm, branchManagerUuid: value })}
    disabled={loadingUsers || isReadOnly}
  >
    <SelectTrigger>
      <SelectValue placeholder="Select a manager" />
    </SelectTrigger>

    <SelectContent>
      {loadingUsers ? (
        <SelectItem value="loading" disabled>
          Loading managers...
        </SelectItem>
      ) : users.length === 0 ? (
        <SelectItem value="no-managers" disabled>
          No managers found
        </SelectItem>
      ) : (
        users.map((user) => {
          const displayName = user.name || `user-${Math.floor(Math.random() * 1000)}`;

          return (
            <SelectItem
              key={user.uuid}         // React key
              value={user.uuid}       // 👈 Send UUID to backend
            >
              {displayName}           {/* 👈 Show user name */}
            </SelectItem>
          );
        })
      )}
    </SelectContent>
  </Select>
</div>


            {/* Email */}
            <div className="space-y-2">
              <Label>Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  className="pl-9"
                  value={branchForm.email}
                  onChange={(e) => setBranchForm({ ...branchForm, email: e.target.value })}
                  disabled={isReadOnly}
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label>Phone</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  className="pl-9"
                  value={branchForm.phone}
                  onChange={(e) => setBranchForm({ ...branchForm, phone: e.target.value })}
                  disabled={isReadOnly}
                />
              </div>
            </div>
          </div>

          {/* LOCATION */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Country */}
            <div className="space-y-2">
              <Label>Country</Label>
              <Select value={branchForm.countryId} onValueChange={handleCountryChange} disabled={isReadOnly}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* State */}
            <div className="space-y-2">
              <Label>State</Label>
              <Select value={branchForm.stateId} onValueChange={handleStateChange} disabled={isReadOnly}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {filteredStates.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label>City</Label>
              <Select
                value={branchForm.cityId}
                onValueChange={(value) => setBranchForm({ ...branchForm, cityId: value })}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {filteredCities.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Zip */}
            <div className="space-y-2">
              <Label>Zip Code</Label>
              <Input
                value={branchForm.zipCode}
                onChange={(e) => setBranchForm({ ...branchForm, zipCode: e.target.value })}
                disabled={isReadOnly}
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label>Address</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                className="pl-9"
                value={branchForm.address}
                onChange={(e) => setBranchForm({ ...branchForm, address: e.target.value })}
                placeholder="Enter full address"
                disabled={isReadOnly}
              />
            </div>
          </div>

          {/* STATUS */}
          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={branchForm.status}
              onValueChange={(value) => setBranchForm({ ...branchForm, status: value })}
              disabled={isReadOnly}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
