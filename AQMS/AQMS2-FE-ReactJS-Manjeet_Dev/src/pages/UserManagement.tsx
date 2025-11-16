import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, MoreVertical, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Upload } from "lucide-react";

// Mock user data
const usersData = [
  {
    id: "1",
    name: "Wilbur Quitzon",
    staffId: "SID84246",
    avatar: "",
    branch: "Downtown Branch",
    branchCode: "BR001",
    department: "Finance",
    role: "Manager",
    counterNo: "No Show",
    shiftTime: "08:00 AM- 07:00 PM",
    addedOn: "19/June/2025",
    status: "Active",
  },
  {
    id: "2",
    name: "Angel Nienow",
    staffId: "SID58965",
    avatar: "",
    branch: "Mall Branch",
    branchCode: "BR002",
    department: "Tax Filing",
    role: "Assistant",
    counterNo: "No Show",
    shiftTime: "08:00 AM- 07:00 PM",
    addedOn: "20/May/2025",
    status: "Active",
  },
  {
    id: "3",
    name: "Cecilia Pfeffer",
    staffId: "SID70624",
    avatar: "",
    branch: "Airport Branch",
    branchCode: "BR003",
    department: "Bills",
    role: "Counter Staff",
    counterNo: "A231",
    shiftTime: "08:00 AM- 07:00 PM",
    addedOn: "02/May/2025",
    status: "Active",
  },
];

// Mock roles data
const rolesData = [
  {
    id: "1",
    role: "Manager",
    department: "Finance",
    addedOn: "19/June/2025",
    lastUpdated: "2 min ago",
    status: "Active",
  },
  {
    id: "2",
    role: "Assistant",
    department: "Tax Filing",
    addedOn: "20/May/2025",
    lastUpdated: "1 day ago",
    status: "Active",
  },
  {
    id: "3",
    role: "Front desk",
    department: "Bills",
    addedOn: "02/May/2025",
    lastUpdated: "2 days ago",
    status: "Active",
  },
];

