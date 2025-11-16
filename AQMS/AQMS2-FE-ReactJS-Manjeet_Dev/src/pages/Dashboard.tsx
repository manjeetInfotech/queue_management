import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Users, 
  TrendingUp, 
  Clock, 
  Activity,
  Download,
  ChevronDown,
  ExternalLink,
  Pause,
  Play,
  RefreshCw,
  Timer,
  Search,
  Mail,
  Phone,
  MoreHorizontal,
  Building,
  DollarSign,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  Eye,
  Filter,
  CreditCard
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Checkbox } from "@/components/ui/checkbox";

const Dashboard = () => {
  const [timeFilter, setTimeFilter] = useState("Monthly");
  const userRole = localStorage.getItem('userRole') || "employee";
  
  // Check user role and show appropriate dashboard
  if (userRole === "employee") {
    return <CounterStaffDashboard />;
  }
  
  if (userRole === "super_admin") {
    return <SuperAdminDashboard timeFilter={timeFilter} setTimeFilter={setTimeFilter} />;
  }
  
  // Original Dashboard for managers/org_admin
  return <ManagerDashboard timeFilter={timeFilter} setTimeFilter={setTimeFilter} />;
};

const CounterStaffDashboard = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [timeFilter, setTimeFilter] = useState("Last 10 mins");

  const stats = [
    {
      title: "Tokens Served Today",
      value: "1024",
      change: "+12 from last 10 min",
      changeType: "increase",
      icon: Activity,
      iconBg: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      title: "Waiting Customers",
      value: "47",
      change: "+20% from last 10 min",
      changeType: "increase",
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      title: "Average Service Time",
      value: "8 min 30 sec",
      subtitle: "Across 6 branches",
      icon: Clock,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600"
    },
    {
      title: "Break Time",
      value: "20 min",
      subtitle: "-",
      icon: Timer,
      iconBg: "bg-red-50",
      iconColor: "text-red-600"
    }
  ];

  const tokenSummary = [
    { id: 1, holder: "Esther Howard", tokenNo: "A121", status: "serving" },
    { id: 2, holder: "Wade Warren", tokenNo: "A021", status: "recall" },
    { id: 3, holder: "Darrell Steward", tokenNo: "A122", status: "recall" },
    { id: 4, holder: "Courtney Henry", tokenNo: "A124", status: "recall" }
  ];

  const tokenHistoryData = [
    { name: "Served", value: 65, color: "#2563EB", textColor: "#2563EB", percentage: 65 },
    { name: "Waiting", value: 25, color: "#FB923C", textColor: "#FB923C", percentage: 25 },
    { name: "Absent", value: 10, color: "#E5E7EB", textColor: "#9CA3AF", percentage: 10 }
  ];

  const topPerformers = [
    { name: "Tomasa", value: 45, color: "#93C5FD" },
    { name: "Eloise", value: 85, color: "#3B82F6" },
    { name: "Raleigh", value: 75, color: "#FB923C" },
    { name: "Rosendo", value: 55, color: "#CBD5E1" }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-semibold">Counter Staff Dashboard</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <RefreshCw className="w-4 h-4" />
            <span>Last updated: 2:48:04 PM</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                {timeFilter}
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTimeFilter("Last 10 mins")}>
                Last 10 mins
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTimeFilter("Last hour")}>
                Last hour
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTimeFilter("Last 24 hours")}>
                Last 24 hours
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" className="gap-2">
            Export
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <div>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  {stat.change && (
                    <p className={`text-xs mt-1 flex items-center gap-1 ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendingUp className="w-3 h-3" />
                      {stat.change}
                    </p>
                  )}
                  {stat.subtitle && (
                    <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
                  )}
                </div>
              </div>
              <div className={`p-2 rounded-lg ${stat.iconBg}`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Serving Tokens Status */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Serving Tokens Status</h3>
              <Button variant="outline" size="sm">View all</Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Current Serving */}
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Current Serving</p>
                <div className="border rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold">A122</span>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      In Progress
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Service:- General Inquiry</p>
                    <div className="flex items-center gap-1">
                      <span>Counter 12</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-sm text-muted-foreground">Pending</span>
                    <div className="flex-1 h-2 bg-muted rounded-full">
                      <div className="w-1/3 h-full bg-primary rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Serving */}
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Next Serving</p>
                <div className="border rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold">A123</span>
                    <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                      Upcoming
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Service:- General Inquiry</p>
                    <div className="flex items-center gap-1">
                      <span>Counter 12</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-sm text-muted-foreground">Pending</span>
                    <div className="flex-1 h-2 bg-muted rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            <Button className="w-full">Next</Button>
          </div>
        </Card>

        {/* Real Time Token Summary */}
        <Card className="p-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Real Time Token Summary</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>S. No</TableHead>
                  <TableHead>Token Holder</TableHead>
                  <TableHead>Token No.</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tokenSummary.map((token) => (
                  <TableRow key={token.id}>
                    <TableCell>{String(token.id).padStart(2, '0')}</TableCell>
                    <TableCell className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      {token.holder}
                    </TableCell>
                    <TableCell>{token.tokenNo}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {token.status === "serving" ? (
                          <Button size="sm" className="h-7">Attend</Button>
                        ) : (
                          <Button size="sm" variant="outline" className="h-7">Recall</Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Token History */}
        <Card className="p-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Today's Token History</h3>
            <div className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tokenHistoryData}
                    cx="30%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={0}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  >
                    {tokenHistoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Served - Top Right */}
              <div className="absolute right-8 top-12">
                <div className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 text-sm font-medium">+3% this month</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-[#2563EB]" />
                    <span className="text-sm font-semibold text-[#2563EB]">Served</span>
                  </div>
                </div>
              </div>

              {/* Waiting - Middle Right */}
              <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                <div className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 text-sm font-medium">+3% this month</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-[#FB923C]" />
                    <span className="text-sm font-semibold text-[#FB923C]">Waiting</span>
                  </div>
                </div>
              </div>

              {/* Absent - Bottom Right */}
              <div className="absolute right-8 bottom-12">
                <div className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 text-sm font-medium">+3% this month</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-[#E5E7EB]" />
                    <span className="text-sm font-semibold text-gray-400">Absent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Top Performers */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Top Performers</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topPerformers} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {topPerformers.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const ManagerDashboard = ({ timeFilter, setTimeFilter }: { timeFilter: string; setTimeFilter: (value: string) => void }) => {

  // Stats data for org admin dashboard
  const stats = [
    {
      title: "Total Customer Served",
      value: "1024",
      change: "+7.3% vs last month",
      changeType: "increase",
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      title: "Total Department",
      value: "47",
      change: "-2% this month",
      changeType: "decrease",
      icon: Building,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600"
    },
    {
      title: "Active Queues",
      value: "24",
      subtitle: "Across 6 branches",
      icon: Activity,
      iconBg: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      title: "Staff Online",
      value: "45",
      subtitle: "87% utilization",
      icon: Users,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600"
    }
  ];

  // Branch performance data
  const branches = [
    {
      name: "Downtown Branch",
      code: "BR001",
      activeCounter: 12,
      queueWaiting: 23,
      activeEmployees: 15,
      avgWait: "6 min",
      performanceScore: "32%"
    },
    {
      name: "Mall Branch",
      code: "BR002",
      activeCounter: 20,
      queueWaiting: 30,
      activeEmployees: 20,
      avgWait: "5 min",
      performanceScore: "60%"
    },
    {
      name: "Mall Branch",
      code: "BR002",
      activeCounter: 20,
      queueWaiting: 30,
      activeEmployees: 20,
      avgWait: "5 min",
      performanceScore: "60%"
    },
    {
      name: "South Branch",
      code: "BR055",
      activeCounter: 10,
      queueWaiting: 15,
      activeEmployees: 15,
      avgWait: "4 min",
      performanceScore: "40%"
    }
  ];

  // Revenue data
  const revenueData = [
    { month: 'JAN', value1: 30, value2: 28 },
    { month: 'FEB', value1: 60, value2: 58 },
    { month: 'MAR', value1: 95, value2: 90 },
    { month: 'APR', value1: 140, value2: 130 },
    { month: 'MAY', value1: 165, value2: 160 },
    { month: 'JUN', value1: 200, value2: 190 },
    { month: 'JUL', value1: 235, value2: 230 },
    { month: 'AUG', value1: 270, value2: 265 },
    { month: 'SEP', value1: 310, value2: 300 },
    { month: 'OCT', value1: 340, value2: 330 },
    { month: 'NOV', value1: 375, value2: 365 },
    { month: 'DEC', value1: 410, value2: 400 },
  ];

  // Department score data
  const departmentData = [
    { name: 'Sales', score: 40 },
    { name: 'Marketing', score: 50 },
    { name: 'Technical Support', score: 70 },
    { name: 'Customer Support', score: 90 },
  ];

  // Visitor feedback
  const feedbacks = [
    {
      name: "Elizabeth Hermann DDS",
      branch: "Downtown Branch",
      rating: 4.3,
      comment: "Very quick service, staff was helpful and professional",
      date: "15-01-2025 14:30"
    },
    {
      name: "Michael Chen",
      branch: "Mall Branch",
      rating: 4.3,
      comment: "Good service but waiting area could be more comfortable",
      date: "15-01-2025 14:30"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Organization Dashboard</h1>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                Monthly
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Daily</DropdownMenuItem>
              <DropdownMenuItem>Weekly</DropdownMenuItem>
              <DropdownMenuItem>Monthly</DropdownMenuItem>
              <DropdownMenuItem>Yearly</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" className="gap-2">
            Export
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <div>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  {stat.change && (
                    <p className={`text-xs mt-1 flex items-center gap-1 ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendingUp className="w-3 h-3" />
                      {stat.change}
                    </p>
                  )}
                  {stat.subtitle && (
                    <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
                  )}
                </div>
              </div>
              <div className={`p-2 rounded-lg ${stat.iconBg}`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Branch Performance */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Branch Performance</h3>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search By Branch..." 
                  className="pl-10 w-64"
                />
              </div>
              <Button size="sm">Search</Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    Sort By
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Performance Score</DropdownMenuItem>
                  <DropdownMenuItem>Active Counter</DropdownMenuItem>
                  <DropdownMenuItem>Queue Waiting</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="outline" size="sm">View All</Button>
            </div>
          </div>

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
              {branches.map((branch, index) => (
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
                  <TableCell>{branch.performanceScore}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Revenue and Department Score */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue */}
        <Card className="p-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Revenue</h3>
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-blue-400">$26.4K</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Total Spent</span>
                <div className="flex items-center gap-1 text-green-600">
                  <TrendingUp className="w-3 h-3" />
                  <span>+5.91%</span>
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart 
                  data={revenueData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid 
                    strokeDasharray="0" 
                    stroke="#e5e7eb" 
                    vertical={true}
                    horizontal={false}
                  />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 10, fill: '#6b7280' }}
                    axisLine={false}
                    tickLine={false}
                    dy={8}
                  />
                  <YAxis hide />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0];
                        if (data.dataKey === 'value2' && data.payload.month === 'APR') {
                          return (
                            <div className="bg-white p-3 rounded-lg shadow-lg border">
                              <div className="flex items-center gap-2">
                                <ArrowDownRight className="w-4 h-4 text-orange-600" />
                                <span className="text-sm text-gray-700">-2% churn rate</span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }
                      return null;
                    }}
                  />
                  {/* Blue dots - value1 */}
                  <Line 
                    type="monotone" 
                    dataKey="value1" 
                    stroke="transparent" 
                    strokeWidth={0}
                    dot={{ 
                      fill: '#60A5FA', 
                      r: 5,
                      strokeWidth: 0 
                    }}
                    activeDot={{ r: 6 }}
                  />
                  {/* Orange dots - value2 */}
                  <Line 
                    type="monotone" 
                    dataKey="value2" 
                    stroke="transparent" 
                    strokeWidth={0}
                    dot={{ 
                      fill: '#FB923C', 
                      r: 5,
                      strokeWidth: 0 
                    }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Department Score */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Department Score</h3>
              <Button variant="outline" size="sm" className="text-xs">View All</Button>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={departmentData} 
                  barSize={50}
                  margin={{ top: 20, right: 10, left: 0, bottom: 5 }}
                >
                  <CartesianGrid 
                    strokeDasharray="0" 
                    stroke="#f0f0f0" 
                    vertical={false}
                  />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    domain={[0, 100]}
                    ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0];
                        if (data.payload.name === 'Marketing') {
                          return (
                            <div className="bg-white p-3 rounded-lg shadow-lg border">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-gray-700">40%</span>
                                <span className="text-sm text-gray-700">Most requested services</span>
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div className="bg-white p-2 rounded shadow-lg border">
                            <span className="text-sm text-gray-700">{data.value}%</span>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar 
                    dataKey="score" 
                    radius={[10, 10, 0, 0]}
                    background={{ fill: '#f3f4f6', radius: [10, 10, 0, 0] }}
                  >
                    {departmentData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={
                          index === 0 ? '#93c5fd' : 
                          index === 1 ? '#2563eb' : 
                          index === 2 ? '#fb923c' : 
                          '#9ca3af'
                        } 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>

      {/* Visitor Feedback and Subscription */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visitor Feedback */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Visitor Feedback</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>

            <div className="space-y-4">
              {feedbacks.map((feedback, index) => (
                <div key={index} className="space-y-2 pb-4 border-b last:border-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{feedback.name}</p>
                      <p className="text-sm text-blue-600">{feedback.branch}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{feedback.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">"{feedback.comment}"</p>
                  <p className="text-xs text-muted-foreground">{feedback.date}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-blue-500 text-white p-4 rounded-lg">
                <p className="text-sm opacity-90">Avg Wait Time</p>
                <p className="text-2xl font-semibold">12 mins</p>
              </div>
              <div className="bg-blue-500 text-white p-4 rounded-lg">
                <p className="text-sm opacity-90">Average Service Rating</p>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-white text-white" />
                  ))}
                  <Star className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Subscription Plan */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Your current subscription plan</h3>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">Pro</span>
                <span className="text-muted-foreground">• $79/monthly</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Next Billing</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-semibold">15-02-2025</p>
                    <p className="text-sm text-muted-foreground">in 20 days</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Payment Method</p>
                  <p className="text-2xl font-semibold">****4532</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Usage</p>
                  <div className="space-y-1">
                    <p className="text-lg font-semibold">18/25 users</p>
                    <p className="text-sm text-muted-foreground">3/5 branches</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1">
                <RefreshCw className="w-4 h-4 mr-2" />
                Renew Now
              </Button>
              <Button className="flex-1">
                <ArrowUpRight className="w-4 h-4 mr-2" />
                Upgrade Plan
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const SuperAdminDashboard = ({ timeFilter, setTimeFilter }: { timeFilter: string; setTimeFilter: (value: string) => void }) => {
  const navigate = useNavigate();
  
  // Organization stats
  const orgStats = [
    {
      title: "Total Organizations",
      value: "256",
      change: "+8 new orgs this month",
      changeType: "increase",
      icon: Building,
      iconColor: "text-blue-600"
    },
    {
      title: "Active Organizations",
      value: "100",
      change: "89% conversion this month",
      changeType: "increase",
      icon: Target,
      iconColor: "text-green-600"
    },
    {
      title: "Paid Organizations",
      value: "90",
      change: "-2% drop plan this month",
      changeType: "decrease",
      icon: DollarSign,
      iconColor: "text-orange-600"
    },
    {
      title: "Trials Organizations",
      value: "66",
      change: "+8 new orgs this month",
      changeType: "increase",
      icon: Users,
      iconColor: "text-teal-600"
    }
  ];

  // Subscription growth data
  const subscriptionGrowthData = [
    { month: 'JAN', upgraded: 65, churned: 35 },
    { month: 'FEB', upgraded: 70, churned: 40 },
    { month: 'MAR', upgraded: 80, churned: 45 },
    { month: 'APR', upgraded: 75, churned: 50 },
    { month: 'MAY', upgraded: 68, churned: 42 },
    { month: 'JUN', upgraded: 85, churned: 38 },
    { month: 'JUL', upgraded: 90, churned: 45 },
    { month: 'AUG', upgraded: 88, churned: 48 },
    { month: 'SEP', upgraded: 92, churned: 52 },
    { month: 'OCT', upgraded: 85, churned: 48 },
    { month: 'NOV', upgraded: 78, churned: 50 },
    { month: 'DEC', upgraded: 95, churned: 55 }
  ];

  // Subscription distribution data
  const subscriptionDistribution = [
    { name: 'Trials', value: 78, color: '#E5E7EB' },
    { name: 'Basic', value: 87, color: '#60A5FA' },
    { name: 'Pro', value: 48, color: '#3B82F6' },
    { name: 'Enterprise', value: 68, color: '#FB923C' }
  ];

  // Latest registered organizations
  const organizations = [
    {
      id: 1,
      name: "First National Bank",
      orgId: "ORG001",
      email: true,
      phone: true,
      plan: "ENT",
      paidAmount: "$88.45",
      branches: 87,
      registeredDate: "29-Aug-2025",
      nextPayment: "29-Sep-2025",
      planStatus: "Trial"
    },
    {
      id: 2,
      name: "First National Bank",
      orgId: "ORG002",
      email: true,
      phone: true,
      plan: "Basic",
      paidAmount: "$45.10",
      branches: 12,
      registeredDate: "05-Jul-2025",
      nextPayment: "05-Aug-2025",
      planStatus: "Active"
    }
  ];

  const [activeTab, setActiveTab] = useState<"active" | "inactive">("active");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Global Platform Dashboard</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <span>{timeFilter}</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTimeFilter("Daily")}>
              Daily
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTimeFilter("Weekly")}>
              Weekly
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTimeFilter("Monthly")}>
              Monthly
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTimeFilter("Yearly")}>
              Yearly
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {orgStats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-muted`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-3xl font-semibold">{stat.value}</p>
              <div className={`flex items-center gap-1 text-xs ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.changeType === 'increase' ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                <span>{stat.change}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subscription Growth Chart */}
        <Card className="p-6">
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Subscription Growth</h3>
            
            {/* Legend on the left */}
            <div className="flex items-start gap-8">
              {/* Upgraded Plans */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <svg width="24" height="16" viewBox="0 0 24 16" className="text-blue-600">
                    <path 
                      d="M0 12 L6 8 L12 10 L18 6 L24 8" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      fill="none"
                    />
                  </svg>
                  <p className="text-3xl font-semibold text-blue-600">75.08%</p>
                </div>
                <p className="text-sm text-muted-foreground">Upgraded Plans</p>
              </div>

              {/* Churn Rate */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <svg width="24" height="16" viewBox="0 0 24 16" className="text-orange-600">
                    <path 
                      d="M0 4 L6 8 L12 6 L18 10 L24 8" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      fill="none"
                    />
                  </svg>
                  <p className="text-3xl font-semibold text-orange-600">45.27%</p>
                </div>
                <p className="text-sm text-muted-foreground">Churn Rate</p>
              </div>
            </div>

            {/* Chart - Scatter Plot Style */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart 
                  data={subscriptionGrowthData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid 
                    strokeDasharray="0" 
                    stroke="#e5e7eb" 
                    vertical={true}
                    horizontal={false}
                  />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 11, fill: '#6b7280' }}
                    axisLine={false}
                    tickLine={false}
                    dy={8}
                  />
                  <YAxis hide />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0];
                        if (data.dataKey === 'churned') {
                          return (
                            <div className="bg-white p-3 rounded-lg shadow-lg border">
                              <div className="flex items-center gap-2">
                                <svg width="20" height="14" viewBox="0 0 20 14" className="text-orange-600">
                                  <path 
                                    d="M0 3 L5 7 L10 5 L15 9 L20 7" 
                                    stroke="currentColor" 
                                    strokeWidth="1.5" 
                                    fill="none"
                                  />
                                </svg>
                                <span className="text-sm text-gray-700">-2% churn rate</span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }
                      return null;
                    }}
                  />
                  {/* Upgraded Plans - Blue dots */}
                  <Line 
                    type="monotone" 
                    dataKey="upgraded" 
                    stroke="transparent" 
                    strokeWidth={0}
                    dot={{ 
                      fill: '#3B82F6', 
                      r: 5,
                      strokeWidth: 0 
                    }}
                    activeDot={{ r: 6 }}
                  />
                  {/* Churn Rate - Orange dots */}
                  <Line 
                    type="monotone" 
                    dataKey="churned" 
                    stroke="transparent" 
                    strokeWidth={0}
                    dot={{ 
                      fill: '#FB923C', 
                      r: 5,
                      strokeWidth: 0 
                    }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Subscription Distribution */}
        <Card className="p-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Subscription Distribution</h3>
            <div className="space-y-4">
              {subscriptionDistribution.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <span className="text-muted-foreground">{item.value}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full"
                      style={{ 
                        width: `${item.value}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Latest Registered Organizations */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Latest Registered Organizations</h3>
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2"
              onClick={() => navigate("/app/organizations")}
            >
              View all
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-4 border-b">
            <button
              onClick={() => setActiveTab("active")}
              className={`px-4 py-2 border-b-2 transition-colors ${
                activeTab === "active"
                  ? "border-primary text-primary font-medium"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              Active- 2 Orgs
            </button>
            <button
              onClick={() => setActiveTab("inactive")}
              className={`px-4 py-2 border-b-2 transition-colors ${
                activeTab === "inactive"
                  ? "border-primary text-primary font-medium"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              Inactive- 2 Orgs
            </button>
          </div>

          {/* Organizations Table */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organizations</TableHead>
                <TableHead>Email & Contact</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Paid Amount</TableHead>
                <TableHead>Branches</TableHead>
                <TableHead>Registered Date</TableHead>
                <TableHead>Next Payment</TableHead>
                <TableHead>Plan Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {organizations.map((org) => (
                <TableRow key={org.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback>{org.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{org.name}</p>
                        <p className="text-xs text-muted-foreground">{org.orgId}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {org.email && <Mail className="w-4 h-4 text-muted-foreground" />}
                      {org.phone && <Phone className="w-4 h-4 text-muted-foreground" />}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="secondary"
                      className={
                        org.plan === "ENT" 
                          ? "bg-orange-100 text-orange-700"
                          : "bg-blue-100 text-blue-700"
                      }
                    >
                      {org.plan}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{org.paidAmount}</TableCell>
                  <TableCell>{org.branches}</TableCell>
                  <TableCell className="text-muted-foreground">{org.registeredDate}</TableCell>
                  <TableCell className="text-muted-foreground">{org.nextPayment}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={org.planStatus === "Trial" ? "secondary" : "default"}
                      className={
                        org.planStatus === "Trial"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-green-100 text-green-700"
                      }
                    >
                      {org.planStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Suspend
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
