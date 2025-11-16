import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CreditCard, ExternalLink, CheckCircle, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  addOrganization, 
  getIndustries, 
  getSubscriptionPlans, 
  createPayPalPayment,
  getOrganizationById,
  updateOrganization 
} from "@/services/OrganizationServices";

type LocationCity = {
  id: string;
  name: string;
};

type LocationState = {
  id: string;
  name: string;
  cities: LocationCity[];
};

type LocationCountry = {
  id: string;
  name: string;
  states: LocationState[];
};

const locationOptions: LocationCountry[] = [
  {
    id: "IN",
    name: "India",
    states: [
      {
        id: "IN-KA",
        name: "Karnataka",
        cities: [
          { id: "IN-KA-BLR", name: "Bengaluru" },
          { id: "IN-KA-MYS", name: "Mysuru" },
          { id: "IN-KA-MNG", name: "Mangaluru" },
        ],
      },
      {
        id: "IN-MH",
        name: "Maharashtra",
        cities: [
          { id: "IN-MH-MUM", name: "Mumbai" },
          { id: "IN-MH-PUN", name: "Pune" },
          { id: "IN-MH-NAG", name: "Nagpur" },
        ],
      },
      {
        id: "IN-DL",
        name: "Delhi",
        cities: [
          { id: "IN-DL-ND", name: "New Delhi" },
          { id: "IN-DL-SD", name: "South Delhi" },
          { id: "IN-DL-NW", name: "North West Delhi" },
        ],
      },
    ],
  },
  {
    id: "US",
    name: "United States",
    states: [
      {
        id: "US-CA",
        name: "California",
        cities: [
          { id: "US-CA-SF", name: "San Francisco" },
          { id: "US-CA-LA", name: "Los Angeles" },
          { id: "US-CA-SD", name: "San Diego" },
        ],
      },
      {
        id: "US-NY",
        name: "New York",
        cities: [
          { id: "US-NY-NYC", name: "New York City" },
          { id: "US-NY-BUF", name: "Buffalo" },
          { id: "US-NY-ROC", name: "Rochester" },
        ],
      },
      {
        id: "US-TX",
        name: "Texas",
        cities: [
          { id: "US-TX-AUS", name: "Austin" },
          { id: "US-TX-DAL", name: "Dallas" },
          { id: "US-TX-HOU", name: "Houston" },
        ],
      },
    ],
  },
  {
    id: "AE",
    name: "United Arab Emirates",
    states: [
      {
        id: "AE-DU",
        name: "Dubai",
        cities: [
          { id: "AE-DU-DB", name: "Dubai" },
          { id: "AE-DU-JB", name: "Jebel Ali" },
          { id: "AE-DU-DI", name: "Dubai International City" },
        ],
      },
      {
        id: "AE-AJ",
        name: "Ajman",
        cities: [
          { id: "AE-AJ-AJ", name: "Ajman" },
          { id: "AE-AJ-ALJ", name: "Al Jarf" },
          { id: "AE-AJ-MZ", name: "Musherief" },
        ],
      },
    ],
  },
];

type OrganizationFormData = {
  industry: string;
  email: string;
  countryId: string;
  stateId: string;
  cityId: string;
  address: string;
  fullname: string;
  contact: string;
  personEmail: string;
  subscription: string;
  companyName: string;
  userName:string,
  companySize:string,
  password:string,
  contactDesignation: string;
};

const initialOrganizationData: OrganizationFormData = {
  industry: "",
  email: "",
  countryId: "",
  stateId: "",
  cityId: "",
  address: "",
  fullname: "",
  contact: "",
  personEmail: "",
  subscription: "",
  companyName :"",
  userName:"",
  companySize:"",
  password:"",
  contactDesignation:"",
};