const permissions = [
  "Call Screen Read",
  "Counter Read",
  "Counter Add",
  "Dashboard",
  "Booking Setting",
  "Logo Update",
  "Booking Edit",
  "Booking Status Update",
  "Booking Delete",
  "Counter Edit",
  "Counter Delete",
  "Booking Check-in",
  "Service Read",
  "Service Add",
  "Service Edit",
  "Service Delete",
  "Message Template Edit",
  "Reports",
  "Staff Read",
  "Staff Add",
  "Staff Edit",
  "Staff Delete",
  "Staff Password Change",
];

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState("users");
  const [showAddUserDialog, setShowAddUserDialog] = useState(false);
  const [showAddRoleDialog, setShowAddRoleDialog] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(3);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const handlePermissionToggle = (permission: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permission)
        ? prev.filter((p) => p !== permission)
        : [...prev, permission]
    );
  };

  const handleSelectAll = () => {
    if (selectedPermissions.length === permissions.length) {
      setSelectedPermissions([]);
    } else {
      setSelectedPermissions(permissions);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">User Management</h1>
        {activeTab === "users" ? (
          <Dialog open={showAddUserDialog} onOpenChange={setShowAddUserDialog}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Add User</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-3 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="userName">User Name</Label>
                  <Input id="userName" placeholder="04" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="(480) 555-0103" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" placeholder="dolores.chambers@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branch">Select Branch</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Branch" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="br001">Downtown Branch</SelectItem>
                      <SelectItem value="br002">Mall Branch</SelectItem>
                      <SelectItem value="br003">Airport Branch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Select Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="tax">Tax Filing</SelectItem>
                      <SelectItem value="bills">Bills</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">
                    <span className="text-destructive">*</span>Select Role
                  </Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manager">Manager</SelectItem>
                      <SelectItem value="assistant">Assistant</SelectItem>
                      <SelectItem value="staff">Counter Staff</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="counter">
                    <span className="text-destructive">*</span>Counter No.
                  </Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="01" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="01">01</SelectItem>
                      <SelectItem value="02">02</SelectItem>
                      <SelectItem value="03">03</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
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
                <div className="space-y-2">
                  <Label>Upload Image</Label>
                  <div className="flex items-center gap-2">
                    <Input placeholder="Browse files" className="flex-1" />
                    <Button variant="outline" size="icon">
                      <Upload className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex justify-start gap-2">
                <Button onClick={() => setShowAddUserDialog(false)}>Add User</Button>
                <Button variant="outline" onClick={() => setShowAddUserDialog(false)}>
                  Cancel
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        ) : (
          <Dialog open={showAddRoleDialog} onOpenChange={setShowAddRoleDialog}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Role
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Add Role</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="roleName">Role Name</Label>
                  <Input id="roleName" placeholder="Role Name" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Permissions</Label>
                    <Button
                      variant="link"
                      onClick={handleSelectAll}
                      className="text-sm"
                    >
                      Select All/unselect All
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {permissions.map((permission) => (
                      <div key={permission} className="flex items-center space-x-2">
                        <Checkbox
                          id={permission}
                          checked={selectedPermissions.includes(permission)}
                          onCheckedChange={() => handlePermissionToggle(permission)}
                        />
                        <label
                          htmlFor={permission}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {permission}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-start gap-2">
                <Button onClick={() => setShowAddRoleDialog(false)}>Add Role</Button>
                <Button variant="outline" onClick={() => setShowAddRoleDialog(false)}>
                  Cancel
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Card>
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full justify-start mb-6 bg-transparent border-b rounded-none p-0 h-auto">
              <TabsTrigger 
                value="users" 
                className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Users
              </TabsTrigger>
              <TabsTrigger 
                value="roles" 
                className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Roles
              </TabsTrigger>
            </TabsList>

            <TabsContent value="users">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Users ({usersData.length})</h2>
                  <div className="flex gap-2">
                    <Select defaultValue="sort">
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Sort By" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sort">Sort By</SelectItem>
                        <SelectItem value="name">Name</SelectItem>
                        <SelectItem value="date">Date</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="branch">
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter By Branch" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="branch">Filter By Branch</SelectItem>
                        <SelectItem value="br001">Downtown Branch</SelectItem>
                        <SelectItem value="br002">Mall Branch</SelectItem>
                        <SelectItem value="br003">Airport Branch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User Name</TableHead>
                        <TableHead>Branch</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Counter No</TableHead>
                        <TableHead>Shift Time</TableHead>
                        <TableHead>Added On</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {usersData.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={user.avatar} />
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{user.name}</div>
                                <div className="text-sm text-muted-foreground">{user.staffId}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{user.branch}</div>
                              <div className="text-sm text-muted-foreground">{user.branchCode}</div>
                            </div>
                          </TableCell>
                          <TableCell>{user.department}</TableCell>
                          <TableCell>{user.role}</TableCell>
                          <TableCell>{user.counterNo}</TableCell>
                          <TableCell>{user.shiftTime}</TableCell>
                          <TableCell>{user.addedOn}</TableCell>
                          <TableCell>
                            <Badge className="bg-green-500 hover:bg-green-600">{user.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Switch defaultChecked />
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View</DropdownMenuItem>
                                  <DropdownMenuItem>Edit</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">Records</span>
                    <Select defaultValue="3">
                      <SelectTrigger className="w-[70px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-sm">of 3</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="icon" disabled={currentPage === 1}>
                      <ChevronsLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" disabled={currentPage === 1}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="default" size="icon">
                      1
                    </Button>
                    <Button variant="outline" size="icon">
                      2
                    </Button>
                    <Button variant="outline" size="icon">
                      3
                    </Button>
                    <Button variant="outline" size="icon" disabled>
                      ...
                    </Button>
                    <Button variant="outline" size="icon">
                      10
                    </Button>
                    <Button variant="outline" size="icon">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <ChevronsRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="roles">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Roles ({rolesData.length})</h2>
                  <div className="flex gap-2">
                    <Select defaultValue="sort">
                      <SelectTrigger className="w-[140px]">
                        <SelectValue placeholder="Sort By" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sort">Sort By</SelectItem>
                        <SelectItem value="name">Name</SelectItem>
                        <SelectItem value="date">Date</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="branch">
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter By Branch" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="branch">Filter By Branch</SelectItem>
                        <SelectItem value="br001">Downtown Branch</SelectItem>
                        <SelectItem value="br002">Mall Branch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Role</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Added On</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rolesData.map((role) => (
                        <TableRow key={role.id}>
                          <TableCell className="font-medium">{role.role}</TableCell>
                          <TableCell>{role.department}</TableCell>
                          <TableCell>{role.addedOn}</TableCell>
                          <TableCell>{role.lastUpdated}</TableCell>
                          <TableCell>
                            <Badge className="bg-green-500 hover:bg-green-600">{role.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Switch defaultChecked />
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View</DropdownMenuItem>
                                  <DropdownMenuItem>Edit</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">Records</span>
                    <Select defaultValue="3">
                      <SelectTrigger className="w-[70px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-sm">of 3</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="icon" disabled={currentPage === 1}>
                      <ChevronsLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" disabled={currentPage === 1}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="default" size="icon">
                      1
                    </Button>
                    <Button variant="outline" size="icon">
                      2
                    </Button>
                    <Button variant="outline" size="icon">
                      3
                    </Button>
                    <Button variant="outline" size="icon" disabled>
                      ...
                    </Button>
                    <Button variant="outline" size="icon">
                      10
                    </Button>
                    <Button variant="outline" size="icon">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <ChevronsRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
