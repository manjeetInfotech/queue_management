import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Download, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function EmployeePerformanceDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const employeeId = searchParams.get("id");

  // Mock employee data
  const employee = {
    name: "Wilbur Quitzon",
    staffId: "SID84246",
    avatar: "/placeholder.svg",
    status: "Serving",
    email: "Mireille53@yahoo.com",
    contactNo: "7869830320",
    joinDate: "15-Aug-2025",
    counterNo: "A01",
    department: "General Medicine",
    service: "Diagnosis",
    role: "Counter Staff",
    avgTime: "6m",
    maxTime: "8m",
    perfScore: "82 %",
    feedbackRating: 4.3,
    todaysToken: "29385",
    queueWaiting: "685",
    todayServed: "96 %",
    forwardedTokens: "76",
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
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold">Employee and Performance Details</h1>
        </div>
        <Button variant="secondary">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Employee Card */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          {/* Employee Header */}
          <div className="flex items-center justify-between pb-6 border-b">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={employee.avatar} />
                <AvatarFallback>
                  {employee.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold">{employee.name}</h2>
                <p className="text-sm text-muted-foreground">{employee.staffId}</p>
              </div>
            </div>
            <Badge className="bg-green-500 hover:bg-green-600">
              {employee.status}
            </Badge>
          </div>

          {/* Personal Details */}
          <div>
            <h3 className="text-base font-semibold text-primary mb-4">Personal Details</h3>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-semibold mb-1">Email address</p>
                <p className="text-sm text-muted-foreground">{employee.email}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Contact No.</p>
                <p className="text-sm text-muted-foreground">{employee.contactNo}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Join Date</p>
                <p className="text-sm text-muted-foreground">{employee.joinDate}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Counter no</p>
                <p className="text-sm text-muted-foreground">{employee.counterNo}</p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-6 mt-4">
              <div>
                <p className="text-sm font-semibold mb-1">Department</p>
                <p className="text-sm text-muted-foreground">{employee.department}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Service</p>
                <p className="text-sm text-muted-foreground">{employee.service}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Role</p>
                <Badge variant="outline" className="text-xs">
                  {employee.role}
                </Badge>
              </div>
            </div>
          </div>

          {/* Performance Details */}
          <div className="pt-4">
            <h3 className="text-base font-semibold text-primary mb-4">Performance Details</h3>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-semibold mb-1">Avg time</p>
                <p className="text-sm text-muted-foreground">{employee.avgTime}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Max time</p>
                <p className="text-sm text-muted-foreground">{employee.maxTime}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Perf score</p>
                <p className="text-sm text-muted-foreground">{employee.perfScore}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Feedback Rating</p>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-muted-foreground">{employee.feedbackRating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Queue Details */}
          <div className="pt-4">
            <h3 className="text-base font-semibold text-primary mb-4">Queue Details</h3>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-semibold mb-1">Today's Token</p>
                <p className="text-sm text-muted-foreground">{employee.todaysToken}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Queue Waiting</p>
                <p className="text-sm text-muted-foreground">{employee.queueWaiting}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Today Served</p>
                <p className="text-sm text-muted-foreground">{employee.todayServed}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Forwarded Tokens</p>
                <p className="text-sm text-muted-foreground">{employee.forwardedTokens}</p>
              </div>
            </div>
          </div>

          {/* In time/Out time & Shift */}
          <div className="pt-4">
            <h3 className="text-base font-semibold text-primary mb-4">In time/Out time & Shift</h3>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-semibold mb-1">In Time</p>
                <p className="text-sm text-muted-foreground">{employee.inTime}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Out Time</p>
                <p className="text-sm text-muted-foreground">{employee.outTime}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Shift time</p>
                <p className="text-sm text-muted-foreground">{employee.shiftTime}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">Break Time</p>
                <p className="text-sm text-muted-foreground">{employee.breakTime}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
