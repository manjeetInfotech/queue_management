
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, Plus, Edit3, Trash2, Search, Filter,MoreHorizontal,Users,CreditCard,Activity,AlertTriangle,CheckCircle,Clock,DollarSign,
         Download, Ban, RotateCcw, Eye, Pencil, X, Mail, Phone, MapPin, Globe, FileText, Send, ExternalLink} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow,} from "@/components/ui/table";
import { DropdownMenu,DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { 
  getAllOrganizations,
  getAllOrganizationsByCompanyNameAndType,
  getAllOrganizationsByDateRange,
  addOrganization,
  deleteOrganization,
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


export default function Organizations() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPlan, setFilterPlan] = useState("all");
  
  // Date filter states
  const [fromDate, setFromDate] = useState<Date | undefined>(undefined);
  const [toDate, setToDate] = useState<Date | undefined>(undefined);
  
  // Pagination states (similar to Branches.tsx)
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalOrganizations, setTotalOrganizations] = useState(0);
  
  // Search trigger state (to control when to actually search)
  const [searchTrigger, setSearchTrigger] = useState(0);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [selectedOrg, setSelectedOrg] = useState<any>(null);

  const [organization, setOrganization] = useState([]);
  type OrganizationFormData = {
    organizationType: string;
    industry: string;
    email: string;
    countryId: string;
    stateId: string;
    cityId: string;
    address: string;
    timezone: string;
    fullname: string;
    contactName: string;
    contact: string;
    personEmail: string;
    role: string;
    subscription: string;
    transactionId: string;
    paymentType: string;
    paymentDate: string;
    payerName: string;
    paymentStatus: string;
    logo: File | null;
  };
  const initialOrganizationData: OrganizationFormData = {
    organizationType: "",
    industry: "",
    email: "",
    countryId: "",
    stateId: "",
    cityId: "",
    address: "",
    timezone: "",
    fullname: "",
    contactName: "",
    contact: "",
    personEmail: "",
    role: "",
    subscription: "",
    transactionId: "",
    paymentType: "",
    paymentDate: "",
    payerName: "",
    paymentStatus: "",
    logo: null,
  };
  const [organizationData, setOrganizationData] = useState({ ...initialOrganizationData });

  const initialEditFormState = {
    companyName: "",
    email: "",
    phoneNo: "",
    industryType: "",
    requestType: "",
    contactName: "",
    contactEmail: "",
    contactNo: "",
    contactDesignation: "",
    addressLine: "",
    country: "",
    state: "",
    city: "",
    zipCode: "",
    notes: "",
    active: false
  };

  const [viewOrgData, setViewOrgData] = useState<any>(null);
  const [editOrgData, setEditOrgData] = useState<any>(null);
  const [viewDetailsLoading, setViewDetailsLoading] = useState(false);
  const [editDetailsLoading, setEditDetailsLoading] = useState(false);
  const [editFormData, setEditFormData] = useState(initialEditFormState);
  const [isDeleting, setIsDeleting] = useState(false);

const [loading, setLoading] = useState(true);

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

const updateOrganizationField = <K extends keyof OrganizationFormData>(
  field: K,
  value: OrganizationFormData[K]
) => {
  setOrganizationData(prev => ({
    ...prev,
    [field]: value,
  }));
  if (addSuccess) {
    setAddSuccess(false);
  }
};

const handleToggleAddForm = () => {
  setShowAddForm(prev => {
    const next = !prev;
    if (!next) {
      setOrganizationData(() => ({ ...initialOrganizationData }));
      setAddSuccess(false);
    }
    return next;
  });
};

