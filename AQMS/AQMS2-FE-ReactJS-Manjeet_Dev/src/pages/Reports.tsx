import { useState } from "react";
import { Download, CalendarIcon, TrendingUp, TrendingDown, FileText, CheckCircle2, Star, ExternalLink, TrendingUp as TrendingUpIcon, Users as UsersIcon, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts";

// Service Distribution Data
const serviceData = [
  { name: "Customer Service", value: 40, color: "#0000FF", change: "+3%" },
  { name: "Teller Services", value: 25, color: "#87CEEB", change: "+3%" },
  { name: "VIP Services", value: 20, color: "#FFA500", change: "+3%" },
  { name: "Loan Services", value: 15, color: "#D3D3D3", change: "+3%" },
];

// Daily Queue Volume Data
const queueVolumeData = [
  { time: "10:00", avgServTime: "15min wait", customers: 20 },
  { time: "10:30", avgServTime: "16min wait", customers: 12 },
  { time: "11:00", avgServTime: "07min wait", customers: 32 },
  { time: "11:30", avgServTime: "23min wait", customers: 30 },
];

// Branch Performance Data
const branchData = [
  { name: "Downtown Branch", code: "BR001", activeCounter: 12, queueWaiting: 23, activeEmployees: 15, avgWait: "6 min", score: "32%" },
  { name: "Mall Branch", code: "BR002", activeCounter: 20, queueWaiting: 30, activeEmployees: 20, avgWait: "5 min", score: "60%" },
  { name: "Mall Branch", code: "BR002", activeCounter: 20, queueWaiting: 30, activeEmployees: 20, avgWait: "5 min", score: "60%" },
  { name: "South Branch", code: "BR055", activeCounter: 10, queueWaiting: 15, activeEmployees: 15, avgWait: "4 min", score: "40%" },
];

// Peak Hours Data
const peakHoursData = [
  { name: "Morning Peak\n(10-12 PM)", value: 80, percentage: "50%", color: "#FF6B35" },
  { name: "Lunch Rush\n(12-2 PM)", value: 45, percentage: "", color: "#60A5FA" },
  { name: "Afternoon\n(2-4 PM)", value: 65, percentage: "", color: "#2563EB" },
  { name: "Evening\n(4-6 PM)", value: 40, percentage: "", color: "#D1D5DB" },
];

// Return Customers Data
const returnCustomersData = [
  { month: "SEP", value: 50 },
  { month: "OCT", value: 65 },
  { month: "NOV", value: 55 },
  { month: "DEC", value: 70 },
  { month: "JAN", value: 60 },
];

// Customer Demographics Data
const demographicsData = [
  { name: "VIP Customers", value: 50, color: "#3B82F6", percentage: "50%" },
  { name: "Regular Customers", value: 68, color: "#60A5FA", percentage: "68%" },
  { name: "New Customers", value: 32, color: "#FFA500", percentage: "32%" },
];

// Satisfaction Scores Data
const satisfactionData = [
  { name: "Very Satisfied", value: 50, color: "#60A5FA" },
  { name: "Satisfied", value: 65, color: "#2563EB" },
  { name: "Neutral", value: 30, color: "#D1D5DB" },
  { name: "Dissatisfied", value: 80, color: "#FF6B35" },
];

// Staff Performance Data
const staffPerformanceData = [
  { name: "Sales", value: 40, label: "40", color: "#60A5FA" },
  { name: "Marketing", value: 60, label: "", color: "#2563EB" },
  { name: "Technical Support", value: 35, label: "", color: "#FF6B35" },
  { name: "Customer Support", value: 25, label: "", color: "#D1D5DB" },
];

// Visitor Feedback Data
const feedbackData = [
  { name: "Elizabeth Hermann DDS", branch: "Downtown Branch", feedback: "Very quick service, staff was helpful and professional", time: "15-01-2025 14:30", rating: 4.3 },
  { name: "Michael Chen", branch: "Mall Branch", feedback: "Good service but waiting area could be more comfortable", time: "15-01-2025 14:30", rating: 4.3 },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Report & Analytics</h1>
        <div className="flex gap-2">
          <Select defaultValue="branch">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter By Branch" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="branch">Filter By Branch</SelectItem>
              <SelectItem value="all">All Branches</SelectItem>
              <SelectItem value="downtown">Downtown</SelectItem>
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
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers Served</CardTitle>
            <FileText className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12,546</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12.5% vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Wait Time</CardTitle>
            <CheckCircle2 className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8.5 min</div>
            <p className="text-xs text-red-600 flex items-center mt-1">
              <TrendingDown className="w-3 h-3 mr-1" />
              -2.3 min vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Customer Satisfaction</CardTitle>
            <CheckCircle2 className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">94.2%</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%vs last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Peak Hour Efficiency</CardTitle>
            <CheckCircle2 className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">87.3%</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1.2%vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="branch">Branch Performance</TabsTrigger>
          <TabsTrigger value="queue">Queue Metrics</TabsTrigger>
          <TabsTrigger value="customer">Customer Insights</TabsTrigger>
          <TabsTrigger value="staff">Staff Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Service Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Service Distribution</CardTitle>
                <p className="text-sm text-muted-foreground">Most requested services</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <ResponsiveContainer width="50%" height={250}>
                    <PieChart>
                      <Pie
                        data={serviceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        dataKey="value"
                      >
                        {serviceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-3">
                    {serviceData.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <div>
                          <div className="text-sm font-medium">{item.name}</div>
                          <div className="text-xs text-green-600">{item.change} this month</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Daily Queue Volume */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Daily Queue Volume</CardTitle>
                  <p className="text-sm text-muted-foreground">Customer flow throughout the day</p>
                </div>
                <Button variant="outline" size="sm">View All</Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>Avg Serv Time</TableHead>
                      <TableHead>Customers</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {queueVolumeData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.time}</TableCell>
                        <TableCell>{item.avgServTime}</TableCell>
                        <TableCell>{item.customers}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Branch Performance Tab */}
        <TabsContent value="branch" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Branch Performance</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search By Branch..." 
                      className="pl-8 w-[200px]"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button size="sm">Search</Button>
                  <Select defaultValue="sort">
                    <SelectTrigger className="w-[120px]">
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sort">Sort By</SelectItem>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="score">Score</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Branch</TableHead>
                    <TableHead>Active Counter</TableHead>
                    <TableHead>Queue Waiting</TableHead>
                    <TableHead>Active Employees</TableHead>
                    <TableHead>Avg Wait</TableHead>
                    <TableHead>Performance Score</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {branchData.map((branch, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{branch.name}</div>
                          <div className="text-sm text-muted-foreground">{branch.code}</div>
                        </div>
                      </TableCell>
                      <TableCell>{branch.activeCounter}</TableCell>
                      <TableCell>{branch.queueWaiting}</TableCell>
                      <TableCell>{branch.activeEmployees}</TableCell>
                      <TableCell>{branch.avgWait}</TableCell>
                      <TableCell>{branch.score}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Queue Metrics Tab */}
        <TabsContent value="queue" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Queue Health Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Queue Health Metrics</CardTitle>
                <p className="text-sm text-muted-foreground">Real-time queue performance indicators</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">Active Queues</div>
                      <div className="text-3xl font-bold">12</div>
                    </div>
                    <TrendingUpIcon className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">Avg Queue Length</div>
                      <div className="text-3xl font-bold text-blue-600">8.3</div>
                    </div>
                    <UsersIcon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">Service Rate</div>
                      <div className="text-3xl font-bold text-yellow-600">4.2/min</div>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Peak Hours Analysis */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Peak Hours Analysis</CardTitle>
                  <p className="text-sm text-muted-foreground">Busiest times and capacity utilization</p>
                </div>
                <Button variant="ghost" size="icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 6h12M2 10h12" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </Button>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={peakHoursData}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Bar dataKey="value" radius={[20, 20, 20, 20]}>
                      {peakHoursData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex justify-center mt-2">
                  <div className="text-center">
                    <div className="text-2xl font-bold">50%</div>
                    <div className="text-xs text-muted-foreground">Morning Peak (10-12 PM)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Customer Insights Tab */}
        <TabsContent value="customer" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Return Customers */}
            <Card>
              <CardHeader>
                <CardTitle>Return Customers</CardTitle>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">85.3%</span>
                  <span className="text-sm text-muted-foreground">Return rate this month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={returnCustomersData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis hide />
                    <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} dot={{ fill: "#3B82F6", r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Demographics */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Demographics</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={demographicsData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ percentage }) => percentage}
                    >
                      {demographicsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {demographicsData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Satisfaction Scores */}
            <Card>
              <CardHeader>
                <CardTitle>Satisfaction Scores</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={satisfactionData}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={0} />
                    <YAxis hide />
                    <Bar dataKey="value" radius={[20, 20, 20, 20]}>
                      {satisfactionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Staff Analytics Tab */}
        <TabsContent value="staff" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Visitor Feedback */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Visitor Feedback</CardTitle>
                <Button variant="outline" size="sm">View All</Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {feedbackData.map((feedback, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{feedback.name}</div>
                        <div className="text-sm text-blue-500">{feedback.branch}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{feedback.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">"{feedback.feedback}"</p>
                    <div className="text-xs text-muted-foreground">{feedback.time}</div>
                  </div>
                ))}
                <div className="bg-blue-500 text-white rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm">Avg Wait Time</div>
                    <div className="text-2xl font-bold">12 mins</div>
                  </div>
                  <div>
                    <div className="text-sm">Average Service Rating</div>
                    <div className="flex items-center gap-1 text-xl font-bold">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <Star className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Staff Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Staff Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={staffPerformanceData}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis hide />
                    <Bar dataKey="value" radius={[20, 20, 20, 20]}>
                      {staffPerformanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div className="text-center mt-4">
                  <div className="text-2xl font-bold">40</div>
                  <div className="text-sm text-muted-foreground">Sales Team Performance</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
