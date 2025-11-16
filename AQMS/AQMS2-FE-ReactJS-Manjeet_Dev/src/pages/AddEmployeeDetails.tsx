import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Download, Clock, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AddEmployeeDetails() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    joinDate: "",
    role: "",
    service: "",
    counterNo: "",
    status: "Active",
    avgTime: "",
    maxTime: "",
    perfScore: "",
    feedbackRating: "",
    inTime: "",
    outTime: "",
    shiftTime: "",
    breakTime: ""
  });

  const handleSave = () => {
    // Handle save logic here
    console.log("Saving employee details:", formData);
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
          <h1 className="text-2xl font-bold">Add Employee Details</h1>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Form Card */}
      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Personal Details */}
          <div>
            <h3 className="text-sm font-medium text-primary mb-4">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Employee Name</Label>
                <Input
                  id="name"
                  placeholder="Paula McDermott"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Mireille53@yahoo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Contact No.</Label>
                <Input
                  id="phone"
                  placeholder="7869830320"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="joinDate">Join Date</Label>
                <Input
                  id="joinDate"
                  placeholder="15-Aug-2025"
                  value={formData.joinDate}
                  onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Counter Staff" />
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
                    <SelectValue placeholder="Diagnosis" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Diagnosis">Diagnosis</SelectItem>
                    <SelectItem value="Treatment">Treatment</SelectItem>
                    <SelectItem value="Consultation">Consultation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="counterNo">Counter No</Label>
                <Select value={formData.counterNo} onValueChange={(value) => setFormData({ ...formData, counterNo: value })}>
                  <SelectTrigger id="counterNo">
                    <SelectValue placeholder="A23" />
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Performance Details */}
          <div>
            <h3 className="text-sm font-medium text-primary mb-4">Performance Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="avgTime">Avg time</Label>
                <div className="relative">
                  <Input
                    id="avgTime"
                    placeholder="7m"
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
                    placeholder="7m"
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
                  placeholder="82"
                  value={formData.perfScore}
                  onChange={(e) => setFormData({ ...formData, perfScore: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="feedbackRating">Feedback Rating</Label>
                <div className="relative">
                  <Input
                    id="feedbackRating"
                    placeholder="4.3"
                    value={formData.feedbackRating}
                    onChange={(e) => setFormData({ ...formData, feedbackRating: e.target.value })}
                  />
                  <Star className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-yellow-400 fill-yellow-400" />
                </div>
              </div>
            </div>
          </div>

          {/* In time/Out time & Shift */}
          <div>
            <h3 className="text-sm font-medium text-primary mb-4">In time/Out time & Shift</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="inTime">In Time</Label>
                <div className="relative">
                  <Input
                    id="inTime"
                    placeholder="04:30AM"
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
                    placeholder="11:30PM"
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
                    placeholder="04AM-10 PM"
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
                    placeholder="01h:12m"
                    value={formData.breakTime}
                    onChange={(e) => setFormData({ ...formData, breakTime: e.target.value })}
                  />
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} className="px-8">
              Save Details
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