useEffect(() => {
  const fetchOrganizations = async () => {
    try {
      setLoading(true);
      let response;

      // Format dates for API (YYYY-MM-DD)
      const fromDateStr = fromDate ? format(fromDate, "yyyy-MM-dd") : "";
      // If only fromDate is selected, use today as toDate
      const toDateStr = toDate ? format(toDate, "yyyy-MM-dd") : (fromDate ? format(new Date(), "yyyy-MM-dd") : "");

      // Use date filter API if fromDate is provided (with or without toDate)
      if (fromDateStr) {
        try {
          response = await getAllOrganizationsByDateRange({
            fromDate: fromDateStr,
            toDate: toDateStr, // Will be today's date if toDate is not selected
            timezoneId: "Asia/Kolkata",
            pageNumber,
            pageSize,
            sortBy: "id",
            sortDir: "asc",
          });
        } catch (dateError) {
          console.error("Error fetching with date filter:", dateError);
          // Fallback to default if date filter fails
          response = await getAllOrganizations();
        }
      }
      // Use company name filter API if search term is provided (and no date filter)
      else if (searchTerm.trim()) {
        response = await getAllOrganizationsByCompanyNameAndType({
          companyName: searchTerm.trim(),
          timezoneId: "Asia/Kolkata",
          pageNumber,
          pageSize,
          sortBy: "id",
          sortDir: "asc",
        });
      }
      // Use default API if no filters
      else {
        response = await getAllOrganizations();
        // For default API, we might need to handle it differently
        // If it returns paginated data, use it; otherwise, treat as array
        if (response && response.status && response.data) {
          if (Array.isArray(response.data.content)) {
            // Paginated response
            response.data = {
              content: response.data.content,
              totalPages: response.data.totalPages || 1,
              totalElements: response.data.totalElements || response.data.content.length,
              currentPage: response.data.number || 0,
            };
          } else if (Array.isArray(response.data)) {
            // Direct array response - convert to paginated format
            const total = response.data.length;
            const start = pageNumber * pageSize;
            const end = start + pageSize;
            response.data = {
              content: response.data.slice(start, end),
              totalPages: Math.ceil(total / pageSize),
              totalElements: total,
              currentPage: pageNumber,
            };
          }
        }
      }

      // Handle API response structure: { status, message, data: { content: [...], ... } }
      if (response) {
        // Check if response has status property
        if (response.status) {
          // Check if response has paginated structure (content array)
          if (response.data && Array.isArray(response.data.content)) {
            setOrganization(response.data.content);
            setTotalPages(response.data.totalPages || 0);
            setCurrentPage(response.data.number !== undefined ? response.data.number : (response.data.currentPage || 0));
            setTotalOrganizations(response.data.totalElements || response.data.totalItems || 0);
            console.log("✅ Organization state set with paginated data:", response.data.content);
          } 
          // Check if response.data is directly an array
          else if (Array.isArray(response.data)) {
            // Convert to paginated format for consistency
            const total = response.data.length;
            const start = pageNumber * pageSize;
            const end = start + pageSize;
            const paginatedData = response.data.slice(start, end);
            setOrganization(paginatedData);
            setTotalPages(Math.ceil(total / pageSize));
            setCurrentPage(pageNumber);
            setTotalOrganizations(total);
            console.log("✅ Organization state set with fetched data (converted to paginated):", paginatedData);
          } 
          else {
            console.warn("Unexpected response structure:", response);
            setOrganization([]);
            setTotalPages(0);
            setCurrentPage(0);
            setTotalOrganizations(0);
          }
        }
        // Fallback: if response is directly an array
        else if (Array.isArray(response)) {
          const total = response.length;
          const start = pageNumber * pageSize;
          const end = start + pageSize;
          const paginatedData = response.slice(start, end);
          setOrganization(paginatedData);
          setTotalPages(Math.ceil(total / pageSize));
          setCurrentPage(pageNumber);
          setTotalOrganizations(total);
        } 
        else {
          console.warn("Unexpected response structure:", response);
          setOrganization([]);
          setTotalPages(0);
          setCurrentPage(0);
          setTotalOrganizations(0);
        }
      } else {
        console.warn("No response received");
        setOrganization([]);
        setTotalPages(0);
        setCurrentPage(0);
        setTotalOrganizations(0);
      }
    } catch (error) {
      console.error("Error fetching organizations:", error);
      // Set empty state instead of crashing
      setOrganization([]);
      setTotalPages(0);
      setCurrentPage(0);
      setTotalOrganizations(0);
      // You might want to show a toast notification here
    } finally {
      setLoading(false);
    }
  };

  fetchOrganizations();
}, [pageNumber, pageSize, fromDate, toDate, searchTrigger]); // Add pagination and search trigger dependencies

