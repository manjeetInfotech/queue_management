import { ArrowLeft, Download, Eye, Mail, Phone, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock data for employees
const employeesData = [
  {
    id: 1,
    name: "Wilbur Quitzon",
    employeeId: "SID84246",
    email: "wilbur@example.com",
    phone: "+1234567890",
    avatar: "",
    maxWaitTime: "5m",
    avgServeTime: "4m",
    counterNo: "A01",
    status: "Serving"
  },
  {
    id: 2,
    name: "Angel Nienow",
    employeeId: "SID86965",
    email: "angel@example.com",
    phone: "+1234567891",
    avatar: "",
    maxWaitTime: "8m",
    avgServeTime: "3m",
    counterNo: "-",
    status: "On Break"
  },
  {
    id: 3,
    name: "Cecilia Pfeffer",
    employeeId: "SID70624",
    email: "cecilia@example.com",
    phone: "+1234567892",
    avatar: "",
    maxWaitTime: "12m",
    avgServeTime: "2m",
    counterNo: "A20",
    status: "Serving"
  }
];

export default function ViewDepartmentDetails() {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate("/app/queues")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold">View Department Details</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="default">
            Edit Branch Details
          </Button>
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Department Info Card */}
      <Card className="border-2 border-blue-200 bg-blue-50/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-2xl">
                👨‍⚕️
              </div>
              <div>
                <h2 className="text-lg font-semibold">General Consultation</h2>
                <p className="text-sm text-muted-foreground">SRT001</p>
              </div>
            </div>
            <Badge className="bg-blue-500 hover:bg-blue-600">Busy</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Counters</p>
                <p className="text-2xl font-bold">23</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Counters</p>
                <p className="text-2xl font-bold">15</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Employees</p>
                <p className="text-2xl font-bold">132</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Employees</p>
                <p className="text-2xl font-bold">90</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Queue Waiting</p>
                <p className="text-2xl font-bold">15 Customer</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Today Served</p>
                <p className="text-2xl font-bold">35%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Today's Token</p>
                <p className="text-2xl font-bold">+12K</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Performance Score</p>
                <p className="text-2xl font-bold">90%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg. Wait Time</p>
                <p className="text-2xl font-bold">15m</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Max. Wait Time</p>
                <p className="text-2xl font-bold">35m</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Customer Feedback Rating</p>
              <div className="flex items-center gap-2 mt-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <p className="text-2xl font-bold">4.3</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employees Table */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Employees</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No.</TableHead>
                <TableHead>Employee Name</TableHead>
                <TableHead>Email & Phone</TableHead>
                <TableHead className="text-center">Max Wait Time</TableHead>
                <TableHead className="text-center">Avg. Serve Time/Cases</TableHead>
                <TableHead className="text-center">Counter No</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employeesData.map((employee, index) => (
                <TableRow key={employee.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={employee.avatar} />
                        <AvatarFallback className="bg-orange-100 text-orange-600">
                          {employee.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-xs text-muted-foreground">{employee.employeeId}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">{employee.maxWaitTime}</TableCell>
                  <TableCell className="text-center">{employee.avgServeTime}</TableCell>
                  <TableCell className="text-center">{employee.counterNo}</TableCell>
                  <TableCell className="text-center">
                    <Badge 
                      variant={employee.status === "Serving" ? "default" : "secondary"}
                      className={
                        employee.status === "Serving" 
                          ? "bg-green-500 hover:bg-green-600" 
                          : "bg-red-500 hover:bg-red-600 text-white"
                      }
                    >
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
