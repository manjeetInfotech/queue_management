import { useState } from "react";
import { 
  ChevronLeft,
  Download,
  Plus,
  Search,
  RefreshCcw,
  UserCheck,
  Users,
  Clock,
  TrendingUp,
  CalendarIcon,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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

// Mock departments data
const departmentsData = [
  {
    no: 1,
    department: "Revenue Department",
    service: "Land Records",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 34,
    assignEmployees: 34,
    assignPercentage: "76%"
  },
  {
    no: 2,
    department: "Revenue Department",
    service: "Property Registration",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 12,
    assignEmployees: 12,
    assignPercentage: "45%"
  },
  {
    no: 3,
    department: "Revenue Department",
    service: "Tax Collection",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 26,
    assignEmployees: 8,
    assignPercentage: "98%"
  },
  {
    no: 4,
    department: "Transport Department",
    service: "Driving License",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 32,
    assignEmployees: 9,
    assignPercentage: "66%"
  },
  {
    no: 5,
    department: "Transport Department",
    service: "Vehicle Registration",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 32,
    assignEmployees: 9,
    assignPercentage: "66%"
  },
  {
    no: 6,
    department: "Civil Supplies",
    service: "Ration Card",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 32,
    assignEmployees: 9,
    assignPercentage: "66%"
  },
  {
    no: 7,
    department: "Education Department",
    service: "School Admissions",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 32,
    assignEmployees: 9,
    assignPercentage: "66%"
  },
  {
    no: 8,
    department: "Law & Order / Police",
    service: "Verification",
    counters: "AD 12, SD43 , GR34, +3",
    queueWaiting: 32,
    assignEmployees: 9,
    assignPercentage: "66%"
  }
];

export default function ManageCounter() {
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(4);

  return (
    <div className="p-6 space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-red-50 dark:bg-red-950 flex items-center justify-center">
            <span className="text-sm font-semibold text-red-600">🏢</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">South branch</h1>
            <p className="text-sm text-muted-foreground">INV001</p>
          </div>
        </div>
        <Badge variant="outline" className="ml-auto bg-green-50 text-green-700 border-green-200">
          Active
        </Badge>
      </div>

      {/* Departments List Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Departments List</h2>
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
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Department
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Customers</CardTitle>
            <RefreshCcw className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">69</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Staff On Duty</CardTitle>
            <UserCheck className="h-5 w-5 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">16</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Customer Served</CardTitle>
            <Users className="h-5 w-5 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">45</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Wait Time</CardTitle>
            <Clock className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">4 min</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Departments Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Department</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Counters No., department" className="w-[280px] pl-10 pr-24" />
                <Button size="sm" className="absolute right-1 top-1/2 -translate-y-1/2">
                  Search
                </Button>
              </div>
              <div className="flex items-center gap-2 border rounded-md px-3">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">From</span>
              </div>
              <div className="flex items-center gap-2 border rounded-md px-3">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">To</span>
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Sort By</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="wait">Wait Time</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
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
                <TableHead>Department</TableHead>
                <TableHead>Services</TableHead>
                <TableHead>Counters No.</TableHead>
                <TableHead className="text-center">Queue Waiting</TableHead>
                <TableHead className="text-center">Assign Employees</TableHead>
                <TableHead className="text-center">Assign Employees</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departmentsData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.no}</TableCell>
                  <TableCell className="font-medium">{item.department}</TableCell>
                  <TableCell>{item.service}</TableCell>
                  <TableCell className="text-sm">{item.counters}</TableCell>
                  <TableCell className="text-center">{item.queueWaiting}</TableCell>
                  <TableCell className="text-center">{item.assignEmployees}</TableCell>
                  <TableCell className="text-center">{item.assignPercentage}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Legend and Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-green-500"></div>
                <span className="text-muted-foreground">Serving - 45 Counters</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-orange-500"></div>
                <span className="text-muted-foreground">On Break - 4 Counters</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-gray-500"></div>
                <span className="text-muted-foreground">Maintenance - 7 Counters</span>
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
                    <SelectItem value="4">4</SelectItem>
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
    </div>
  );
}
