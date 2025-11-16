import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Plus, 
  MapPin, 
  Users, 
  Clock, 
  Building,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Phone,
  Mail,
  CheckCircle,
  Settings,
  ArrowLeft,
  Download,
  TrendingUp,
  TrendingDown,
  UserPlus,
  Calendar,
  Star,
  X
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { getFilteredBranches, deleteBranch } from "@/services/BranchServices";

export default function Branches() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [branchFilter, setBranchFilter] = useState("all");
  const [showViewBranch, setShowViewBranch] = useState(false);
  const [showAddDepartment, setShowAddDepartment] = useState(false);
  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [showAddHoliday, setShowAddHoliday] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);
  const { toast } = useToast();

  // API data state
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalBranches, setTotalBranches] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  // Fetch branches from API
  const fetchBranches = async () => {
    try {
      setLoading(true);
      const response = await getFilteredBranches({
        pageNumber,
        pageSize,
        sortBy: "id",
        sortDir: "asc",
        name: searchTerm || undefined, // Send search term to backend
        isActive: statusFilter === "all" ? undefined : statusFilter === "active" ? true : false
      });
      console.log("Branches fetched:", response);
      if (response && response.status && response.data) {
        // Handle nested data structure
        const branchData = response.data.content || [];
        setBranches(branchData);
        setTotalBranches(response.data.totalItems || 0);
        setTotalPages(response.data.totalPages || 0);
        setCurrentPage(response.data.currentPage || 0);
      }
    } catch (error) {
      console.error("Error fetching branches:", error);
      toast({
        title: "Error",
        description: "Failed to fetch branches",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, [pageNumber, pageSize, searchTerm, statusFilter, toast]);

  const [branchForm, setBranchForm] = useState({
    name: "Downtown Branch",
    code: "123456",
    email: "Mireille53@yahoo.com",
    phone: "809-950-7408",
    manager: "Active",
    status: "Active",
    address: "Near Central Park or Next to ABC Hospital",
    fullAddress: "Near Central Park or Next to ABC Hospital",
    operatingHours: [
      { day: "Monday", openTime: "04:30PM", closeTime: "11:30AM", active: true },
      { day: "Tuesday", openTime: "04:30PM", closeTime: "11:30AM", active: true },
      { day: "Wednesday", openTime: "04:30PM", closeTime: "11:30AM", active: true },
      { day: "Thursday", openTime: "04:30PM", closeTime: "11:30AM", active: true },
      { day: "Friday", openTime: "04:30PM", closeTime: "11:30AM", active: true },
      { day: "Saturday", openTime: "04:30PM", closeTime: "11:30AM", active: true },
      { day: "Sunday", openTime: "04:30PM", closeTime: "11:30AM", active: true }
    ]
  });

  const [departmentForm, setDepartmentForm] = useState({
    name: "Finance",
    services: [
      { serviceName: "Cash Credit", counters: "2", employees: "3" },
      { serviceName: "Cash Credit", counters: "2", employees: "3" }
    ]
  });

  const [employeeForm, setEmployeeForm] = useState({
    employeeId: "SID84246",
    employeeName: "Wilbur Quitzon",
    email: "dolores.chambers@example.com",
    phone: "(480) 555-0103",
    department: "Transport Department",
    service: "Driving License",
    role: "Counter Staff",
    counterNo: "A01",
    staff: "Active"
  });

  const [holidayYear, setHolidayYear] = useState("2025");
  const [reuseHoliday, setReuseHoliday] = useState(true);
  const [holidays, setHolidays] = useState([
    { name: "Republic Day", date: "26/01/2025", reuse: true },
    { name: "Maha Shivartri", date: "21/02/2025", reuse: true },
    { name: "Holi", date: "18/03/2025", reuse: true },
    { name: "Good Friday", date: "14/04/2025", reuse: true },
    { name: "Eid al-Fitr", date: "29/05/2025", reuse: true },
    { name: "Guru Purnima", date: "22/06/2025", reuse: true },
    { name: "Independence Day", date: "11/07/2025", reuse: true }
  ]);

  const handleViewBranch = (branch: any) => {
    navigate(`/app/branches/add?mode=view&id=${branch.id}`);
  };

  const handleEditBranch = (branch: any) => {
    navigate(`/app/branches/add?mode=edit&id=${branch.id}`);
  };

  const handleDeleteBranch = (branch: any) => {
    setSelectedBranch(branch);
    setShowDeleteDialog(true);
  };

  const confirmDeleteBranch = async () => {
    if (!selectedBranch) return;

    try {
      await deleteBranch(selectedBranch.id);
      toast({
        title: "Success",
        description: "Branch deleted successfully",
      });
      setShowDeleteDialog(false);
      setSelectedBranch(null);
      // Refresh branches list
      fetchBranches();
    } catch (error) {
      console.error("Error deleting branch:", error);
      toast({
        title: "Error",
        description: "Failed to delete branch",
        variant: "destructive"
      });
    }
  };

  const handleAddService = () => {
    setDepartmentForm({
      ...departmentForm,
      services: [...departmentForm.services, { serviceName: "", counters: "", employees: "" }]
    });
  };

  // Filter is now handled by backend, but apply branch filter client-side
  const filteredBranches = branchFilter === "all" 
    ? branches 
    : branches.filter(b => b.id.toString() === branchFilter);

  // Calculate active and inactive counts
  const activeBranchesCount = branches.filter(b => b.status === true).length;
  const inactiveBranchesCount = branches.filter(b => b.status === false).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Branch Management</h1>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="monthly">
            <SelectTrigger className="w-[140px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => navigate("/app/branches/add")}>
            <Plus className="w-4 h-4 mr-2" />
            Add Branch
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Branches</p>
                <p className="text-3xl font-bold mt-2">{totalBranches}</p>
                <p className="text-sm text-success flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4" />
                  +7.3% vs last month
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Building className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Customers</p>
                <p className="text-3xl font-bold mt-2">
                  {branches.reduce((acc, b) => acc + (b.customers || 0), 0)}
                </p>
                <p className="text-sm text-success flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4" />
                  +1.2% vs last month
                </p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Staff On Duty</p>
                <p className="text-3xl font-bold mt-2">
                  {branches.reduce((acc, b) => acc + (b.employees || 0), 0)}
                </p>
                <p className="text-sm text-success flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4" />
                  +1.2% vs last month
                </p>
              </div>
              <div className="p-3 bg-info/10 rounded-lg">
                <Users className="w-6 h-6 text-info" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Customer Served</p>
                <p className="text-3xl font-bold mt-2">
                  {branches.reduce((acc, b) => acc + (b.todayServedPercentage || 0), 0)}
                </p>
                <p className="text-sm text-success flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4" />
                  +1.2% vs last month
                </p>
              </div>
              <div className="p-3 bg-warning/10 rounded-lg">
                <Users className="w-6 h-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Wait Time</p>
                <p className="text-3xl font-bold mt-2">
                  {branches.length > 0
                    ? Math.round(
                        branches.reduce((acc, b) => acc + (b.avgWaitTimeInMinutes || 0), 0) /
                          branches.length
                      )
                    : 0}{" "}
                  min
                </p>
                <p className="text-sm text-success flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4" />
                  +1.2% vs last month
                </p>
              </div>
              <div className="p-3 bg-destructive/10 rounded-lg">
                <Clock className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Branches Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Branches</CardTitle>
            <div className="flex items-center gap-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-[200px]"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={branchFilter} onValueChange={setBranchFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter By Branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Branches</SelectItem>
                  {branches.map(branch => (
                    <SelectItem key={branch.id} value={branch.id.toString()}>{branch.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Branch</TableHead>
                <TableHead>Active Counter</TableHead>
                <TableHead>Queue Wait.</TableHead>
                <TableHead>Avg Wait Time</TableHead>
                <TableHead>Employees</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Holdays count</TableHead>
                <TableHead>Today Served</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-8">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <span>Loading branches...</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredBranches.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                    No branches found
                  </TableCell>
                </TableRow>
              ) : (
                filteredBranches.map((branch) => (
                  <TableRow key={branch.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{branch.name}</div>
                        <div className="text-sm text-muted-foreground">{branch.companyName}</div>
                      </div>
                    </TableCell>
                    <TableCell>{branch.activeQueues || 0}</TableCell>
                    <TableCell>{branch.queueWait || 0}</TableCell>
                    <TableCell>
                      {branch.avgWaitTimeInMinutes ? `${branch.avgWaitTimeInMinutes} min` : "N/A"}
                    </TableCell>
                    <TableCell>{branch.employees || 0}</TableCell>
                    <TableCell>{branch.managerName || "N/A"}</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>{branch.todayServedPercentage}%</TableCell>
                    <TableCell>
                      <Badge className={branch.status ? "bg-success text-white" : "bg-destructive text-white"}>
                        {branch.status ? "Active" : "Inactive"}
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
                          <DropdownMenuItem onClick={() => handleViewBranch(branch)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setShowAddDepartment(true)}>
                            <Plus className="w-4 h-4 mr-2" />
                            Add Department
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setShowAddEmployee(true)}>
                            <UserPlus className="w-4 h-4 mr-2" />
                            Add Employee
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setShowAddHoliday(true)}>
                            <Calendar className="w-4 h-4 mr-2" />
                            Add Holiday
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditBranch(branch)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => handleDeleteBranch(branch)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-sm"></div>
                  <span className="text-sm">Active- {activeBranchesCount} Branches</span>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <div className="w-3 h-3 bg-destructive rounded-sm"></div>
                  <span className="text-sm">Inactive- {inactiveBranchesCount} Branches</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Records</span>
              <Select value={pageSize.toString()} onValueChange={(value) => setPageSize(parseInt(value))}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">of {totalBranches}</span>
              <div className="flex items-center gap-1 ml-4">
                <Button variant="outline" size="sm" onClick={() => setPageNumber(0)} disabled={pageNumber === 0}>«</Button>
                <Button variant="outline" size="sm" onClick={() => setPageNumber(Math.max(0, pageNumber - 1))} disabled={pageNumber === 0}>‹</Button>
                <Button variant="default" size="sm">{currentPage + 1}</Button>
                <span className="text-sm text-muted-foreground">of {totalPages}</span>
                <Button variant="outline" size="sm" onClick={() => setPageNumber(pageNumber + 1)} disabled={pageNumber >= totalPages - 1}>›</Button>
                <Button variant="outline" size="sm" onClick={() => setPageNumber(totalPages - 1)} disabled={pageNumber >= totalPages - 1}>»</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* View Branch Sheet */}
      <Sheet open={showViewBranch} onOpenChange={setShowViewBranch}>
        <SheetContent side="right" className="w-full sm:max-w-6xl overflow-y-auto">
          <SheetHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setShowViewBranch(false)}>
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <SheetTitle className="text-2xl">View Branch Details</SheetTitle>
              </div>
              <div className="flex gap-2">
                <Button>Edit Branch Details</Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </SheetHeader>

          {selectedBranch && (
            <div className="mt-6 space-y-6">
              {/* Branch Info Card */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={selectedBranch.image} alt={selectedBranch.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div>
                        <h3 className="text-xl font-bold">{selectedBranch.name}</h3>
                        <p className="text-sm text-muted-foreground">{selectedBranch.code}</p>
                      </div>
                    </div>
                    <Badge className="bg-success text-white">{selectedBranch.status}</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Email address</p>
                    <p className="font-medium mt-1">{selectedBranch.email}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Phone number</p>
                    <p className="font-medium mt-1">{selectedBranch.phone}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Branch Manager</p>
                    <p className="font-medium mt-1">{selectedBranch.manager}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Total Departments</p>
                    <p className="font-medium mt-1">{selectedBranch.totalDepartments}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Total Services</p>
                    <p className="font-medium mt-1">{selectedBranch.totalServices}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Total Employees</p>
                    <p className="font-medium mt-1">{selectedBranch.totalEmployees}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Active Employees</p>
                    <p className="font-medium mt-1">{selectedBranch.activeEmployees}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Total Counters</p>
                    <p className="font-medium mt-1">{selectedBranch.totalCounters}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Active Counters</p>
                    <p className="font-medium mt-1">{selectedBranch.activeCounters}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Queue Waiting</p>
                    <p className="font-medium mt-1">{selectedBranch.queueWaiting} Customer</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Today Served</p>
                    <p className="font-medium mt-1">{selectedBranch.todayServed}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Tokens</p>
                    <p className="font-medium mt-1">{selectedBranch.tokens}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Customer Feedback Rating</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{selectedBranch.feedbackRating}</span>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Performance Score</p>
                    <p className="font-medium mt-1">{selectedBranch.performanceScore}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Avg. Wait Time</p>
                    <p className="font-medium mt-1">{selectedBranch.avgWaitTime}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">Max. Wait Time</p>
                    <p className="font-medium mt-1">{selectedBranch.maxWaitTime}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Operating Hours */}
              <div>
                <h3 className="text-lg font-semibold mb-4">In time/Out Time</h3>
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Week Days</TableHead>
                          <TableHead>Open Time</TableHead>
                          <TableHead>Close Time</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedBranch.operatingHours && Array.isArray(selectedBranch.operatingHours) ? (
                          selectedBranch.operatingHours.map((hours: any) => (
                            <TableRow key={hours.day}>
                              <TableCell>{hours.day}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  {hours.openTime}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  {hours.closeTime}
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={3} className="text-center text-muted-foreground">
                              No operating hours available
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Departments */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Departments</h3>
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>No.</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Service</TableHead>
                          <TableHead>Total Counters</TableHead>
                          <TableHead>Total Employees</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedBranch.departments && Array.isArray(selectedBranch.departments) ? (
                          selectedBranch.departments.map((dept: any) => (
                            <TableRow key={dept.no}>
                              <TableCell>{dept.no}</TableCell>
                              <TableCell>{dept.name}</TableCell>
                              <TableCell>{dept.service}</TableCell>
                              <TableCell>{dept.totalCounters}</TableCell>
                              <TableCell>{dept.totalEmployees}</TableCell>
                              <TableCell>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center text-muted-foreground">
                              No departments available
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Employees */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Employees</h3>
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>No.</TableHead>
                          <TableHead>Employee Name</TableHead>
                          <TableHead>Email & Phone</TableHead>
                          <TableHead>Department & Service</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Counter No</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedBranch.employeesList?.map((emp: any) => (
                          <TableRow key={emp.no}>
                            <TableCell>{emp.no}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <img src={emp.avatar} alt={emp.name} className="w-8 h-8 rounded-full" />
                                <div>
                                  <div className="font-medium">{emp.name}</div>
                                  <div className="text-xs text-muted-foreground">{emp.id}</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <Phone className="w-4 h-4" />
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">{emp.department}</div>
                                <div className="text-xs text-muted-foreground">{emp.service}</div>
                              </div>
                            </TableCell>
                            <TableCell>{emp.role}</TableCell>
                            <TableCell>{emp.counterNo}</TableCell>
                            <TableCell>
                              <Badge className={emp.status === "Active" ? "bg-success text-white" : "bg-destructive text-white"}>
                                {emp.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Holidays */}
              <div>
                <Card>
                  <CardContent className="p-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Holiday name</TableHead>
                          <TableHead>Dates</TableHead>
                          <TableHead>Reuse</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedBranch.holidays && Array.isArray(selectedBranch.holidays) ? (
                          selectedBranch.holidays.map((holiday: any, index: number) => (
                            <TableRow key={index}>
                              <TableCell>{holiday.name}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Calendar className="w-4 h-4 text-muted-foreground" />
                                  {holiday.date}
                                </div>
                              </TableCell>
                              <TableCell>
                                <Switch checked={holiday.reuse} />
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={3} className="text-center text-muted-foreground">
                              No holidays available
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Add Department Dialog */}
      <Dialog open={showAddDepartment} onOpenChange={setShowAddDepartment}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Add Department</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label>Department</Label>
              <Input value={departmentForm.name} onChange={(e) => setDepartmentForm({...departmentForm, name: e.target.value})} />
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <div className="space-y-4">
                {departmentForm.services.map((service, index) => (
                  <div key={index} className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Service name</Label>
                      <Input value={service.serviceName} placeholder="Cash Credit" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Counters</Label>
                      <Input value={service.counters} placeholder="2" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Total Employees</Label>
                      <Input value={service.employees} placeholder="3" />
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="link" className="mt-4" onClick={handleAddService}>
                <Plus className="w-4 h-4 mr-2" />
                Add Service
              </Button>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddDepartment(false)}>Cancel</Button>
              <Button onClick={() => {
                toast({ title: "Department added successfully" });
                setShowAddDepartment(false);
              }}>Add Department</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Employee Dialog */}
      <Dialog open={showAddEmployee} onOpenChange={setShowAddEmployee}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Add Employee</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Employee ID</Label>
                <Input value={employeeForm.employeeId} />
              </div>
              <div className="space-y-2">
                <Label>Employee Name</Label>
                <Input value={employeeForm.employeeName} />
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input type="email" value={employeeForm.email} />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input value={employeeForm.phone} />
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={employeeForm.department}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Transport Department">Transport Department</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Service</Label>
                <Select value={employeeForm.service}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Driving License">Driving License</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={employeeForm.role}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Counter Staff">Counter Staff</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Counter No.</Label>
                <Select value={employeeForm.counterNo}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A01">A01</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Staff</Label>
                <Select value={employeeForm.staff}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddEmployee(false)}>Cancel</Button>
              <Button onClick={() => {
                toast({ title: "Employee added successfully" });
                setShowAddEmployee(false);
              }}>Add Employee</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Holiday Dialog */}
      <Dialog open={showAddHoliday} onOpenChange={setShowAddHoliday}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Add Holiday</DialogTitle>
          </DialogHeader>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Reuse Holiday</span>
                <Switch checked={reuseHoliday} onCheckedChange={setReuseHoliday} />
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setShowAddEmployee(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Employees
                </Button>
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <Select value={holidayYear} onValueChange={setHolidayYear}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2025">2025</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="icon">›</Button>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Holiday name</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Reuse</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {holidays.map((holiday, index) => (
                  <TableRow key={index}>
                    <TableCell>{holiday.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        {holiday.date}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch checked={holiday.reuse} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddHoliday(false)}>Cancel</Button>
              <Button onClick={() => {
                toast({ title: "Holidays added successfully" });
                setShowAddHoliday(false);
              }}>Add Holiday</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Branch Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader className="items-center">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <Trash2 className="w-8 h-8 text-destructive" />
            </div>
            <AlertDialogTitle className="text-center">
              Delete Branch
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Are you sure you want to delete this record?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row gap-2 justify-center">
            <AlertDialogAction 
              className="bg-destructive hover:bg-destructive/90"
              onClick={confirmDeleteBranch}
            >
              Yes
            </AlertDialogAction>
            <AlertDialogCancel onClick={() => {
              setShowDeleteDialog(false);
              setSelectedBranch(null);
            }}>
              No
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
