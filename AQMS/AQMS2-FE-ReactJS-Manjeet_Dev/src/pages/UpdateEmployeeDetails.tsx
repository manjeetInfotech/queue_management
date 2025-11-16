import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Download, Clock, Star } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";

export default function UpdateEmployeeDetails() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const employeeId = searchParams.get("id");

  // Mock employee data - in real app, fetch based on employeeId
  const [formData, setFormData] = useState({
    empId: "EMO324",
    name: "Paula McDermott",
    email: "Mireille53@yahoo.com",
    phone: "7869830320",
    joinDate: "15-Aug-2025",
    role: "Counter Staff",
    service: "Diagnosis",
    counter: "A23",
    status: "Active",
    avgTime: "7m",
    maxTime: "7m",
    perfScore: "82",
    feedbackRating: "4.3",
    inTime: "04:30AM",
    outTime: "11:30PM",
    shiftTime: "04AM-10 PM",
    breakTime: "01h:12m"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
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
          <h1 className="text-2xl font-bold">Update Employee Details</h1>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Main Form Card */}
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Employee ID */}
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Employee ID</span>
                <span className="text-sm font-semibold text-primary">{formData.empId}</span>
              </div>
            </div>

            {/* Personal Details */}
            <div>
              <h3 className="text-sm font-medium text-primary mb-4">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Employee Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Contact No.</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joinDate">Join Date</Label>
                  <Input
                    id="joinDate"
                    value={formData.joinDate}
                    onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger id="role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Counter Staff">Counter Staff</SelectItem>
                      <SelectItem value="Manager">Manager</SelectItem>
                      <SelectItem value="Supervisor">Supervisor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">Service</Label>
                  <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                    <SelectTrigger id="service">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Diagnosis">Diagnosis</SelectItem>
                      <SelectItem value="Treatment">Treatment</SelectItem>
                      <SelectItem value="Consultation">Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="counter">Counter No</Label>
                  <Select value={formData.counter} onValueChange={(value) => setFormData({ ...formData, counter: value })}>
                    <SelectTrigger id="counter">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A23">A23</SelectItem>
                      <SelectItem value="A01">A01</SelectItem>
                      <SelectItem value="B12">B12</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="logo">Upload logo</Label>
                  <Input
                    id="logo"
                    type="file"
                    className="cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="On Leave">On Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Performance Details */}
            <div>
              <h3 className="text-sm font-medium text-primary mb-4">Performance Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="avgTime">Avg time</Label>
                  <div className="relative">
                    <Input
                      id="avgTime"
                      value={formData.avgTime}
                      onChange={(e) => setFormData({ ...formData, avgTime: e.target.value })}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxTime">Max time</Label>
                  <div className="relative">
                    <Input
                      id="maxTime"
                      value={formData.maxTime}
                      onChange={(e) => setFormData({ ...formData, maxTime: e.target.value })}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="perfScore">Perf score</Label>
                  <Input
                    id="perfScore"
                    value={formData.perfScore}
                    onChange={(e) => setFormData({ ...formData, perfScore: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="feedbackRating">Feedback Rating</Label>
                  <div className="relative">
                    <Input
                      id="feedbackRating"
                      value={formData.feedbackRating}
                      onChange={(e) => setFormData({ ...formData, feedbackRating: e.target.value })}
                    />
                    <Star className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 fill-yellow-400 text-yellow-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* In time/Out time & Shift */}
            <div>
              <h3 className="text-sm font-medium text-primary mb-4">In time/Out time & Shift</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="inTime">In Time</Label>
                  <div className="relative">
                    <Input
                      id="inTime"
                      value={formData.inTime}
                      onChange={(e) => setFormData({ ...formData, inTime: e.target.value })}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="outTime">Out Time</Label>
                  <div className="relative">
                    <Input
                      id="outTime"
                      value={formData.outTime}
                      onChange={(e) => setFormData({ ...formData, outTime: e.target.value })}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shiftTime">Shift time</Label>
                  <div className="relative">
                    <Input
                      id="shiftTime"
                      value={formData.shiftTime}
                      onChange={(e) => setFormData({ ...formData, shiftTime: e.target.value })}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="breakTime">Break Time</Label>
                  <div className="relative">
                    <Input
                      id="breakTime"
                      value={formData.breakTime}
                      onChange={(e) => setFormData({ ...formData, breakTime: e.target.value })}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button type="submit" size="lg">
                Update Details
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
