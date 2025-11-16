import { useState } from "react";
import { 
  Search,
  Plus,
  UserX,
  Wrench,
  RefreshCw,
  SlidersHorizontal,
  Users,
  UserCheck,
  Clock,
  TrendingUp,
  Download,
  RotateCcw,
  Pause,
  AlertCircle,
  X
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// Mock counter data
const countersData = [
  {
    id: "A1",
    status: "unassigned",
    staff: null,
    queue: "1 Waiting"
  },
  {
    id: "A2",
    status: "serving",
    staff: { name: "Shari Bergstrom", avatar: "/placeholder.svg" },
    queue: "5478 Waiting"
  },
  {
    id: "A3",
    status: "maintenance",
    staff: null,
    queue: "0 Waiting"
  },
  {
    id: "A4",
    status: "offline",
    staff: { name: "Gladys O'Kon", avatar: "/placeholder.svg" },
    queue: "2784 Waiting"
  },
  {
    id: "A5",
    status: "serving",
    staff: { name: "Mrs. Anthony Hyatt", avatar: "/placeholder.svg" },
    queue: "475 Waiting"
  },
  {
    id: "A6",
    status: "serving",
    staff: { name: "Ellis Whineiser", avatar: "/placeholder.svg" },
    queue: "253 Waiting"
  },
  {
    id: "A7",
    status: "unassigned",
    staff: null,
    queue: "0 Waiting"
  },
  {
    id: "A8",
    status: "serving",
    staff: { name: "Sandra Zemlak", avatar: "/placeholder.svg" },
    queue: "275 Waiting"
  },
  {
    id: "A8",
    status: "maintenance",
    staff: { name: "Pratik Pandey", avatar: "/placeholder.svg" },
    queue: "9 Waiting"
  },
  {
    id: "A9",
    status: "serving",
    staff: null,
    queue: "887 Waiting"
  },
  {
    id: "A10",
    status: "serving",
    staff: null,
    queue: "283 Waiting"
  },
  {
    id: "A5",
    status: "serving",
    staff: { name: "Dr. Lorena Wehner", avatar: "/placeholder.svg" },
    queue: "1 Waiting"
  }
];

export default function AssignCounter() {
  const [addEmployeeOpen, setAddEmployeeOpen] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Queue Monitoring Overview</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <RotateCcw className="w-4 h-4" />
            <span>Last updated: 2:48:04 PM</span>
          </div>
          <Button size="sm" variant="outline">
            <Pause className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="10">
            <SelectTrigger className="w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">Last 10 mins</SelectItem>
              <SelectItem value="30">Last 30 mins</SelectItem>
              <SelectItem value="60">Last 60 mins</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setAddEmployeeOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Customers Waiting</CardTitle>
            <AlertCircle className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">5</div>
            <p className="text-xs text-red-600 mt-1">
              2 Urgents
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Currently Serving</CardTitle>
            <Users className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4</div>
            <p className="text-xs text-blue-600 mt-1">
              6 Active Counter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Wait Time</CardTitle>
            <Clock className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">16m</div>
            <p className="text-xs text-green-600 mt-1">
              Up 5 % since yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Customer Served</CardTitle>
            <UserCheck className="h-5 w-5 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">45</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Customer Reallocation Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-semibold">Customer Reallocation</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Select Customer</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Mobile number or token" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Customer 1</SelectItem>
                  <SelectItem value="2">Customer 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Move to Counter</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose destination counter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a1">Counter A1</SelectItem>
                  <SelectItem value="a2">Counter A2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full">
                Move Customer
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Counter Status Overview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Counter Status Overview</h2>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Staff name or Counter" className="w-[250px] pl-10" />
            </div>
            <Button size="sm" variant="outline">
              Search
            </Button>
            <Button size="sm" variant="outline">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-4 gap-4">
          {countersData.map((counter, index) => (
            <Card key={index} className="relative">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
                      <span className="text-sm font-semibold text-blue-600">{counter.id}</span>
                    </div>
                    {counter.status === "maintenance" && (
                      <Badge variant="outline" className="text-xs">
                        <Wrench className="w-3 h-3 mr-1" />
                        Maintenance
                      </Badge>
                    )}
                    {counter.status === "serving" && (
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        Serving
                      </Badge>
                    )}
                    {counter.status === "offline" && (
                      <Badge variant="destructive" className="text-xs">
                        Offline
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {counter.staff ? (
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={counter.staff.avatar} />
                        <AvatarFallback>{counter.staff.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{counter.staff.name}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <UserX className="h-8 w-8" />
                      <span className="text-sm">Unassign</span>
                    </div>
                  )}

                  <div className="text-sm text-muted-foreground">
                    Queue: <span className="font-medium text-foreground">{counter.queue}</span>
                  </div>

                  {counter.status === "unassigned" || !counter.staff ? (
                    <Button variant="outline" size="sm" className="w-full">
                      <RefreshCw className="w-3 h-3 mr-1" />
                      Assign Now
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" className="w-full">
                      <UserX className="w-3 h-3 mr-1" />
                      Unassign
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Employee Dialog */}
      <Dialog open={addEmployeeOpen} onOpenChange={setAddEmployeeOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>Add Employee</DialogTitle>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setAddEmployeeOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="employee-id">Employee ID</Label>
              <Input id="employee-id" placeholder="SID84246" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="employee-name">Employee Name</Label>
              <Input id="employee-name" placeholder="Wilbur Quitzon" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="address.chamber@lovamps.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" placeholder="(480) 555-0103" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Select>
                <SelectTrigger id="department">
                  <SelectValue placeholder="Transport Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="transport">Transport Department</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="general">General Consultation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="service">Service</Label>
              <Select>
                <SelectTrigger id="service">
                  <SelectValue placeholder="Driving License" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="license">Driving License</SelectItem>
                  <SelectItem value="consultation">Consultation</SelectItem>
                  <SelectItem value="emergency">Emergency Service</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Counter Staff" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="counter">Counter Staff</SelectItem>
                  <SelectItem value="supervisor">Supervisor</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="counter">Counter No.</Label>
              <Select>
                <SelectTrigger id="counter">
                  <SelectValue placeholder="A01" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a01">A01</SelectItem>
                  <SelectItem value="a02">A02</SelectItem>
                  <SelectItem value="a03">A03</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="staff">Staff</Label>
              <Select>
                <SelectTrigger id="staff">
                  <SelectValue placeholder="Active" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="break">On Break</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setAddEmployeeOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setAddEmployeeOpen(false)}>
              Add Employee
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