useEffect(() => {
  console.log("✅ Organization state updated:", organization);
}, [organization]);


// ✅ separate effect to log updated state
useEffect(() => {
  console.log("Number of organizations (after update):", organization.length);
}, [organization]);



const handleAddOrganization = async (organizationData: OrganizationFormData) => {
  try {
    setAddSuccess(false);
    console.log("🚀 Sending full form data:", organizationData);

    await addOrganization(organizationData); 
    setOrganizationData({ ...initialOrganizationData });
    setAddSuccess(true);
    console.log("✅ Organization added successfully!");
  } catch (error) {
    console.error("❌ Error adding organization:", error);
  }
};

const handleCancelAdd = () => {
  setOrganizationData({ ...initialOrganizationData });
  setShowAddForm(false);
  setAddSuccess(false);
};

const handleViewOrganization = async (org: any) => {
  navigate(`/app/organizations/add?mode=view&id=${org.companyId}`);
};

const handleEditOrganization = async (org: any) => {
  navigate(`/app/organizations/add?mode=edit&id=${org.companyId}`);
};

const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  const { name, value } = e.target;
  setEditFormData(prev => ({
    ...prev,
    [name]: value,
  }));
};

const handleEditSelectChange = (field: string, value: string | boolean) => {
  setEditFormData(prev => ({
    ...prev,
    [field]: value,
  }));
};