export default function AddOrganization() {
  const navigate = useNavigate();  const [searchParams] = useSearchParams();
  
  // Get mode and organization ID from URL params
  const mode = searchParams.get("mode") || "add"; // add, view, or edit
  const organizationId = searchParams.get("id");
  
  const [organizationData, setOrganizationData] = useState<OrganizationFormData>({ ...initialOrganizationData });
  const [addSuccess, setAddSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingOrganization, setLoadingOrganization] = useState(false);
  const [companyId, setCompanyId] = useState<number | null>(null);
  const [countryId, setCountryId] = useState<number | null>(null);
  const [stateId, setStateId] = useState<number | null>(null);
  const [cityId, setCityId] = useState<number | null>(null);

  // Determine if form should be read-only
  const isReadOnly = mode === "view";

  const selectedCountry = useMemo(
    () => locationOptions.find(country => country.id === organizationData.countryId),
    [organizationData.countryId]
  );

  const selectedState = useMemo(() => {
    if (!selectedCountry) return undefined;
    return selectedCountry.states.find(state => state.id === organizationData.stateId);
  }, [selectedCountry, organizationData.stateId]);

  const availableStates = selectedCountry?.states ?? [];
  const availableCities = selectedState?.cities ?? [];



const [industries, setIndustries] = useState<{ id: number; industryName: string }[]>([]);
const [loadingIndustries, setLoadingIndustries] = useState(true);

const [subscriptionPlans, setSubscriptionPlans] = useState<any[]>([]);
const [loadingPlans, setLoadingPlans] = useState(true);
const [selectedPlanDetails, setSelectedPlanDetails] = useState<any>(null);

// Only fetch industries if NOT in view mode
useEffect(() => {
  if (mode === "view") {
    setLoadingIndustries(false);
    return; // Don't fetch industries in view mode
  }

  const fetchIndustries = async () => {
    try {
      const result = await getIndustries();
      console.log("Industries fetched:", result);
      setIndustries(result);
    } catch (error) {
      console.error("Error fetching industries:", error);
    } finally {
      setLoadingIndustries(false);
    }
  };

  fetchIndustries();
}, [mode]);

useEffect(() => {
  const fetchSubscriptionPlans = async () => {
    try {
      const response = await getSubscriptionPlans();
      console.log("Subscription plans fetched:", response);
      if (response && response.status && Array.isArray(response.data)) {
        setSubscriptionPlans(response.data);
      }
    } catch (error) {
      console.error("Error fetching subscription plans:", error);
    } finally {
      setLoadingPlans(false);
    }
  };

  if (addSuccess) {
    fetchSubscriptionPlans();
  }
}, [addSuccess]);

  // -------------------- FETCH ORGANIZATION DATA (for view/edit mode) --------------------
  useEffect(() => {
    const loadOrganization = async () => {
      if (!organizationId || mode === "add") return;

      try {
        setLoadingOrganization(true);
        const res = await getOrganizationById(Number(organizationId));

        if (res?.status && res.data) {
          const org = res.data;
          console.log("Organization Response:", JSON.stringify(org));
          
          // Transform the response to match form structure
          const address = org.address || {};
          
          // Helper function to find locationOption ID by name or ID
          const findCountryId = (countryData: any) => {
            if (!countryData) return "India (IN)";
            // Try to find by name first
            const foundByName = locationOptions.find(c => 
              c.name.toLowerCase() === countryData.name?.toLowerCase()
            );
            if (foundByName) return foundByName.id;
            // If not found, return default
            return "India (IN)";
          };

          const findStateId = (stateData: any, countryId: string) => {
            if (!stateData) return "Bihar (BR)";
            const country = locationOptions.find(c => c.id === countryId);
            if (country) {
              const foundState = country.states.find(s => 
                s.name.toLowerCase() === stateData.name?.toLowerCase()
              );
              if (foundState) return foundState.id;
            }
            return "Bihar (BR)";
          };

          const findCityId = (cityData: any, stateId: string) => {
            if (!cityData) return "Saran (SR)";
            for (const country of locationOptions) {
              const state = country.states.find(s => s.id === stateId);
              if (state) {
                const foundCity = state.cities.find(c => 
                  c.name.toLowerCase() === cityData.name?.toLowerCase()
                );
                if (foundCity) return foundCity.id;
              }
            }
            return "Saran (SR)";
          };

          // Get country ID from API response
          const mappedCountryId = findCountryId(address.country);
          const mappedStateId = findStateId(address.state, mappedCountryId);
          const mappedCityId = findCityId(address.city, mappedStateId);

          setOrganizationData({
            industry: org.industryType || org.industry || "IT Services",
            email: org.companyEmail || org.email || "",
            countryId: mappedCountryId,
            stateId: mappedStateId,
            cityId: mappedCityId,
            address: address.address || "",
            fullname: org.contactName || "",
            contact: org.contactNo || org.phoneNo || "",
            personEmail: org.contactEmail || "",
            subscription: org.subscriptionId?.toString() || "",
            companyName: org.companyName || "",
            userName: org.userName || "manjeet.k@gmail.com",
            companySize: org.companySize || "101",
            password: "password", // Don't show password
            contactDesignation: org.contactDesignation || "manager",
          });

          // Set IDs for payment
          if (org.companyId) setCompanyId(org.companyId);
          if (address.country?.id) setCountryId(address.country.id);
          if (address.state?.id) setStateId(address.state.id);
          if (address.city?.id) setCityId(address.city.id);
        }
      } catch (err) {
        console.error("Error loading organization:", err);
      } finally {
        setLoadingOrganization(false);
      }
    };

    loadOrganization();
  }, [organizationId, mode]);

  const handleAddOrganization = async () => {
    if (isReadOnly) return; // Don't save in view mode

    try {
      setIsSubmitting(true);
      
      if (mode === "edit" && organizationId) {
        // Update existing organization
        const updatePayload = {
          companyName: organizationData.companyName,
          companyEmail: organizationData.email,
          companyPhoneNo: organizationData.contact,
          industry: organizationData.industry,
          contactName: organizationData.fullname,
          contactNo: organizationData.contact,
          contactEmail: organizationData.personEmail,
          contactDesignation: organizationData.contactDesignation,
          address: organizationData.address,
          countryId: organizationData.countryId,
          stateId: organizationData.stateId,
          cityId: organizationData.cityId,
        };
        
        await updateOrganization(Number(organizationId), updatePayload);
        navigate("/app/organizations");
      } else {
        // Add new organization
        const response = await addOrganization(organizationData);
        console.log("ORGANIZATION RESPONSE", response);
        
        if (response?.data?.address) {
          setCountryId(response.data.address.country?.id);
          setStateId(response.data.address.state?.id);
          setCityId(response.data.address.city?.id);
        }

        if (response && response.data && response.data.companyId) {
          setCompanyId(response.data.companyId);
          console.log("RCOMPANY" + response.data);
        }
        
        setAddSuccess(true);
        console.log("✅ Organization added successfully!", response);
      }
    } catch (error) {
      console.error("❌ Error saving organization:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePayNow = async () => {
    debugger
    console.log("📊 Current state:", { 
      selectedPlanDetails, 
      companyId, 
      subscription: organizationData.subscription
    });
    
    if (!selectedPlanDetails) {
      console.error("❌ No subscription plan selected");
      alert("Please select a subscription plan first");
      return;
    }
    
    if (!companyId) {
      console.error("❌ No company ID found");
      alert("Organization not created yet. Please add organization first.");
      return;
    }

    try {

      setIsSubmitting(true);
      const baseUrl = window.location.origin;
      const paymentPayload = {
        companyId: companyId,
        subscriptionId: selectedPlanDetails.subscriptionId,
        amount: selectedPlanDetails.price,
        email: organizationData.email,
        name: organizationData.companyName || organizationData.fullname,
        address1: organizationData.address || "",
        address2: "",
        countryId: countryId||0,
        stateId: stateId || 0,
        cityId: cityId || 0,
        zipCode: "110001",
        description: `${selectedPlanDetails.planName} - ${selectedPlanDetails.subPlanType} Subscription`,
        successUrl: `${baseUrl}/payment/success`,
        cancelUrl: `${baseUrl}/payment/cancel`,
      };

      console.log("💳 Creating PayPal payment:", paymentPayload);
      const response = await createPayPalPayment(paymentPayload);
      
      console.log("📥 Payment API response:", response);
      
      if (response) {
        
        // Redirect to PayPal in a new tab
        window.open(response.approval_url, "_blank");
      } else {
        console.error("❌ No approval URL received from payment API", response);
        alert("Payment URL not received. Please try again.");
      }
    } catch (error) {
      console.error("❌ Error creating PayPal payment:", error);
      alert("Failed to create payment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate("/app/organizations");
  };

  // -------------------- JSX HELPERS --------------------
  const getTitle = () => {
    if (mode === "view") return "View Organization";
    if (mode === "edit") return "Edit Organization";
    return "Add New Organization";
  };

  const getSubtitle = () => {
    if (mode === "view") return "View organization details";
    if (mode === "edit") return "Update organization details and subscription";
    return "Fill out the organization details and select a subscription plan";
  };

  if (loadingOrganization) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span>Loading organization details...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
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
          <Button 
            onClick={handleAddOrganization}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : mode === "edit" ? "Update Organization" : "Add Organization"}
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Organization Information</CardTitle>
          <CardDescription>
            {isReadOnly 
              ? "View organization, location, and contact details below."
              : "Fill out the organization, location, and contact details below."
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Organization Details */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold">Organization Details</h3>
            <div className="grid gap-4 md:grid-cols-2">

              <div>
                <Label htmlFor="name">Organization Name</Label>
                <Input
                  id="name"
                  name="companyName"
                  type="text"
                  placeholder="Enter Organization Name :-"
                  value={organizationData.companyName}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, companyName: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>

              <div>
                <Label htmlFor="new-industry">Industry Type</Label>
                {mode === "view" ? (
                  // In view mode, show as read-only input instead of select
                  <Input
                    id="new-industry"
                    value={organizationData.industry}
                    disabled={true}
                    readOnly={true}
                    className="cursor-text"
                  />
                ) : (
                  <Select
                    value={organizationData.industry}
                    onValueChange={(value) =>
                      setOrganizationData((prev) => ({ ...prev, industry: value }))
                    }
                    disabled={loadingIndustries || isReadOnly}
                  >
                    <SelectTrigger id="new-industry">
                      <SelectValue placeholder="Select Industry Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {loadingIndustries ? (
                        <SelectItem value="loading" disabled>Loading industries...</SelectItem>
                      ) : industries.length > 0 ? (
                        industries.map((industry) => (
                          <SelectItem key={industry.id} value={industry.industryName}>
                            {industry.industryName}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="none" disabled>No industries found</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                )}
              </div>

              <div>
                <Label htmlFor="new-email">Organization Email</Label>
                <Input
                  id="new-email"
                  name="email"
                  type="email"
                  placeholder="organization@example.com"
                  value={organizationData.email}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, email: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>

              <div>
                <Label htmlFor="company-size">Company Size</Label>
                {isReadOnly ? (
                  // In view mode, show as read-only input with the selected value
                  <Input
                    id="company-size"
                    value={
                      organizationData.companySize === "1-10" ? "1–10 Employees" :
                      organizationData.companySize === "11-50" ? "11–50 Employees" :
                      organizationData.companySize === "51-200" ? "51–200 Employees" :
                      organizationData.companySize === "201-500" ? "201–500 Employees" :
                      organizationData.companySize === "500+" ? "500+ Employees" :
                      organizationData.companySize || "Not specified"
                    }
                    disabled={true}
                    readOnly={true}
                    className="cursor-text"
                  />
                ) : (
                  <Select
                    value={organizationData.companySize}
                    onValueChange={value =>
                      setOrganizationData(prev => ({ ...prev, companySize: value }))
                    }
                    disabled={isReadOnly}
                  >
                    <SelectTrigger id="company-size">
                      <SelectValue placeholder="Select Company Size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1–10 Employees</SelectItem>
                      <SelectItem value="11-50">11–50 Employees</SelectItem>
                      <SelectItem value="51-200">51–200 Employees</SelectItem>
                      <SelectItem value="201-500">201–500 Employees</SelectItem>
                      <SelectItem value="500+">500+ Employees</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>

            {/* ... rest of the form fields with disabled={isReadOnly} and readOnly={isReadOnly} and className={isReadOnly ? "cursor-text" : ""} for inputs ... */}

            {/* Location fields */}
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <Label htmlFor="new-country">Country</Label>
                {isReadOnly ? (
                  <Input
                    id="new-country"
                    value={
                      locationOptions.find(c => c.id === organizationData.countryId)?.name || 
                      organizationData.countryId || 
                      "Not specified"
                    }
                    disabled={true}
                    readOnly={true}
                    className="cursor-text"
                  />
                ) : (
                  <Select
                    value={organizationData.countryId}
                    onValueChange={value =>
                      setOrganizationData(prev => ({
                        ...prev,
                        countryId: value,
                        stateId: "",
                        cityId: "",
                      }))
                    }
                    disabled={isReadOnly}
                  >
                    <SelectTrigger id="new-country">
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      {locationOptions.map(country => (
                        <SelectItem key={country.id} value={country.id}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              <div>
                <Label htmlFor="new-state">State</Label>
                {isReadOnly ? (
                  <Input
                    id="new-state"
                    value={
                      selectedState?.name || 
                      organizationData.stateId || 
                      "Not specified"
                    }
                    disabled={true}
                    readOnly={true}
                    className="cursor-text"
                  />
                ) : (
                  <Select
                    value={organizationData.stateId}
                    onValueChange={value =>
                      setOrganizationData(prev => ({
                        ...prev,
                        stateId: value,
                        cityId: "",
                      }))
                    }
                    disabled={availableStates.length === 0 || isReadOnly}
                  >
                    <SelectTrigger id="new-state">
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableStates.map(state => (
                        <SelectItem key={state.id} value={state.id}>
                          {state.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              <div>
                <Label htmlFor="new-city">City</Label>
                {isReadOnly ? (
                  <Input
                    id="new-city"
                    value={
                      availableCities.find(c => c.id === organizationData.cityId)?.name || 
                      organizationData.cityId || 
                      "Not specified"
                    }
                    disabled={true}
                    readOnly={true}
                    className="cursor-text"
                  />
                ) : (
                  <Select
                    value={organizationData.cityId}
                    onValueChange={value =>
                      setOrganizationData(prev => ({ ...prev, cityId: value }))
                    }
                    disabled={availableCities.length === 0 || isReadOnly}
                  >
                    <SelectTrigger id="new-city">
                      <SelectValue placeholder="Select City" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableCities.map(city => (
                        <SelectItem key={city.id} value={city.id}>
                          {city.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="new-address">Street Address</Label>
              <Input
                id="new-address"
                name="address"
                type="text"
                placeholder="House / Building, Street, Landmark"
                value={organizationData.address}
                onChange={e =>
                  setOrganizationData(prev => ({ ...prev, address: e.target.value }))
                }
                disabled={isReadOnly}
                readOnly={isReadOnly}
                className={isReadOnly ? "cursor-text" : ""}
              />
            </div>
          </section>

          {/* Contact Details - Add disabled={isReadOnly} and readOnly={isReadOnly} to all inputs */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Details</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <Label htmlFor="new-fullname">Contact Name</Label>
                <Input
                  id="new-fullname"
                  name="fullname"
                  type="text"
                  placeholder="John Doe"
                  value={organizationData.fullname}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, fullname: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>
              <div>
                <Label htmlFor="new-contact">Phone Number</Label>
                <Input
                  id="new-contact"
                  name="contact"
                  type="tel"
                  placeholder="+1 555-123-4567"
                  value={organizationData.contact}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, contact: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>
              <div>
                <Label htmlFor="new-person-email">Email</Label>
                <Input
                  id="new-person-email"
                  name="personEmail"
                  type="email"
                  placeholder="contact@example.com"
                  value={organizationData.personEmail}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, personEmail: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>

              <div>
                <Label htmlFor="designation">Contact Designation</Label>
                <Input
                  id="designation"
                  name="designation"
                  type="text"
                  placeholder="Designation"
                  value={organizationData.contactDesignation}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, contactDesignation: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>
            </div>
          </section>

          {/* User Account Details */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold">Organization login Credentials</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <Label htmlFor="user-name">Username</Label>
                <Input
                  id="user-name"
                  name="userName"
                  type="text"
                  placeholder="Enter Username :-"
                  value={organizationData.userName}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, userName: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter Password :-"
                  value={organizationData.password}
                  onChange={e =>
                    setOrganizationData(prev => ({ ...prev, password: e.target.value }))
                  }
                  disabled={isReadOnly}
                  readOnly={isReadOnly}
                  className={isReadOnly ? "cursor-text" : ""}
                />
              </div>
            </div>
          </section>


         

          {/* Action Buttons - Only show if not in view mode */}
          {!isReadOnly && (
            <div className="flex w-full justify-end gap-2 pt-4 border-t">
              <Button variant="outline" type="button" onClick={handleCancel}>
                Cancel
              </Button>
              <Button 
                type="button" 
                onClick={handleAddOrganization}
                disabled={isSubmitting || (addSuccess && mode === "add")}
              >
                {isSubmitting ? "Saving..." : mode === "edit" ? "Update Organization" : "Add Organization"}
              </Button>
            </div>
          )}

          {/* Plan & Billing - Only show in add mode after success, or in view/edit mode if subscription exists */}
          {(addSuccess || (mode !== "add" && organizationData.subscription)) && (
            <section className="space-y-4 pt-6 border-t mt-6">
              <div className="flex items-center gap-2 text-success mb-4">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Organization added successfully!</span>
              </div>

              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Plan & Billing</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="text-xs">Monthly</Button>
                  <Button variant="ghost" size="sm" className="text-xs">Yearly</Button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="new-subscription">Subscription Plan</Label>
                  <Select
                    value={organizationData.subscription}
                    onValueChange={(value) => {
                      setOrganizationData(prev => ({ ...prev, subscription: value }));
                      const plan = subscriptionPlans.find(p => p.subscriptionId.toString() === value);
                      setSelectedPlanDetails(plan);
                    }}
                    disabled={isReadOnly}
                  >
                    <SelectTrigger id="new-subscription">
                      <SelectValue placeholder="Select Subscription Plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {loadingPlans ? (
                        <SelectItem value="loading" disabled>Loading plans...</SelectItem>
                      ) : subscriptionPlans.length > 0 ? (
                        subscriptionPlans.map((plan) => (
                          <SelectItem key={plan.subscriptionId} value={plan.subscriptionId.toString()}>
                            {plan.planName} - {plan.currency}{plan.price}/{plan.subPlanType}
                            {plan.popular && ""}
                            {plan.enterprise && ""}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="none" disabled>No plans available</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Plan Benefits Summary</h4>
                  {!selectedPlanDetails ? (
                    <p className="text-sm text-muted-foreground">No plan selected</p>
                  ) : (
                    <>
                      <div className="grid grid-cols-3 gap-4 text-center mb-4">
                        <div>
                          <p className="text-sm text-primary font-semibold capitalize">
                            {selectedPlanDetails.planName}
                          </p>
                          <p className="text-xs text-muted-foreground">Plan Name</p>
                        </div>
                        <div>
                          <p className="text-sm text-primary font-semibold">
                            {selectedPlanDetails.currency}{selectedPlanDetails.price}
                          </p>
                          <p className="text-xs text-muted-foreground">{selectedPlanDetails.subPlanType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-primary font-semibold">
                            {selectedPlanDetails.validityDays} days
                          </p>
                          <p className="text-xs text-muted-foreground">Validity</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-sm font-semibold">Features:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {selectedPlanDetails.features && selectedPlanDetails.features.map((feature: any) => (
                            <div key={feature.featureId} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                              <span>{feature.featureName}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {selectedPlanDetails.shareCount > 0 && (
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-xs text-muted-foreground">
                            Share with up to <span className="font-semibold text-primary">{selectedPlanDetails.shareCount}</span> users
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {organizationData.subscription && (
                <div className="flex justify-center pt-6">
                  <Button
                    variant="default"
                    size="lg"
                    className="flex items-center gap-2 px-8"
                    onClick={handlePayNow}
                    disabled={isSubmitting}
                  >
                    <CreditCard className="w-4 h-4" />
                    {isSubmitting ? "Processing..." : "Pay Now"}
                    <ExternalLink className="w-4 h-4"  />
                  </Button>
                </div>
              )}
            </section>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
