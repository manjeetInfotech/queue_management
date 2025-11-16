import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Users,
  UserCheck,
  Clock,
  Download,
  Search,
  TrendingUp,
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Building2,
  RefreshCcw
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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

// Mock data for queues
const queueData = [
  {
    branch: "East Branch",
    branchCode: "BR002",
    department: "Accounts & Deposits",
    service: "Savings A/C",
    activeCounter: 13,
    queueLength: 11005,
    avgWaitTime: "4 min",
    activeEmp: 12,
    todaysToken: "+12k",
    todayServed: "12%",
    status: "Idle"
  },
  {
    branch: "Mall Branch",
    branchCode: "BR002",
    department: "Outpatient Department",
    service: "General Consultation",
    activeCounter: 23,
    queueLength: 800,
    avgWaitTime: "12 min",
    activeEmp: 21,
    todaysToken: "+3K",
    todayServed: "87%",
    status: "Overload"
  },
  {
    branch: "Airport Branch",
    branchCode: "BR003",
    department: "Transport Department",
    service: "Driving License",
    activeCounter: 8,
    queueLength: 500,
    avgWaitTime: "6 min",
    activeEmp: 18,
    todaysToken: "587",
    todayServed: "56%",
    status: "Normal"
  },
  {
    branch: "South Branch",
    branchCode: "BR012",
    department: "Outpatient Department",
    service: "General Consultation",
    activeCounter: 9,
    queueLength: 300,
    avgWaitTime: "12 min",
    activeEmp: 21,
    todaysToken: "+3K",
    todayServed: "87%",
    status: "Busy"
  }
];

export default function QueueManagement() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(4);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Queue Monitoring Overview</h1>
        <div className="flex gap-2">
          <Select defaultValue="branch">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter By Branch" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="branch">Filter By Branch</SelectItem>
              <SelectItem value="all">All Branches</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="monthly">
            <SelectTrigger className="w-[120px]">
              <CalendarIcon className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Branches</p>
                <div className="text-3xl font-bold">3</div>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +7.3%vs last month
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Building2 className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Customers</p>
                <div className="text-3xl font-bold">69</div>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +1.2%vs last month
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <RefreshCcw className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Staff On Duty</p>
                <div className="text-3xl font-bold">16</div>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +1.2%vs last month
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Customer Served</p>
                <div className="text-3xl font-bold">45</div>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +1.2%vs last month
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <UserCheck className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Wait Time</p>
                <div className="text-3xl font-bold">4 min</div>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +1.2%vs last month
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Queue List */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Queue List</h2>
              <div className="flex gap-2">
                <div className="relative">
                  <Input 
                    placeholder="Search Branch or Department" 
                    className="w-[250px] pr-24"
                  />
                  <Button size="sm" className="absolute right-1 top-1/2 -translate-y-1/2">
                    Search
                  </Button>
                </div>
                <Select defaultValue="sort">
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sort">Sort By</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                    <SelectItem value="wait">Wait Time</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="status">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter By Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="status">Filter By Status</SelectItem>
                    <SelectItem value="idle">Idle</SelectItem>
                    <SelectItem value="busy">Busy</SelectItem>
                    <SelectItem value="overload">Overload</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Branch</TableHead>
                  <TableHead>Department & Services</TableHead>
                  <TableHead className="text-center">Active Counter</TableHead>
                  <TableHead className="text-center">Queue Length</TableHead>
                  <TableHead className="text-center">Avg Wait Time</TableHead>
                  <TableHead className="text-center">Active Emp.</TableHead>
                  <TableHead className="text-center">Today's Token</TableHead>
                  <TableHead className="text-center">Today Served</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {queueData.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{item.branch}</div>
                        <div className="text-xs text-muted-foreground">{item.branchCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{item.department}</div>
                        <div className="text-xs text-muted-foreground">{item.service}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{item.activeCounter}</TableCell>
                    <TableCell className="text-center">{item.queueLength}</TableCell>
                    <TableCell className="text-center">{item.avgWaitTime}</TableCell>
                    <TableCell className="text-center">{item.activeEmp}</TableCell>
                    <TableCell className="text-center">{item.todaysToken}</TableCell>
                    <TableCell className="text-center">{item.todayServed}</TableCell>
                    <TableCell className="text-center">
                      <Badge 
                        className={
                          item.status === "Idle" ? "bg-yellow-500 hover:bg-yellow-600" :
                          item.status === "Overload" ? "bg-red-500 hover:bg-red-600" :
                          item.status === "Normal" ? "bg-gray-300 hover:bg-gray-400 text-gray-700" :
                          item.status === "Busy" ? "bg-yellow-500 hover:bg-yellow-600" :
                          ""
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Legend and Pagination */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm border-2 border-red-500"></div>
                  <span className="text-muted-foreground">VIP - 20 Visitor's</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm border-2 border-green-500"></div>
                  <span className="text-muted-foreground">Normal Visitors - 7K</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm border-2 border-blue-500"></div>
                  <span className="text-muted-foreground">Physically disabled - 2</span>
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
