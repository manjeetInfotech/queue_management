import { useState } from "react";
import { Plus, Edit, Trash2, Users, Clock, CheckCircle, TrendingUp, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PaginationEllipsis } from "@/components/ui/pagination";

interface Counter {
  id: string;
  counterNo: string;
  branch: string;
  branchCode: string;
  department: string;
  averageWaitTime: string;
  queueWait: number;
  manager: string;
  todayServed: number;
  status: "active" | "inactive";
}

const mockCounters: Counter[] = [
  {
    id: "1",
    counterNo: "01",
    branch: "Downtown Branch",
    branchCode: "BR001",
    department: "Finance",
    averageWaitTime: "4 min",
    queueWait: 10,
    manager: "Leslie Alexander",
    todayServed: 12,
    status: "inactive"
  },
  {
    id: "2",
    counterNo: "02",
    branch: "Mall Branch",
    branchCode: "BR002",
    department: "Tax Filing",
    averageWaitTime: "5 min",
    queueWait: 5,
    manager: "Guy Hawkins",
    todayServed: 10,
    status: "active"
  },
  {
    id: "3",
    counterNo: "03",
    branch: "Airport Branch",
    branchCode: "BR003",
    department: "Bills",
    averageWaitTime: "4 min",
    queueWait: 2,
    manager: "Savannah Nguyen",
    todayServed: 20,
    status: "active"
  }
];

const branches = ["Downtown Branch", "Mall Branch", "Airport Branch", "Main Branch"];
const departments = ["Finance", "Tax Filing", "Bills", "Customer Service"];
const services = ["Account Opening", "Deposits", "Withdrawals", "Loans", "Mortgage", "Insurance"];
const staff = ["Leslie Alexander", "Guy Hawkins", "Savannah Nguyen", "John Doe"];

export default function CounterManagement() {
  const [counters, setCounters] = useState<Counter[]>(mockCounters);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedCounter, setSelectedCounter] = useState<Counter | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const handleDelete = () => {
    if (selectedCounter) {
      setCounters(counters.filter(c => c.id !== selectedCounter.id));
      setShowDeleteDialog(false);
      setSelectedCounter(null);
    }
  };

  const handleStatusToggle = (counterId: string) => {
    setCounters(counters.map(c => 
      c.id === counterId ? { ...c, status: c.status === "active" ? "inactive" : "active" } : c
    ));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Counter Management</h1>
        <Button onClick={() => setShowAddDialog(true)} className="bg-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Counter
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Total Counters</p>
                <p className="text-3xl font-bold">{counters.length}</p>
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  +7.3%vs last month
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Customers Waiting</p>
                <p className="text-3xl font-bold">35</p>
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  +1.2%vs last month
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Avg Wait Time</p>
                <p className="text-3xl font-bold">15 min</p>
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  +1.2%vs last month
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Total Customer Served</p>
                <p className="text-3xl font-bold">45</p>
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  +1.2%vs last month
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Counters Table */}
      <Card>
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">All Counters ({counters.length})</h2>
            <div className="flex gap-2">
              <Select defaultValue="sort">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sort">Sort By</SelectItem>
                  <SelectItem value="counter">Counter No</SelectItem>
                  <SelectItem value="branch">Branch</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter By Branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Filter By Branch</SelectItem>
                  {branches.map((branch) => (
                    <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Counter No</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Avg Wait Time</TableHead>
                  <TableHead>Queue Wait</TableHead>
                  <TableHead>Manager</TableHead>
                  <TableHead>Today Served</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {counters.map((counter) => (
                  <TableRow key={counter.id}>
                    <TableCell className="font-medium">{counter.counterNo}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{counter.branch}</div>
                        <div className="text-sm text-muted-foreground">{counter.branchCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>{counter.department}</TableCell>
                    <TableCell>{counter.averageWaitTime}</TableCell>
                    <TableCell>{counter.queueWait}</TableCell>
                    <TableCell>{counter.manager}</TableCell>
                    <TableCell>{counter.todayServed}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={counter.status === "active" ? "default" : "secondary"}
                          className={counter.status === "active" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}
                        >
                          {counter.status === "active" ? "Active" : "Inactive"}
                        </Badge>
                        <Switch 
                          checked={counter.status === "active"}
                          onCheckedChange={() => handleStatusToggle(counter.id)}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-background">
                          <DropdownMenuItem 
                            onClick={() => {
                              setSelectedCounter(counter);
                              setShowEditDialog(true);
                            }}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => {
                              setSelectedCounter(counter);
                              setShowDeleteDialog(true);
                            }}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Records</span>
              <Select defaultValue="3">
                <SelectTrigger className="w-[70px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">of 3</span>
            </div>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive>1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">2</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">3</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">10</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </CardContent>
      </Card>

      {/* Add Counter Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Add Counter</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="counter-no">Counter No.</Label>
                <Input id="counter-no" placeholder="04" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="branch">Select Branch</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Branch" />
                  </SelectTrigger>
                  <SelectContent className="bg-background">
                    {branches.map((branch) => (
                      <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="department">Select Department</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent className="bg-background">
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Assign Service</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Staff" />
                  </SelectTrigger>
                  <SelectContent className="bg-background">
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>{service}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="staff">Assign Staff</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Staff" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {staff.map((member) => (
                    <SelectItem key={member} value={member}>{member}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowAddDialog(false)}
              className="bg-muted"
            >
              Cancel
            </Button>
            <Button onClick={() => setShowAddDialog(false)}>
              Add Counter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Counter Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Edit Counter</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-counter-no">Counter No.</Label>
                <Input id="edit-counter-no" defaultValue={selectedCounter?.counterNo} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-branch">Select Branch</Label>
                <Select defaultValue={selectedCounter?.branch}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Branch" />
                  </SelectTrigger>
                  <SelectContent className="bg-background">
                    {branches.map((branch) => (
                      <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-department">Select Department</Label>
                <Select defaultValue={selectedCounter?.department}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent className="bg-background">
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-service">Assign Service</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Staff" />
                  </SelectTrigger>
                  <SelectContent className="bg-background">
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>{service}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-staff">Assign Staff</Label>
              <Select defaultValue={selectedCounter?.manager}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Staff" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {staff.map((member) => (
                    <SelectItem key={member} value={member}>{member}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowEditDialog(false)}
              className="bg-muted"
            >
              Cancel
            </Button>
            <Button onClick={() => setShowEditDialog(false)}>
              Update Counter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Counter Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="sm:max-w-[440px]">
          <AlertDialogHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <Trash2 className="h-8 w-8 text-red-600" />
            </div>
            <AlertDialogTitle className="text-center text-xl">
              Delete Counter "{selectedCounter?.counterNo}"?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Are you sure? you want to delete this counter
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center gap-2">
            <AlertDialogCancel className="bg-background">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Yes, Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}