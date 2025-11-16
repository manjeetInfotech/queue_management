import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MoreVertical, Circle } from "lucide-react";

const OperationScreen = () => {
  const waitingQueue = [
    { id: 1, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 2, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 3, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 4, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 5, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
  ];

  const completedQueue = [
    { id: 1, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 2, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 3, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 4, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 5, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
    { id: 6, token: "A-027", name: "Mike Chen", service: "General Inquiry", time: "~8 min" },
  ];

  const documents = [
    { id: 1, name: "Document 1", size: "2.1 MB" },
    { id: 2, name: "Document 1", size: "2.1 MB" },
    { id: 3, name: "Document 1", size: "2.1 MB" },
  ];

  const history = [
    { date: "Visit on 8th September 2025", active: false },
    { date: "Visit on 5th October 2025", active: false },
    { date: "Last Visit on 9th October 2025", active: false },
    { date: "Visited today at 12:00 pm", active: true },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="grid grid-cols-12 gap-6 max-w-[1600px] mx-auto">
        {/* Left Panel - Customer Details */}
        <div className="col-span-4 space-y-4">
          {/* Serving Now Card */}
          <Card className="bg-blue-500 text-white p-6 relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm opacity-90 mb-1">Serving Now</div>
                <h2 className="text-2xl font-semibold mb-1">Sophia Murphy</h2>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <Circle className="w-2 h-2 fill-white" />
                  <span>Consultation</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="bg-white/20 px-3 py-1 rounded text-sm font-medium">A-026</div>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 h-8 w-8">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm mt-4">
              <div>
                <div className="opacity-90 mb-1">Email address</div>
                <div className="font-medium">SophiaMurphy@queueflow.com</div>
              </div>
              <div>
                <div className="opacity-90 mb-1">Phone Number</div>
                <div className="font-medium">03121244112</div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white">
              Finish Serving
            </Button>
            <Button className="flex-1 bg-green-500 hover:bg-green-600 text-white">
              Call Next
            </Button>
          </div>

          {/* Customer Details Form */}
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" defaultValue="Sophia Murphy" className="mt-1.5" />
              </div>

              <div>
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" defaultValue="SophiaMurphy@queueflow.com" className="mt-1.5" />
              </div>

              <div>
                <Label htmlFor="phone">Phone number</Label>
                <Input id="phone" defaultValue="03121244112" className="mt-1.5" />
              </div>

              <div>
                <Label htmlFor="language">Language</Label>
                <Input id="language" defaultValue="English" className="mt-1.5" />
              </div>

              <div>
                <Label htmlFor="service">Service</Label>
                <Input id="service" defaultValue="Consultation" className="mt-1.5" />
              </div>

              <div>
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" defaultValue="04/10/1969" className="mt-1.5" />
              </div>

              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select defaultValue="high">
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">
                      <div className="flex items-center gap-2">
                        <Circle className="w-2 h-2 fill-red-500 text-red-500" />
                        <span>High</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="medium">
                      <div className="flex items-center gap-2">
                        <Circle className="w-2 h-2 fill-yellow-500 text-yellow-500" />
                        <span>Medium</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="low">
                      <div className="flex items-center gap-2">
                        <Circle className="w-2 h-2 fill-green-500 text-green-500" />
                        <span>Low</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </div>

        {/* Middle Panel - Documents & History */}
        <div className="col-span-4 space-y-6">
          {/* Submitted Documents */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Submitted Documents</h3>
            <div className="space-y-3">
              {documents.map((doc) => (
                <div key={doc.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{doc.name}</span>
                    <span className="text-xs text-muted-foreground">{doc.size}</span>
                  </div>
                  <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                    View Document
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* History */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">History</h3>
            <div className="space-y-3">
              {history.map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Circle className={`w-2 h-2 mt-1.5 ${item.active ? 'fill-blue-500 text-blue-500' : 'fill-gray-400 text-gray-400'}`} />
                  <span className={`text-sm ${item.active ? 'text-blue-500 font-medium' : 'text-muted-foreground'}`}>
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Panel - Queue */}
        <div className="col-span-4 space-y-6">
          {/* Waiting Queue */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Waiting (5)</h3>
              <Button variant="link" className="text-sm text-blue-500 p-0 h-auto">View All</Button>
            </div>
            <div className="space-y-3">
              {waitingQueue.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                    {item.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm">{item.token}</span>
                      <span className="text-xs text-muted-foreground">{item.time}</span>
                    </div>
                    <div className="text-sm text-foreground">{item.name}</div>
                    <div className="text-xs text-muted-foreground">{item.service}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Completed Queue */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Completed (12)</h3>
              <Button variant="link" className="text-sm text-blue-500 p-0 h-auto">View All</Button>
            </div>
            <div className="space-y-3">
              {completedQueue.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                    {item.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm">{item.token}</span>
                      <span className="text-xs text-muted-foreground">{item.time}</span>
                    </div>
                    <div className="text-sm text-foreground">{item.name}</div>
                    <div className="text-xs text-muted-foreground">{item.service}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OperationScreen;
