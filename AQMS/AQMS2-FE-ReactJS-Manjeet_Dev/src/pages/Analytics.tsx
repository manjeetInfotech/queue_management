import React, { useState } from "react";
import {
  BarChart3,
  Users,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Download,
  Filter,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

export default function Analytics() {
  const [dateRange, setDateRange] = useState("7d");
  const [organizationFilter, setOrganizationFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  
  // Get user role to determine access level
  const userRole = localStorage.getItem('userRole') || 'employee';
  const userOrgId = localStorage.getItem('userOrgId') || '';

  // Mock organizations data
  const organizations = [
    { id: "ORG001", name: "First National Bank" },
    { id: "ORG002", name: "Community Credit Union" },
    { id: "ORG003", name: "Metro Financial Services" }
  ];

  // Mock branches data (filtered by selected organization)
  const branches = [
    { id: "BR001", name: "Downtown Branch", orgId: "ORG001" },
    { id: "BR002", name: "Mall Branch", orgId: "ORG001" },
    { id: "BR003", name: "Westside Branch", orgId: "ORG001" },
    { id: "BR004", name: "Northgate Branch", orgId: "ORG002" },
    { id: "BR005", name: "Airport Branch", orgId: "ORG002" }
  ].filter(branch => !organizationFilter || branch.orgId === organizationFilter);

  // Auto-select organization for org admins and employees
  React.useEffect(() => {
    if ((userRole === 'org_admin' || userRole === 'employee') && userOrgId && !organizationFilter) {
      setOrganizationFilter(userOrgId);
    }
  }, [userRole, userOrgId, organizationFilter]);

  // Show message when no organization is selected
  // For org_admin users, they should always have access to their organization's data
  const isDataAccessible = organizationFilter !== "" || userRole === 'org_admin';
  
  // Filter available organizations based on user role
  const availableOrganizations = userRole === 'super_admin' 
    ? organizations 
    : organizations.filter(org => org.id === userOrgId);

  // For org_admin users, ensure they have access to their organization data
  // If userOrgId doesn't match any organization, default to ORG001 for demo
  React.useEffect(() => {
    if (userRole === 'org_admin' && userOrgId && !organizations.find(org => org.id === userOrgId)) {
      // If the user's org ID doesn't exist in our mock data, set a default
      setOrganizationFilter("ORG001");
    }
  }, [userRole, userOrgId]);

  // Ensure org_admin users always have an organization set
  React.useEffect(() => {
    if (userRole === 'org_admin' && !organizationFilter) {
      setOrganizationFilter("ORG001");
    }
  }, [userRole, organizationFilter]);

  // Mock analytics data - filtered by organization for org_admin users
  const getOverviewStats = () => {
    const currentOrgId = organizationFilter || userOrgId;
    
    // Different stats based on organization
    const orgStats = {
      "ORG001": [
        {
          title: "Total Customers Served",
          value: "12,546",
          change: "+12.5%",
          trend: "up",
          icon: Users,
          color: "text-success"
        },
        {
          title: "Average Wait Time",
          value: "8.5 min",
          change: "-2.3 min",
          trend: "down",
          icon: Clock,
          color: "text-info"
        },
        {
          title: "Customer Satisfaction",
          value: "94.2%",
          change: "+3.1%",
          trend: "up",
          icon: TrendingUp,
          color: "text-success"
        },
        {
          title: "Peak Hour Efficiency",
          value: "87.3%",
          change: "+5.2%",
          trend: "up",
          icon: BarChart3,
          color: "text-warning"
        }
      ],
      "ORG002": [
        {
          title: "Total Customers Served",
          value: "8,234",
          change: "+8.7%",
          trend: "up",
          icon: Users,
          color: "text-success"
        },
        {
          title: "Average Wait Time",
          value: "6.2 min",
          change: "-1.8 min",
          trend: "down",
          icon: Clock,
          color: "text-info"
        },
        {
          title: "Customer Satisfaction",
          value: "96.8%",
          change: "+2.4%",
          trend: "up",
          icon: TrendingUp,
          color: "text-success"
        },
        {
          title: "Peak Hour Efficiency",
          value: "91.5%",
          change: "+4.1%",
          trend: "up",
          icon: BarChart3,
          color: "text-warning"
        }
      ],
      "ORG003": [
        {
          title: "Total Customers Served",
          value: "15,789",
          change: "+15.2%",
          trend: "up",
          icon: Users,
          color: "text-success"
        },
        {
          title: "Average Wait Time",
          value: "10.1 min",
          change: "-3.2 min",
          trend: "down",
          icon: Clock,
          color: "text-info"
        },
        {
          title: "Customer Satisfaction",
          value: "92.1%",
          change: "+1.8%",
          trend: "up",
          icon: TrendingUp,
          color: "text-success"
        },
        {
          title: "Peak Hour Efficiency",
          value: "84.7%",
          change: "+6.3%",
          trend: "up",
          icon: BarChart3,
          color: "text-warning"
        }
      ]
    };

    return orgStats[currentOrgId] || orgStats["ORG001"];
  };

  const overviewStats = getOverviewStats();

  const getBranchPerformance = () => {
    const currentOrgId = organizationFilter || userOrgId;
    
    const orgBranchData = {
      "ORG001": [
        {
          branch: "Downtown Branch",
          served: 4567,
          avgWait: "7.2 min",
          satisfaction: 96.1,
          efficiency: 92.5,
          status: "excellent"
        },
        {
          branch: "Mall Branch",
          served: 3421,
          avgWait: "9.8 min",
          satisfaction: 93.4,
          efficiency: 85.2,
          status: "good"
        },
        {
          branch: "Westside Branch",
          served: 3558,
          avgWait: "8.1 min",
          satisfaction: 91.8,
          efficiency: 88.7,
          status: "good"
        }
      ],
      "ORG002": [
        {
          branch: "Northgate Branch",
          served: 3123,
          avgWait: "5.8 min",
          satisfaction: 97.2,
          efficiency: 94.1,
          status: "excellent"
        },
        {
          branch: "Airport Branch",
          served: 5110,
          avgWait: "6.5 min",
          satisfaction: 96.4,
          efficiency: 91.8,
          status: "excellent"
        }
      ],
      "ORG003": [
        {
          branch: "Metro Central",
          served: 6789,
          avgWait: "11.2 min",
          satisfaction: 89.5,
          efficiency: 82.3,
          status: "good"
        },
        {
          branch: "Eastside Branch",
          served: 4567,
          avgWait: "9.8 min",
          satisfaction: 91.2,
          efficiency: 86.7,
          status: "good"
        },
        {
          branch: "Westside Branch",
          served: 4433,
          avgWait: "9.5 min",
          satisfaction: 93.1,
          efficiency: 88.9,
          status: "good"
        }
      ]
    };

    return orgBranchData[currentOrgId] || orgBranchData["ORG001"];
  };

  const branchPerformance = getBranchPerformance();

  const queueMetrics = [
    { time: "09:00", customers: 45, avgWait: 12 },
    { time: "10:00", customers: 78, avgWait: 15 },
    { time: "11:00", customers: 92, avgWait: 18 },
    { time: "12:00", customers: 134, avgWait: 22 },
    { time: "13:00", customers: 156, avgWait: 25 },
    { time: "14:00", customers: 143, avgWait: 20 },
    { time: "15:00", customers: 121, avgWait: 16 },
    { time: "16:00", customers: 98, avgWait: 14 },
    { time: "17:00", customers: 67, avgWait: 10 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "bg-success text-success-foreground";
      case "good": return "bg-info text-info-foreground";
      case "average": return "bg-warning text-warning-foreground";
      case "poor": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Comprehensive insights and performance metrics</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Organization Filter - Only show for super admin or if not pre-selected */}
          {userRole === 'super_admin' && (
            <Select value={organizationFilter} onValueChange={setOrganizationFilter}>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Select Organization *" />
              </SelectTrigger>
              <SelectContent>
                {availableOrganizations.map((org) => (
                  <SelectItem key={org.id} value={org.id}>{org.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          
          {/* Branch Filter - Only show when organization is selected */}
          {isDataAccessible && (
            <Select value={branchFilter} onValueChange={setBranchFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Branches" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                {branches.map((branch) => (
                  <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          
          <Select value={dateRange} onValueChange={setDateRange} disabled={!isDataAccessible}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1d">Today</SelectItem>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" disabled={!isDataAccessible}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button disabled={!isDataAccessible}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Organization Selection Required Message */}
      {!isDataAccessible && userRole === 'super_admin' && (
        <Card className="border-warning">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center gap-2 text-warning mb-2">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Organization Selection Required</span>
            </div>
            <p className="text-muted-foreground">
              Please select an organization to view analytics and performance data.
            </p>
          </CardContent>
        </Card>
      )}



      {/* Current Filters Display */}
      {isDataAccessible && (
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-4 text-sm">
              <span className="font-medium text-muted-foreground">Viewing data for:</span>
              <Badge variant="outline">
                {organizationFilter 
                  ? availableOrganizations.find(org => org.id === organizationFilter)?.name
                  : userRole === 'org_admin' 
                    ? availableOrganizations.find(org => org.id === userOrgId)?.name || "Your Organization"
                    : "Unknown Organization"
                }
              </Badge>
              {branchFilter && branchFilter !== "all" && (
                <Badge variant="outline">
                  {branches.find(branch => branch.id === branchFilter)?.name}
                </Badge>
              )}
              <Badge variant="outline">{dateRange === "1d" ? "Today" : dateRange === "7d" ? "7 Days" : dateRange === "30d" ? "30 Days" : "90 Days"}</Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analytics Content - Only show when organization is selected */}
      {isDataAccessible && (
        <>
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="w-4 h-4 text-success" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-destructive" />
                    )}
                    <span className={`text-sm font-medium ${stat.trend === "up" ? "text-success" : "text-destructive"}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-muted-foreground">vs last period</span>
                  </div>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Branch Performance</TabsTrigger>
          <TabsTrigger value="queues">Queue Metrics</TabsTrigger>
          <TabsTrigger value="customer">Customer Insights</TabsTrigger>
          <TabsTrigger value="staff">Staff Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Daily Queue Volume */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Queue Volume</CardTitle>
                <CardDescription>Customer flow throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {queueMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-mono">{metric.time}</span>
                        <div className="flex-1">
                          <Progress value={(metric.customers / 156) * 100} className="h-2" />
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="font-medium">{metric.customers} customers</span>
                        <span className="text-muted-foreground">{metric.avgWait}m wait</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Service Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Service Distribution</CardTitle>
                <CardDescription>Most requested services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Teller Services</span>
                    <div className="flex items-center gap-2">
                      <Progress value={65} className="w-20 h-2" />
                      <span className="text-sm font-medium">65%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Customer Service</span>
                    <div className="flex items-center gap-2">
                      <Progress value={25} className="w-20 h-2" />
                      <span className="text-sm font-medium">25%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Loan Services</span>
                    <div className="flex items-center gap-2">
                      <Progress value={8} className="w-20 h-2" />
                      <span className="text-sm font-medium">8%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>VIP Services</span>
                    <div className="flex items-center gap-2">
                      <Progress value={2} className="w-20 h-2" />
                      <span className="text-sm font-medium">2%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Branch Performance Comparison</CardTitle>
              <CardDescription>Detailed performance metrics across all branches</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Branch</TableHead>
                    <TableHead>Customers Served</TableHead>
                    <TableHead>Avg Wait Time</TableHead>
                    <TableHead>Satisfaction Rate</TableHead>
                    <TableHead>Efficiency</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {branchPerformance.map((branch, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{branch.branch}</TableCell>
                      <TableCell>{branch.served.toLocaleString()}</TableCell>
                      <TableCell>{branch.avgWait}</TableCell>
                      <TableCell>{branch.satisfaction}%</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={branch.efficiency} className="w-20 h-2" />
                          <span className="text-sm">{branch.efficiency}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(branch.status)}>
                          {branch.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="queues" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Queue Health Metrics</CardTitle>
                <CardDescription>Real-time queue performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Active Queues</p>
                    <p className="text-2xl font-bold text-success">12</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-success" />
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Avg Queue Length</p>
                    <p className="text-2xl font-bold text-info">8.3</p>
                  </div>
                  <Users className="w-8 h-8 text-info" />
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">Service Rate</p>
                    <p className="text-2xl font-bold text-warning">4.2/min</p>
                  </div>
                  <Clock className="w-8 h-8 text-warning" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Peak Hours Analysis</CardTitle>
                <CardDescription>Busiest times and capacity utilization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Morning Peak (10-12 PM)</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Lunch Rush (12-2 PM)</span>
                      <span>98%</span>
                    </div>
                    <Progress value={98} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Afternoon (2-4 PM)</span>
                      <span>76%</span>
                    </div>
                    <Progress value={76} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Evening (4-6 PM)</span>
                      <span>84%</span>
                    </div>
                    <Progress value={84} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customer" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Demographics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Regular Customers</span>
                    <span className="font-medium">68%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>New Customers</span>
                    <span className="font-medium">32%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>VIP Customers</span>
                    <span className="font-medium">5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Satisfaction Scores</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Very Satisfied</span>
                    <span className="font-medium text-success">78%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Satisfied</span>
                    <span className="font-medium text-info">16%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Neutral</span>
                    <span className="font-medium text-warning">4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Dissatisfied</span>
                    <span className="font-medium text-destructive">2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Return Customers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-success">85.3%</p>
                  <p className="text-sm text-muted-foreground">Return rate this month</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Weekly returns</span>
                    <span>92%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Monthly returns</span>
                    <span>85%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Quarterly returns</span>
                    <span>71%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="staff" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Staff Performance</CardTitle>
                <CardDescription>Individual staff member metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium">Sarah Johnson</p>
                      <p className="text-sm text-muted-foreground">Senior Teller</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">156 served</p>
                      <p className="text-sm text-success">+12% efficiency</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium">Mike Davis</p>
                      <p className="text-sm text-muted-foreground">Customer Service</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">142 served</p>
                      <p className="text-sm text-success">+8% efficiency</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium">Emily Chen</p>
                      <p className="text-sm text-muted-foreground">Teller</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">134 served</p>
                      <p className="text-sm text-info">+5% efficiency</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Productivity Trends</CardTitle>
                <CardDescription>Staff efficiency over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Average Service Time</span>
                    <span className="font-medium">3.2 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Customer Satisfaction</span>
                    <span className="font-medium">94.2%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Error Rate</span>
                    <span className="font-medium text-success">0.8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Break Compliance</span>
                    <span className="font-medium">98.5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
        </>
      )}
    </div>
  );
}