import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Download, Star } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function ViewEmployeeDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const employeeId = searchParams.get("id");

  // Mock employee data - in real app, fetch based on employeeId
  const employee = {
    id: employeeId || "1",
    name: "Wilbur Quitzon",
    empId: "SID84246",
    avatar: "/api/placeholder/80/80",
    email: "Mireille53@yahoo.com",
    phone: "7869830320",
    joinDate: "15-Aug-2025",
    counter: "A01",
    department: "General Medicine",
    service: "Diagnosis",
    role: "Counter Staff",
    status: "Serving",
    avgTime: "6m",
    maxTime: "8m",
    perfScore: "82",
    feedbackRating: "4.3",
    inTime: "04:30AM",
    outTime: "11:30PM",
    shiftTime: "04AM-10 PM",
    breakTime: "23mins"
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">View Employee Details</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => navigate(`/app/staff/edit?id=${employee.id}`)}
          >
            Edit Branch Details
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Card */}
      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Employee Header */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={employee.avatar} alt={employee.name} />
                <AvatarFallback>
                  {employee.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-semibold">{employee.name}</h2>
                <p className="text-sm text-muted-foreground">{employee.empId}</p>
              </div>
            </div>
            <Badge className="bg-success hover:bg-success/80">
              {employee.status}
            </Badge>
          </div>

          {/* Personal Details */}
          <div>
            <h3 className="text-sm font-medium text-primary mb-4">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-medium mb-1">Email address</p>
                <p className="text-sm text-muted-foreground">{employee.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Contact No.</p>
                <p className="text-sm text-muted-foreground">{employee.phone}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Join Date</p>
                <p className="text-sm text-muted-foreground">{employee.joinDate}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Counter no</p>
                <p className="text-sm text-muted-foreground">{employee.counter}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              <div>
                <p className="text-sm font-medium mb-1">Department</p>
                <p className="text-sm text-muted-foreground">{employee.department}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Service</p>
                <p className="text-sm text-muted-foreground">{employee.service}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Role</p>
                <Badge variant="outline" className="text-sm">
                  {employee.role}
                </Badge>
              </div>
            </div>
          </div>

          {/* Performance Details */}
          <div>
            <h3 className="text-sm font-medium text-primary mb-4">Performance Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-medium mb-1">Avg time</p>
                <p className="text-sm text-muted-foreground">{employee.avgTime}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Max time</p>
                <p className="text-sm text-muted-foreground">{employee.maxTime}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Perf score</p>
                <p className="text-sm text-muted-foreground">{employee.perfScore}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Feedback Rating</p>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <p className="text-sm text-muted-foreground">{employee.feedbackRating}</p>
                </div>
              </div>
            </div>
          </div>

          {/* In time/Out time & Shift */}
          <div>
            <h3 className="text-sm font-medium text-primary mb-4">In time/Out time & Shift</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-medium mb-1">In Time</p>
                <p className="text-sm text-muted-foreground">{employee.inTime}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Out Time</p>
                <p className="text-sm text-muted-foreground">{employee.outTime}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Shift time</p>
                <p className="text-sm text-muted-foreground">{employee.shiftTime}</p>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Break Time</p>
                <p className="text-sm text-muted-foreground">{employee.breakTime}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
