import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  ThumbsUp,
  Zap,
  Search,
  Calendar,
  SlidersHorizontal,
  Download,
  Eye,
  Star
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

const employeeData = [
  {
    id: 1,
    name: "Wilbur Quitzon",
    staffId: "SID84246",
    avatar: "/placeholder.svg",
    services: "Diagnosis",
    counterNo: "A23",
    queueWaiting: 11005,
    todaysToken: "+12k",
    todayServed: "12%",
    rating: 4.3,
    score: "98%",
    status: "Serving"
  },
  {
    id: 2,
    name: "Angel Nienow",
    staffId: "SID58965",
    avatar: "/placeholder.svg",
    services: "24/7 Emergency",
    counterNo: "C12",
    queueWaiting: 800,
    todaysToken: "+3K",
    todayServed: "87%",
    rating: 3.1,
    score: "76%",
    status: "On Break"
  },
  {
    id: 3,
    name: "Guy Heidenreich",
    staffId: "SID72545",
    avatar: "/placeholder.svg",
    services: "Pathology",
    counterNo: "D14",
    queueWaiting: 500,
    todaysToken: "587",
    todayServed: "56%",
    rating: 4.2,
    score: "84%",
    status: "Serving"
  },
  {
    id: 3,
    name: "Belinda Bayer",
    staffId: "SID49678",
    avatar: "/placeholder.svg",
    services: "Pregnancy Care",
    counterNo: "B18",
    queueWaiting: 300,
    todaysToken: "+3K",
    todayServed: "87%",
    rating: 3.5,
    score: "67%",
    status: "Serving"
  }
];

export default function TeamPerformance() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(8);

  const handleViewEmployee = (employeeId: number) => {
    navigate(`/app/employee/performance?id=${employeeId}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Team Performance</h1>
        <div className="flex items-center gap-2">
          <Select defaultValue="services">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter By Services" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="services">Filter By Services</SelectItem>
              <SelectItem value="diagnosis">Diagnosis</SelectItem>
              <SelectItem value="emergency">24/7 Emergency</SelectItem>
              <SelectItem value="pathology">Pathology</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="monthly">
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Monthly" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Customers Served
            </CardTitle>
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12,546</div>
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +12.5% vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Wait Time
            </CardTitle>
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8.5 min</div>
            <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
              <TrendingDown className="w-3 h-3" />
              -2.3 min vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Customer Satisfaction
            </CardTitle>
            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
              <ThumbsUp className="h-5 w-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">94.2%</div>
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +1.2% vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Peak Hour Efficiency
            </CardTitle>
            <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
              <Zap className="h-5 w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">87.3%</div>
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +1.2% vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Employees Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Employees</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Staff name, department" className="pl-10" />
              </div>
              <Button>Search</Button>
              <div className="flex items-center gap-1 px-3 py-1.5 border rounded-md text-sm">
                <Calendar className="w-4 h-4" />
                <span className="text-muted-foreground">From</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 border rounded-md text-sm">
                <Calendar className="w-4 h-4" />
                <span className="text-muted-foreground">To</span>
              </div>
              <Select defaultValue="sortby">
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sortby">Sort By</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="performance">Performance</SelectItem>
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
                <TableHead>Services</TableHead>
                <TableHead>Counter No.</TableHead>
                <TableHead>Queue Waiting</TableHead>
                <TableHead>Today's Token</TableHead>
                <TableHead>Today Served</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employeeData.map((employee, index) => (
                <TableRow key={employee.id}>
                  <TableCell className="text-center">{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={employee.avatar} />
                        <AvatarFallback>
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-xs text-muted-foreground">{employee.staffId}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.services}</TableCell>
                  <TableCell>{employee.counterNo}</TableCell>
                  <TableCell>{employee.queueWaiting}</TableCell>
                  <TableCell>{employee.todaysToken}</TableCell>
                  <TableCell>{employee.todayServed}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{employee.rating}</span>
                    </div>
                  </TableCell>
                  <TableCell>{employee.score}</TableCell>
                  <TableCell>
                    <Badge
                      variant={employee.status === "Serving" ? "default" : "destructive"}
                      className={
                        employee.status === "Serving"
                          ? "bg-green-500 hover:bg-green-600"
                          : "bg-red-500 hover:bg-red-600"
                      }
                    >
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleViewEmployee(employee.id)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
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
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>Inactive- 5 Staff members</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Records</span>
                <Select
                  value={recordsPerPage.toString()}
                  onValueChange={(v) => setRecordsPerPage(Number(v))}
                >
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
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                >
                  «
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  ‹
                </Button>
                {[1, 2, 3].map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
                <span className="px-2">...</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(10)}
                >
                  10
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(Math.min(10, currentPage + 1))}
                  disabled={currentPage === 10}
                >
                  ›
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(10)}
                  disabled={currentPage === 10}
                >
                  »
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
