import { useState } from "react";
import { 
  BarChart3,
  CheckCircle2,
  Clock,
  Download,
  Mail,
  Phone,
  Pause,
  Plus,
  RefreshCcw,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SlidersHorizontal,
  X,
  Calendar,
  Upload,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

// Mock data
const staffData = [
  {
    id: 1,
    name: "Wilbur Quitzon",
    staffId: "SID84246",
    avatar: "/placeholder.svg",
    email: "Mireille53@yahoo.com",
    phone: "7869830320",
    department: "General Medicine",
    service: "Diagnosis",
    role: "Counter Staff",
    loginTime: "07:54 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "01h:12m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "15-Aug-2025",
    counterNo: "A01",
    employeeId: "Emp0751",
    workingDays: "04AM-10 PM",
    status: "Active"
  },
  {
    id: 2,
    name: "Angel Nienow",
    staffId: "SID58965",
    avatar: "/placeholder.svg",
    email: "angel.n@yahoo.com",
    phone: "7869830321",
    department: "Operations",
    service: "Corporate",
    role: "Manager",
    loginTime: "08:30 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "00h:03m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "10-Jul-2025",
    counterNo: "M01",
    employeeId: "Emp0752",
    workingDays: "04AM-10 PM",
    status: "Active"
  },
  {
    id: 3,
    name: "Cecilia Pfeffer",
    staffId: "SID70624",
    avatar: "/placeholder.svg",
    email: "cecilia.p@yahoo.com",
    phone: "7869830322",
    department: "Investors",
    service: "Stock",
    role: "Counter Staff",
    loginTime: "09:00 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "00h:02m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "20-Jun-2025",
    counterNo: "A02",
    employeeId: "Emp0753",
    workingDays: "04AM-10 PM",
    status: "Active"
  },
  {
    id: 4,
    name: "Guy Heidenreich",
    staffId: "SID72545",
    avatar: "/placeholder.svg",
    email: "guy.h@yahoo.com",
    phone: "7869830323",
    department: "Brand",
    service: "Mini Fitness",
    role: "Counter Staff",
    loginTime: "07:20 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "01h:08m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "05-May-2025",
    counterNo: "A03",
    employeeId: "Emp0754",
    workingDays: "04AM-10 PM",
    status: "Active"
  },
  {
    id: 5,
    name: "Ian Bayer DDS",
    staffId: "SID97980",
    avatar: "/placeholder.svg",
    email: "ian.b@yahoo.com",
    phone: "7869830324",
    department: "Account Management",
    service: "Pregnancy Care",
    role: "Manager",
    loginTime: "06:55 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "00h:04m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "12-Apr-2025",
    counterNo: "M02",
    employeeId: "Emp0755",
    workingDays: "04AM-10 PM",
    status: "Active"
  },
  {
    id: 6,
    name: "Belinda Bayer",
    staffId: "SID49678",
    avatar: "/placeholder.svg",
    email: "belinda.b@yahoo.com",
    phone: "7869830325",
    department: "Technology",
    service: "Install TV",
    role: "Counter Staff",
    loginTime: "07:30 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "00h:09m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "18-Mar-2025",
    counterNo: "A04",
    employeeId: "Emp0756",
    workingDays: "04AM-10 PM",
    status: "Active"
  },
  {
    id: 7,
    name: "Brandon Littel",
    staffId: "SID37491",
    avatar: "/placeholder.svg",
    email: "brandon.l@yahoo.com",
    phone: "7869830326",
    department: "Finance",
    service: "ABC",
    role: "Manager",
    loginTime: "08:40 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "00h:12m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "25-Feb-2025",
    counterNo: "M03",
    employeeId: "Emp0757",
    workingDays: "04AM-10 PM",
    status: "Active"
  },
  {
    id: 8,
    name: "Julie Prosacco",
    staffId: "SID10304",
    avatar: "/placeholder.svg",
    email: "julie.p@yahoo.com",
    phone: "7869830327",
    department: "R&D",
    service: "Nutrition Care",
    role: "Counter Staff",
    loginTime: "07:40 AM",
    shiftTiming: "(04AM-10 PMI",
    breakTime: "00h:12m",
    modifiedOn: "12/Mar/2025, 10:30PM",
    joinDate: "30-Jan-2025",
    counterNo: "A05",
    employeeId: "Emp0758",
    workingDays: "04AM-10 PM",
    status: "Active"
  }
];

export default function StaffManagement() {
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(8);
  const [showLateLogins, setShowLateLogins] = useState(false);
  const [showOvertime, setShowOvertime] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Staff Management</h1>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <RefreshCcw className="w-4 h-4" />
            <span>Last updated: 2:48:04 PM</span>
          </div>
          <Button size="icon" variant="default" className="h-8 w-8">
            <Pause className="w-4 h-4" />
          </Button>
          <Select defaultValue="10min">
            <SelectTrigger className="w-[120px] h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10min">Last 10 mins</SelectItem>
              <SelectItem value="30min">Last 30 mins</SelectItem>
              <SelectItem value="1hour">Last hour</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button size="sm" onClick={() => setShowAssignDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Assign Shift
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled / On duty</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">28/24</div>
            <p className="text-xs text-green-600 mt-1">82% Utilization</p>
            <p className="text-xs text-green-600">+7.3%vs last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Absentees (Today)</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-1">2 unplanned, 1 approved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overtime (Week)</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12h 30m</div>
            <p className="text-xs text-muted-foreground mt-1">6 staff</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Service Time / Staff</CardTitle>
            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
              <Clock className="h-5 w-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">7m 40s</div>
            <p className="text-xs text-muted-foreground mt-1">P50</p>
          </CardContent>
        </Card>
      </div>

      {/* Shift & Attendance Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Shift & Attendance</CardTitle>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="lateLogins" 
                  checked={showLateLogins}
                  onCheckedChange={(checked) => setShowLateLogins(checked as boolean)}
                />
                <label htmlFor="lateLogins" className="text-sm font-medium cursor-pointer">
                  Show Late Logins Only
                </label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="overtime" 
                  checked={showOvertime}
                  onCheckedChange={(checked) => setShowOvertime(checked as boolean)}
                />
                <label htmlFor="overtime" className="text-sm font-medium cursor-pointer">
                  Show Overtime Only
                </label>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Staff name, department" className="pl-10" />
              </div>
              <Button>Search</Button>
              <Select defaultValue="all">
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Sort By</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="time">Login Time</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">No.</TableHead>
                <TableHead>Employee Name</TableHead>
                <TableHead>Email & Phone</TableHead>
                <TableHead>Departments & Services</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Login time</TableHead>
                <TableHead>Shift Timing's</TableHead>
                <TableHead>Break Time</TableHead>
                <TableHead>Modified On</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staffData.map((staff, index) => (
                <TableRow key={staff.id}>
                  <TableCell className="text-center">{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={staff.avatar} />
                        <AvatarFallback>{staff.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{staff.name}</div>
                        <div className="text-xs text-muted-foreground">{staff.staffId}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <Phone className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{staff.department}</div>
                      <div className="text-xs text-muted-foreground">{staff.service}</div>
                    </div>
                  </TableCell>
                  <TableCell>{staff.role}</TableCell>
                  <TableCell>{staff.loginTime}</TableCell>
                  <TableCell>{staff.shiftTiming}</TableCell>
                  <TableCell>{staff.breakTime}</TableCell>
                  <TableCell className="text-xs">{staff.modifiedOn}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => {
                          setSelectedStaff(staff);
                          setShowViewDialog(true);
                        }}>
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => {
                          setSelectedStaff(staff);
                          setShowAssignDialog(true);
                        }}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => {
                            setSelectedStaff(staff);
                            setShowDeleteDialog(true);
                          }}
                          className="text-destructive"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Footer with Status and Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>Active- 24 Staff members</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <span>Inactive- 5 Staff members</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Records</span>
                <Select value={recordsPerPage.toString()} onValueChange={(v) => setRecordsPerPage(Number(v))}>
                  <SelectTrigger className="w-16 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="8">8</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-muted-foreground">of 10</span>
              </div>

              <div className="flex items-center gap-1">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <Button 
                  variant={currentPage === 1 ? "default" : "ghost"} 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(1)}
                >
                  1
                </Button>
                <Button 
                  variant={currentPage === 2 ? "default" : "ghost"} 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(2)}
                >
                  2
                </Button>
                <Button 
                  variant={currentPage === 3 ? "default" : "ghost"} 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(3)}
                >
                  3
                </Button>
                <span className="px-2">...</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(10)}
                >
                  10
                </Button>
                
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(p => Math.min(10, p + 1))}
                  disabled={currentPage === 10}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(10)}
                  disabled={currentPage === 10}
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* View Employee Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>View Employee Shift & Attendance Details</DialogTitle>
              <div className="flex gap-2">
                <Button size="sm">Save Changes</Button>
                <Button size="sm" variant="secondary">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </DialogHeader>

          {selectedStaff && (
            <div className="space-y-6">
              {/* Employee Header */}
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={selectedStaff.avatar} />
                    <AvatarFallback>{selectedStaff.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold">{selectedStaff.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedStaff.staffId}</p>
                  </div>
                </div>
                <Badge className="bg-green-500">{selectedStaff.status}</Badge>
              </div>

              {/* Personal Details */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-blue-600">Personal Details</h4>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">Email address</Label>
                    <p className="text-sm font-medium">{selectedStaff.email}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Contact No.</Label>
                    <p className="text-sm font-medium">{selectedStaff.phone}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Join Date</Label>
                    <p className="text-sm font-medium">{selectedStaff.joinDate}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Counter no</Label>
                    <p className="text-sm font-medium">{selectedStaff.counterNo}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">Department</Label>
                    <p className="text-sm font-medium">{selectedStaff.department}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Service</Label>
                    <p className="text-sm font-medium">{selectedStaff.service}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Role</Label>
                    <p className="text-sm font-medium">{selectedStaff.role}</p>
                  </div>
                </div>
              </div>

              {/* In time/Out time & Shift */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-blue-600">In time/Out time & Shift</h4>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">In Time</Label>
                    <p className="text-sm font-medium">04:30PM</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Out Time</Label>
                    <p className="text-sm font-medium">11:30AM</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Shift Timing's</Label>
                    <p className="text-sm font-medium">Evening</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Assign Date</Label>
                    <p className="text-sm font-medium">15-Aug-2025</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">Break Time</Label>
                    <p className="text-sm font-medium">01hr :00mins</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Working Days</Label>
                    <p className="text-sm font-medium">04AM-10 PM</p>
                  </div>
                </div>
              </div>

              {/* Schedule Shift Time */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-blue-600">Schedule Shift Time</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Week Days</TableHead>
                      <TableHead>To</TableHead>
                      <TableHead>Form</TableHead>
                      <TableHead className="text-center">All</TableHead>
                      <TableHead className="text-center">1st Week</TableHead>
                      <TableHead className="text-center">2nd Week</TableHead>
                      <TableHead className="text-center">3rd Week</TableHead>
                      <TableHead className="text-center">4th Week</TableHead>
                      <TableHead className="text-center">5th Week</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                      <TableRow key={day}>
                        <TableCell>{day}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">04:30PM</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">11:30AM</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Checkbox checked={index === 0} />
                        </TableCell>
                        <TableCell className="text-center">
                          <Checkbox />
                        </TableCell>
                        <TableCell className="text-center">
                          <Checkbox checked={index === 2} />
                        </TableCell>
                        <TableCell className="text-center">
                          <Checkbox />
                        </TableCell>
                        <TableCell className="text-center">
                          <Checkbox checked={index === 2} />
                        </TableCell>
                        <TableCell className="text-center">
                          <Checkbox checked={index === 5} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Assign Shift Dialog */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>Assign Shift</DialogTitle>
              <div className="flex gap-2">
                <Button size="sm">Save Changes</Button>
                <Button size="sm" variant="secondary">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-6">
            {/* Personal Details */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-blue-600">Personal Details</h4>
              
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label>Profile Image</Label>
                  <Button variant="outline" className="w-full justify-start">
                    <Upload className="w-4 h-4 mr-2" />
                    Browse files
                  </Button>
                </div>
                <div>
                  <Label>Employee ID</Label>
                  <Input defaultValue="Emp0751" />
                </div>
                <div>
                  <Label>Name</Label>
                  <Input defaultValue="Wilbur Quitzon" />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select defaultValue="active">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label>Email address</Label>
                  <Input defaultValue="Mireille53@yahoo.com" />
                </div>
                <div>
                  <Label>Contact No.</Label>
                  <Input defaultValue="7869830320" />
                </div>
                <div>
                  <Label>Join Date</Label>
                  <Input defaultValue="15-Aug-2025" />
                </div>
                <div>
                  <Label>Counter no</Label>
                  <Input defaultValue="A01" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Department</Label>
                  <Input defaultValue="General Medicine" />
                </div>
                <div>
                  <Label>Service</Label>
                  <Input defaultValue="Diagnosis" />
                </div>
                <div>
                  <Label>Role</Label>
                  <Select defaultValue="counter">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="counter">Counter Staff</SelectItem>
                      <SelectItem value="manager">Manager</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* In time/Out time & Shift */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-blue-600">In time/Out time & Shift</h4>
              
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label>In Time</Label>
                  <div className="relative">
                    <Input defaultValue="04:30PM" />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div>
                  <Label>Out Time</Label>
                  <div className="relative">
                    <Input defaultValue="11:30PM" />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div>
                  <Label>Shift Timing's</Label>
                  <Select defaultValue="evening">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning</SelectItem>
                      <SelectItem value="evening">Evening</SelectItem>
                      <SelectItem value="night">Night</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Assign Date</Label>
                  <div className="relative">
                    <Input defaultValue="15-Aug-2025" />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Break Time</Label>
                  <div className="relative">
                    <Input defaultValue="01:00hr" />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div>
                  <Label>Working Days</Label>
                  <Select defaultValue="5">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="6">6</SelectItem>
                      <SelectItem value="7">7</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Schedule Shift Time */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-blue-600">Schedule Shift Time</h4>
                <div className="flex items-center gap-2">
                  <Switch />
                </div>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Week Days</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Form</TableHead>
                    <TableHead className="text-center">All</TableHead>
                    <TableHead className="text-center">1st Week</TableHead>
                    <TableHead className="text-center">2nd Week</TableHead>
                    <TableHead className="text-center">3rd Week</TableHead>
                    <TableHead className="text-center">4th Week</TableHead>
                    <TableHead className="text-center">5th Week</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                    <TableRow key={day}>
                      <TableCell>{day}</TableCell>
                      <TableCell>
                        <Select defaultValue="04:30PM">
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="04:30PM">04:30PM</SelectItem>
                            <SelectItem value="05:00PM">05:00PM</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Select defaultValue="11:30AM">
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="11:30AM">11:30AM</SelectItem>
                            <SelectItem value="12:00PM">12:00PM</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-center">
                        <Checkbox />
                      </TableCell>
                      <TableCell className="text-center">
                        <Checkbox />
                      </TableCell>
                      <TableCell className="text-center">
                        <Checkbox />
                      </TableCell>
                      <TableCell className="text-center">
                        <Checkbox />
                      </TableCell>
                      <TableCell className="text-center">
                        <Checkbox />
                      </TableCell>
                      <TableCell className="text-center">
                        <Checkbox />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 rounded-full bg-red-100 dark:bg-red-950 flex items-center justify-center mb-4">
              <Trash2 className="w-8 h-8 text-red-600" />
            </div>
            <DialogTitle className="text-center">Delete Shift</DialogTitle>
            <DialogDescription className="text-center">
              Are you sure, you want to delete this {selectedStaff?.name} shift?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:justify-center">
            <Button 
              variant="destructive" 
              onClick={() => {
                setShowDeleteDialog(false);
                setSelectedStaff(null);
              }}
            >
              Yes, Delete
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowDeleteDialog(false);
                setSelectedStaff(null);
              }}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
