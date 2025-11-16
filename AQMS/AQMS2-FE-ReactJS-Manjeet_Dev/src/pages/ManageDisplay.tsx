import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Monitor,
  MonitorPlay,
  Plus,
  Edit,
  Trash2,
  Power,
  Settings,
  Eye,
  Download,
  Upload,
  RefreshCw,
  Search,
  Filter,
  Layout,
  Volume2,
  Image as ImageIcon,
  Film,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
} from "lucide-react";

interface Display {
  id: string;
  name: string;
  branch: string;
  location: string;
  status: "online" | "offline" | "warning";
  type: "queue" | "announcement" | "mixed";
  orientation: "landscape" | "portrait";
  resolution: string;
  assignedCounters: string[];
  lastUpdate: string;
  brightness: number;
  volume: number;
  contentRotation: boolean;
}

export default function ManageDisplay() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isConfigDialogOpen, setIsConfigDialogOpen] = useState(false);
  const [selectedDisplay, setSelectedDisplay] = useState<Display | null>(null);

  // Mock data - replace with actual API data
  const displays: Display[] = [
    {
      id: "DSP-001",
      name: "Main Queue Display",
      branch: "Downtown Branch",
      location: "Lobby - Main Entrance",
      status: "online",
      type: "queue",
      orientation: "landscape",
      resolution: "1920x1080",
      assignedCounters: ["Counter 1", "Counter 2", "Counter 3"],
      lastUpdate: "2 mins ago",
      brightness: 80,
      volume: 70,
      contentRotation: true,
    },
    {
      id: "DSP-002",
      name: "VIP Queue Display",
      branch: "Downtown Branch",
      location: "VIP Lounge",
      status: "online",
      type: "queue",
      orientation: "portrait",
      resolution: "1080x1920",
      assignedCounters: ["VIP Counter 1", "VIP Counter 2"],
      lastUpdate: "1 min ago",
      brightness: 75,
      volume: 65,
      contentRotation: false,
    },
    {
      id: "DSP-003",
      name: "Announcement Display",
      branch: "North Branch",
      location: "Waiting Area",
      status: "warning",
      type: "announcement",
      orientation: "landscape",
      resolution: "1920x1080",
      assignedCounters: [],
      lastUpdate: "15 mins ago",
      brightness: 70,
      volume: 60,
      contentRotation: true,
    },
    {
      id: "DSP-004",
      name: "Counter Display 1",
      branch: "South Branch",
      location: "Service Counter 1",
      status: "offline",
      type: "mixed",
      orientation: "landscape",
      resolution: "1366x768",
      assignedCounters: ["Counter 1"],
      lastUpdate: "2 hours ago",
      brightness: 0,
      volume: 0,
      contentRotation: false,
    },
  ];

  const branches = ["all", "Downtown Branch", "North Branch", "South Branch", "East Branch"];

  const filteredDisplays = displays.filter((display) => {
    const matchesSearch = display.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         display.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         display.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBranch = selectedBranch === "all" || display.branch === selectedBranch;
    const matchesStatus = selectedStatus === "all" || display.status === selectedStatus;
    return matchesSearch && matchesBranch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-green-500"><CheckCircle2 className="w-3 h-3 mr-1" />Online</Badge>;
      case "offline":
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Offline</Badge>;
      case "warning":
        return <Badge variant="secondary" className="bg-yellow-500"><AlertCircle className="w-3 h-3 mr-1" />Warning</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleConfigureDisplay = (display: Display) => {
    setSelectedDisplay(display);
    setIsConfigDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Monitor className="w-8 h-8" />
            Manage Display
          </h1>
          <p className="text-muted-foreground mt-1">
            Configure and monitor digital displays across all branches
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Display
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Display</DialogTitle>
              <DialogDescription>
                Configure a new digital display for your queue management system
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" placeholder="e.g., Main Queue Display" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="displayId">Display ID</Label>
                  <Input id="displayId" placeholder="e.g., DSP-005" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="branch">Branch</Label>
                  <Select>
                    <SelectTrigger id="branch">
                      <SelectValue placeholder="Select branch" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="downtown">Downtown Branch</SelectItem>
                      <SelectItem value="north">North Branch</SelectItem>
                      <SelectItem value="south">South Branch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g., Lobby - Main Entrance" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Display Type</Label>
                  <Select>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="queue">Queue Only</SelectItem>
                      <SelectItem value="announcement">Announcements Only</SelectItem>
                      <SelectItem value="mixed">Mixed Content</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="orientation">Orientation</Label>
                  <Select>
                    <SelectTrigger id="orientation">
                      <SelectValue placeholder="Select orientation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="landscape">Landscape</SelectItem>
                      <SelectItem value="portrait">Portrait</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="resolution">Resolution</Label>
                  <Select>
                    <SelectTrigger id="resolution">
                      <SelectValue placeholder="Select resolution" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1920x1080">1920x1080 (Full HD)</SelectItem>
                      <SelectItem value="1080x1920">1080x1920 (Portrait)</SelectItem>
                      <SelectItem value="3840x2160">3840x2160 (4K)</SelectItem>
                      <SelectItem value="1366x768">1366x768 (HD)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="counters">Assigned Counters (for queue displays)</Label>
                <Input id="counters" placeholder="e.g., Counter 1, Counter 2, Counter 3" />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>
                  Add Display
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Displays</p>
                <p className="text-2xl font-bold">{displays.length}</p>
              </div>
              <Monitor className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Online</p>
                <p className="text-2xl font-bold text-green-600">
                  {displays.filter(d => d.status === "online").length}
                </p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offline</p>
                <p className="text-2xl font-bold text-destructive">
                  {displays.filter(d => d.status === "offline").length}
                </p>
              </div>
              <XCircle className="w-8 h-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Warnings</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {displays.filter(d => d.status === "warning").length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="displays" className="space-y-4">
        <TabsList>
          <TabsTrigger value="displays">Display Devices</TabsTrigger>
          <TabsTrigger value="content">Content Management</TabsTrigger>
          <TabsTrigger value="templates">Display Templates</TabsTrigger>
          <TabsTrigger value="schedule">Scheduling</TabsTrigger>
        </TabsList>

        <TabsContent value="displays" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Display Devices</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh All
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search displays by name, ID, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Branches" />
                  </SelectTrigger>
                  <SelectContent>
                    {branches.map((branch) => (
                      <SelectItem key={branch} value={branch}>
                        {branch === "all" ? "All Branches" : branch}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Display Table */}
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Display ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Counters</TableHead>
                      <TableHead>Last Update</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDisplays.map((display) => (
                      <TableRow key={display.id}>
                        <TableCell className="font-mono">{display.id}</TableCell>
                        <TableCell className="font-medium">{display.name}</TableCell>
                        <TableCell>{display.branch}</TableCell>
                        <TableCell>{display.location}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{display.type}</Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(display.status)}</TableCell>
                        <TableCell>
                          {display.assignedCounters.length > 0 ? (
                            <span className="text-sm">{display.assignedCounters.length} counters</span>
                          ) : (
                            <span className="text-sm text-muted-foreground">None</span>
                          )}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {display.lastUpdate}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleConfigureDisplay(display)}
                            >
                              <Settings className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" disabled={display.status === "offline"}>
                              <Power className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Content Library</CardTitle>
                  <CardDescription>Manage announcements, promotional content, and media files</CardDescription>
                </div>
                <Button>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Content
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-2 border-dashed hover:border-primary cursor-pointer transition-colors">
                  <CardContent className="pt-6 text-center">
                    <ImageIcon className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                    <h3 className="font-semibold mb-1">Promotional Images</h3>
                    <p className="text-sm text-muted-foreground">12 files</p>
                  </CardContent>
                </Card>
                <Card className="border-2 border-dashed hover:border-primary cursor-pointer transition-colors">
                  <CardContent className="pt-6 text-center">
                    <Film className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                    <h3 className="font-semibold mb-1">Video Content</h3>
                    <p className="text-sm text-muted-foreground">5 files</p>
                  </CardContent>
                </Card>
                <Card className="border-2 border-dashed hover:border-primary cursor-pointer transition-colors">
                  <CardContent className="pt-6 text-center">
                    <Layout className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                    <h3 className="font-semibold mb-1">Announcements</h3>
                    <p className="text-sm text-muted-foreground">8 active</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Display Templates</CardTitle>
                  <CardDescription>Pre-configured layouts for different display purposes</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Template
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {["Queue Display - Standard", "Queue Display - VIP", "Announcement Board", "Mixed Content", "Promotional Display"].map((template, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="pt-6">
                      <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                        <MonitorPlay className="w-12 h-12 text-muted-foreground" />
                      </div>
                      <h3 className="font-semibold mb-1">{template}</h3>
                      <p className="text-sm text-muted-foreground">Click to preview or apply</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Content Scheduling</CardTitle>
                  <CardDescription>Schedule content rotation and display times</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  New Schedule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Clock className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No schedules configured yet</p>
                <p className="text-sm mt-1">Create a schedule to automate content rotation</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Configuration Dialog */}
      <Dialog open={isConfigDialogOpen} onOpenChange={setIsConfigDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Configure Display: {selectedDisplay?.name}</DialogTitle>
            <DialogDescription>
              Adjust settings for {selectedDisplay?.id} at {selectedDisplay?.branch}
            </DialogDescription>
          </DialogHeader>
          {selectedDisplay && (
            <Tabs defaultValue="general" className="mt-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="display">Display</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Display Name</Label>
                    <Input defaultValue={selectedDisplay.name} />
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input defaultValue={selectedDisplay.location} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Display Type</Label>
                    <Select defaultValue={selectedDisplay.type}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="queue">Queue Only</SelectItem>
                        <SelectItem value="announcement">Announcements Only</SelectItem>
                        <SelectItem value="mixed">Mixed Content</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Orientation</Label>
                    <Select defaultValue={selectedDisplay.orientation}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="landscape">Landscape</SelectItem>
                        <SelectItem value="portrait">Portrait</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Assigned Counters</Label>
                  <Input defaultValue={selectedDisplay.assignedCounters.join(", ")} />
                  <p className="text-xs text-muted-foreground">Separate multiple counters with commas</p>
                </div>
              </TabsContent>

              <TabsContent value="content" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Content Rotation</Label>
                    <p className="text-sm text-muted-foreground">Rotate between queue info and promotional content</p>
                  </div>
                  <Switch defaultChecked={selectedDisplay.contentRotation} />
                </div>
                <div className="space-y-2">
                  <Label>Rotation Interval (seconds)</Label>
                  <Input type="number" defaultValue="15" />
                </div>
                <div className="space-y-2">
                  <Label>Queue Display Duration (%)</Label>
                  <Slider defaultValue={[70]} max={100} step={10} />
                  <p className="text-xs text-muted-foreground">70% queue info, 30% promotional content</p>
                </div>
              </TabsContent>

              <TabsContent value="display" className="space-y-4">
                <div className="space-y-2">
                  <Label>Brightness ({selectedDisplay.brightness}%)</Label>
                  <Slider defaultValue={[selectedDisplay.brightness]} max={100} step={5} />
                </div>
                <div className="space-y-2">
                  <Label>Volume ({selectedDisplay.volume}%)</Label>
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-4 h-4" />
                    <Slider defaultValue={[selectedDisplay.volume]} max={100} step={5} className="flex-1" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Resolution</Label>
                  <Select defaultValue={selectedDisplay.resolution}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1920x1080">1920x1080 (Full HD)</SelectItem>
                      <SelectItem value="1080x1920">1080x1920 (Portrait)</SelectItem>
                      <SelectItem value="3840x2160">3840x2160 (4K)</SelectItem>
                      <SelectItem value="1366x768">1366x768 (HD)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto Power On/Off</Label>
                    <p className="text-sm text-muted-foreground">Based on branch operating hours</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Audio Announcements</Label>
                    <p className="text-sm text-muted-foreground">Play audio when calling tokens</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Refresh Rate (seconds)</Label>
                  <Input type="number" defaultValue="5" />
                </div>
                <div className="space-y-2">
                  <Label>Failover Display</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select backup display" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="dsp-001">DSP-001</SelectItem>
                      <SelectItem value="dsp-002">DSP-002</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>
            </Tabs>
          )}
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setIsConfigDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsConfigDialogOpen(false)}>
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