const handleSaveEditedOrganization = () => {
  console.log("Updated organization payload:", {
    companyId: editOrgData?.companyId,
    ...editFormData,
  });
  setEditDialogOpen(false);
};



  // Mock organizations data
  const organizations = [
    {
      id: "ORG045",
      name: "Thiel - Torphy",
      email: "admin@thiel-torphy.com",
      contact: "+1 (555) 123-4567",
      plan: "BAS",
      status: "Active",
      branches: 15,
      users: 120,
      paidAmount: 1200,
      registerDate: "15-Aug-2025",
      revenueGrowth: 12,
      planStatus: "Active",
      industry: "Banking / Financial Services",
      address: "House No./ Apartment, Landmark, City/Town, Region, Postal Code/ZIP Code, Country",
      timezone: "UTC+05:30",
      website: "www.thiel-torphy.com",
      fullName: "John Anderson",
      contactPerson: "+1 (555) 123-4567",
      personEmail: "john@thiel-torphy.com",
      role: "Admin Manager",
      subscriptionPlan: "Basic - $1200/monthly",
      transactionId: "TRC-9201",
      paymentType: "Credit card",
      paymentDate: "15-Sep-2023",
      payerName: "TRC-9001",
      paymentStatus: "Success",
      nextBillingDate: "15-Sep-2025",
      note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: "ORG064",
      name: "Powlowski - Rowe",
      email: "it@powlowski-rowe.com",
      contact: "+1 (555) 987-6543",
      plan: "ENT",
      status: "Trial",
      branches: 10,
      users: 45,
      paidAmount: 1200,
      registerDate: "02-Mar-2025",
      revenueGrowth: null,
      planStatus: "Trial",
      industry: "Banking / Financial Services",
      address: "House No./ Apartment, Landmark, City/Town, Region, Postal Code/ZIP Code, Country",
      timezone: "UTC+05:30",
      website: "www.powlowski-rowe.com",
      fullName: "Sarah Mitchell",
      contactPerson: "+1 (555) 987-6543",
      personEmail: "sarah@powlowski-rowe.com",
      role: "Operations Manager",
      subscriptionPlan: "Enterprise - $1200/monthly",
      transactionId: "TRC-9202",
      paymentType: "Credit card",
      paymentDate: "01-Feb-2024",
      payerName: "TRC-9002",
      paymentStatus: "Success",
      nextBillingDate: "01-Feb-2025",
      note: "Premium plan customer with great engagement."
    },
    {
      id: "ORG023",
      name: "Zboncak - Treutel",
      email: "admin@zboncak-treutel.com",
      contact: "+1 (555) 456-7890",
      plan: "BAS",
      status: "Active",
      branches: 15,
      users: 18,
      paidAmount: 1200,
      registerDate: "15-Aug-2025",
      revenueGrowth: 16,
      planStatus: "Active",
      industry: "Banking / Financial Services",
      address: "House No./ Apartment, Landmark, City/Town, Region, Postal Code/ZIP Code, Country",
      timezone: "UTC+05:30",
      website: "www.zboncak-treutel.com",
      fullName: "Michael Chen",
      contactPerson: "+1 (555) 456-7890",
      personEmail: "michael@zboncak-treutel.com",
      role: "IT Director",
      subscriptionPlan: "Basic - $1200/monthly",
      transactionId: "TRC-9203",
      paymentType: "Trial",
      paymentDate: "20-Jan-2024",
      payerName: "TRC-9003",
      paymentStatus: "Trial",
      nextBillingDate: "20-Feb-2024",
      note: "Currently on trial period, potential upgrade."
    },
    {
      id: "ORG098",
      name: "Rutherford - Wiza",
      email: "contact@rutherford-wiza.com",
      contact: "+1 (555) 789-0123",
      plan: "PRO",
      status: "Overdue",
      branches: 3,
      users: 89,
      paidAmount: 1200,
      registerDate: "08-Jan-2025",
      revenueGrowth: -20,
      planStatus: "Overdue",
      industry: "Banking / Financial Services",
      address: "House No./ Apartment, Landmark, City/Town, Region, Postal Code/ZIP Code, Country",
      timezone: "UTC+05:30",
      website: "www.rutherford-wiza.com",
      fullName: "Emily Roberts",
      contactPerson: "+1 (555) 789-0123",
      personEmail: "emily@rutherford-wiza.com",
      role: "Account Manager",
      subscriptionPlan: "Pro - $1200/monthly",
      transactionId: "TRC-9204",
      paymentType: "Credit card",
      paymentDate: "10-Nov-2023",
      payerName: "TRC-9004",
      paymentStatus: "Overdue",
      nextBillingDate: "10-Nov-2024",
      note: "Payment overdue - requires immediate attention."
    },
    {
      id: "ORG067",
      name: "Runolfsson - Koch",
      email: "info@runolfsson-koch.com",
      contact: "+1 (555) 234-5678",
      plan: "ENT",
      status: "Trial",
      branches: 2,
      users: 25,
      paidAmount: 1200,
      registerDate: "23-Feb-2025",
      revenueGrowth: 12,
      planStatus: "Trial",
      industry: "Technology",
      address: "House No./ Apartment, Landmark, City/Town, Region, Postal Code/ZIP Code, Country",
      timezone: "UTC+05:30",
      website: "www.runolfsson-koch.com",
      fullName: "David Wilson",
      contactPerson: "+1 (555) 234-5678",
      personEmail: "david@runolfsson-koch.com",
      role: "CEO",
      subscriptionPlan: "Enterprise - $1200/monthly",
      transactionId: "TRC-9205",
      paymentType: "Credit card",
      paymentDate: "23-Feb-2025",
      payerName: "TRC-9005",
      paymentStatus: "Success",
      nextBillingDate: "23-Feb-2026",
      note: "New enterprise customer."
    },
    {
      id: "ORG076",
      name: "Dickens Group",
      email: "contact@dickensgroup.com",
      contact: "+1 (555) 345-6789",
      plan: "PRO",
      status: "Overdue",
      branches: 3,
      users: 35,
      paidAmount: 1200,
      registerDate: "08-Jan-2025",
      revenueGrowth: -13,
      planStatus: "Overdue",
      industry: "Retail",
      address: "House No./ Apartment, Landmark, City/Town, Region, Postal Code/ZIP Code, Country",
      timezone: "UTC+05:30",
      website: "www.dickensgroup.com",
      fullName: "Lisa Anderson",
      contactPerson: "+1 (555) 345-6789",
      personEmail: "lisa@dickensgroup.com",
      role: "Manager",
      subscriptionPlan: "Pro - $1200/monthly",
      transactionId: "TRC-9206",
      paymentType: "Credit card",
      paymentDate: "08-Jan-2025",
      payerName: "TRC-9006",
      paymentStatus: "Overdue",
      nextBillingDate: "08-Jan-2026",
      note: "Payment overdue."
    }
  ];


  //  const filteredOrganizations = organization.filter(org => {
  //   console.log("Manjeet"+org);
  //   // console.log("Love"+organization.entries);
  //  //const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) || org.email.toLowerCase().includes(searchTerm.toLowerCase());
  // // const matchesFilter = filterStatus === "all" || org.status === filterStatus; const matchesPlan = filterPlan === "all" || org.plan.toLowerCase() === filterPlan;
  //  return ; });




  const getStatusColor = (status: string) => {
    if (!status) return 'bg-muted text-muted-foreground';
    switch (status.toLowerCase()) {
      case 'active': 
      case 'approved': 
        return 'bg-success text-success-foreground';
      case 'trial': 
        return 'bg-muted text-muted-foreground';
      case 'suspended': 
      case 'overdue': 
        return 'bg-destructive text-destructive-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      default: 
        return 'bg-muted text-muted-foreground';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'BAS': return 'bg-primary text-primary-foreground';
      case 'PRO': return 'bg-info text-info-foreground';
      case 'ENT': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const transformCompanyResponse = (company: any) => {
    if (!company) return null;

    const source = company?.data ?? company;
    if (!source) return null;

    const address = source.address || {};
    return {
      companyId: source.companyId,
      companyName: source.companyName,
      email: source.companyEmail || source.email,
      phoneNo: source.phoneNo,
      companyLogo: source.companyLogo,
      industryType: source.industryType || source.industry,
      requestType: source.requestType,
      createdAt: source.registerDate || source.createdAt,
      notes: source.notes,
      active: source.active ?? false,
      contactName: source.contactName,
      contactEmail: source.contactEmail,
      contactNo: source.contactNo,
      contactDesignation: source.contactDesignation,
      userType: source.userType,
      totalBranches: source.totalBranches,
      totalCounters: source.totalCounters,
      totalVisitors: source.totalVisitors,
      transactionId: source.transactionId,
      paymentType: source.paymentType,
      paymentDate: source.paymentDate,
      payerName: source.payerName,
      paymentStatus: source.paymentStatus,
      nextBillingDate: source.nextBillingDate,
      addressLine: address.address,
      city: address.city?.name,
      state: address.state?.name,
      country: address.country?.name,
      zipCode: address.zipCode,
      companyStatus: source.companyStatus || [],
    };
  };

  const formatFullAddress = (company: any) => {
    if (!company) return "-";
    const segments = [
      company.addressLine,
      company.city,
      company.state,
      company.country,
      company.zipCode,
    ].filter(Boolean);
    return segments.length ? segments.join(", ") : "-";
  };

  const formatDate = (value?: string) => {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (value?: string) => {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getUsagePercentage = (used: number, limit: number) => {
    return Math.round((used / limit) * 100);
  };

  const handleSuspendOrg = (orgId: string) => {
    console.log(`Suspending organization ${orgId}`);
  };

  const handleRestoreOrg = (orgId: string) => {
    console.log(`Restoring organization ${orgId}`);
  };

  const handleDeleteOrg = async (orgId: number) => {
    try {
      setIsDeleting(true);
      await deleteOrganization(orgId);
      setOrganization(prev =>
        Array.isArray(prev) ? prev.filter((org: any) => org.companyId !== orgId) : prev
      );
      setDeleteDialogOpen(false);
      setSelectedOrg(null);
    } catch (error) {
      console.error("Error deleting organization:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExportData = () => {
    console.log('Exporting organization data...');
  };

  // Handle search button click
  const handleSearch = () => {
    setPageNumber(0); // Reset to first page when searching
    setSearchTrigger(prev => prev + 1); // Trigger search
  };

  // Handle clear filters
  const handleClearFilters = () => {
    setSearchTerm("");
    setFromDate(undefined);
    setToDate(undefined);
    setFilterStatus("all");
    setFilterPlan("all");
    setPageNumber(0);
    setSearchTrigger(prev => prev + 1); // Trigger refresh
  };

  // Check if any filters are active
  const hasActiveFilters = searchTerm.trim() || fromDate || toDate || filterStatus !== "all" || filterPlan !== "all";

  // Add state for schedule date (around line 185, with other state declarations)
  const [scheduleDate, setScheduleDate] = useState<Date | undefined>(undefined);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Organizations Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage all tenant organizations and their subscriptions
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportData}>
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button onClick={() => navigate("/app/organizations/add")}>
            <Plus className="w-4 h-4 mr-2" />
            Add Organization
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Organizations
              </CardTitle>
              <Building2 className="w-5 h-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">566</div>
            <div className="text-sm text-success">+8 new orgs this month</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Organizations
              </CardTitle>
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">226</div>
            <div className="text-sm text-success">89% active rate this month</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Subscription Created
              </CardTitle>
              <CreditCard className="w-5 h-5 text-info" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">426</div>
            <div className="text-sm text-success">+156 new plan this month</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Renewal Alerts
              </CardTitle>
              <AlertTriangle className="w-5 h-5 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <div className="text-sm text-warning">Require attention</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>List of organization</CardTitle>
            <div className="flex gap-2 flex-wrap">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search By Org..." 
                  className="pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                />
              </div>
              <Button 
                variant="default"
                onClick={handleSearch}
              >
                Search
              </Button>
              
              {/* From Date Picker */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-[140px] justify-start text-left font-normal",
                      !fromDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {fromDate ? format(fromDate, "MMM dd, yyyy") : "From Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={fromDate}
                    onSelect={setFromDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              {/* To Date Picker */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-[140px] justify-start text-left font-normal",
                      !toDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {toDate ? format(toDate, "MMM dd, yyyy") : "To Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={toDate}
                    onSelect={setToDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="true">Active</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                  <SelectItem value="overdue">Expired</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={() => {
                  setPageNumber(0);
                  setSearchTrigger(prev => prev + 1);
                }}
              >
                <Filter className="w-4 h-4" />
                Apply Filters
              </Button>
              {/* Clear Filters Button (Undo) */}
              {hasActiveFilters && (
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 text-destructive hover:text-destructive"
                  onClick={handleClearFilters}
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No.</TableHead>
                <TableHead>Organizations</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Paid Amount</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Register Date</TableHead>
                <TableHead>Revenue Growth</TableHead>
                <TableHead>Branches</TableHead>
                <TableHead>Plan Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-8">
                    <div className="text-muted-foreground">Loading organizations...</div>
                  </TableCell>
                </TableRow>
              ) : organization.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-8">
                    <div className="text-muted-foreground">No organizations found</div>
                  </TableCell>
                </TableRow>
              ) : (
                organization.map((org: any, index: number) => {
                  const email = org.companyEmail || org.email;
                  const industry = org.industry || org.industryType;
                  const registerDate = org.registerDate || org.createdAt;
                  const branches = org.totalBranches ?? org.branches;
                  const planStatus = org.requestType || org.planStatus;

                  return (
                  <TableRow key={org.companyId}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{org.companyName || "-"}</div>
                          <div className="text-xs text-muted-foreground">ID: {org.companyId}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPlanColor(industry || "N/A")}>
                        {industry || "N/A"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">${org.paidAmount || "0.00"}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{email || "-"}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDate(registerDate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">-</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{branches ?? "-"}</div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={
                          planStatus === "Approved" 
                            ? "bg-success text-success-foreground"
                            : planStatus === "Pending"
                            ? "bg-warning text-warning-foreground"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {planStatus || "N/A"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-background">
                          <DropdownMenuItem onClick={() => {
                            handleViewOrganization(org);
                          }}>
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => {
                            handleEditOrganization(org);
                          }}>
                            <Pencil className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => {
                              setSelectedOrg(org);
                              setDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => {
                            setSelectedOrg(org);
                            setStatusDialogOpen(true);
                          }}>
                            <Send className="w-4 h-4 mr-2" />
                            Change Status
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>

          {/* Pagination - Add this after the table, before closing CardContent */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Showing {organization.length > 0 ? pageNumber * pageSize + 1 : 0} to {Math.min((pageNumber + 1) * pageSize, totalOrganizations)} of {totalOrganizations} organizations
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Records per page</span>
              <Select value={pageSize.toString()} onValueChange={(value) => {
                setPageSize(parseInt(value));
                setPageNumber(0); // Reset to first page when changing page size
              }}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center gap-1 ml-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setPageNumber(0)} 
                  disabled={pageNumber === 0}
                >
                  «
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setPageNumber(Math.max(0, pageNumber - 1))} 
                  disabled={pageNumber === 0}
                >
                  ‹
                </Button>
                <Button variant="default" size="sm">
                  {currentPage + 1}
                </Button>
                <span className="text-sm text-muted-foreground">of {totalPages}</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setPageNumber(pageNumber + 1)} 
                  disabled={pageNumber >= totalPages - 1}
                >
                  ›
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setPageNumber(totalPages - 1)} 
                  disabled={pageNumber >= totalPages - 1}
                >
                  »
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the organization
              {selectedOrg && ` "${selectedOrg.companyName}"`} and remove all associated data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (selectedOrg) {
                  handleDeleteOrg(selectedOrg.companyId);
                }
              }}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Change Status Dialog */}
      <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
        <DialogContent className="sm:max-w-[650px]">
          <DialogHeader>
            <DialogTitle>Change Status</DialogTitle>
            {/* Removed the double X button - Dialog already has close button */}
          </DialogHeader>
          {selectedOrg && (
            <div className="space-y-4">
              {/* Organization Info */}
              <div className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{selectedOrg.companyName || selectedOrg.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedOrg.companyEmail || selectedOrg.email}</div>
                </div>
                <Badge className="bg-success text-success-foreground">Current</Badge>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="status-select">Select Status</Label>
                  <Select defaultValue="restore">
                    <SelectTrigger id="status-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="restore">Restore</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="suspend">Suspend</SelectItem>
                      <SelectItem value="trial">Trial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="alert-type">Alters Type</Label>
                  <Select defaultValue="payment-due">
                    <SelectTrigger id="alert-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="payment-due">Payment Due</SelectItem>
                      <SelectItem value="renewal">Renewal</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="notice">Notice</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select defaultValue="high">
                    <SelectTrigger id="priority">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="platform">Select Platform</Label>
                  <Select defaultValue="sms">
                    <SelectTrigger id="platform">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="both">Email & SMS</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="schedule-date">Schedule Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !scheduleDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {scheduleDate ? format(scheduleDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={scheduleDate}
                        onSelect={setScheduleDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label htmlFor="schedule-time">Schedule Time</Label>
                  <div className="relative">
                    <Input 
                      id="schedule-time" 
                      type="time"
                      defaultValue="10:00"
                      className="pr-10"
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <Button variant="default">
                  Send Now
                </Button>
              </div>

              <div>
                <Label htmlFor="message">Message Content</Label>
                <Textarea 
                  id="message" 
                  placeholder="Enter Message here"
                  rows={4}
                  className="mt-2"
                />
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => setStatusDialogOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => setStatusDialogOpen(false)}
              className="flex-1"
            >
              Send Reminder
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}