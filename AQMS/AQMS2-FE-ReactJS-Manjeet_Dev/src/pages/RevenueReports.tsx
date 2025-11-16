import { useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Users,
  Building,
  Calendar,
  Download,
  Filter,
  ArrowUpIcon,
  ArrowDownIcon,
  CreditCard,
  UserCheck
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Label } from "recharts";

// Mock data for revenue reports
const monthlyRevenueData = [
  { month: "JAN", value: 0 },
  { month: "FEB", value: 150 },
  { month: "MAR", value: 180 },
  { month: "APR", value: 120 },
  { month: "JUN", value: 200 },
  { month: "JUL", value: 250 },
  { month: "AUG", value: 220 },
  { month: "SEP", value: 280 },
  { month: "OCT", value: 240 },
  { month: "NOV", value: 300 },
  { month: "DEC", value: 260 },
];

const churnRateData = [
  { name: "Basic 1%", value: 20, color: "#3b82f6" },
  { name: "Enterprise 2%", value: 45, color: "#fb923c" },
  { name: "Pro 4%", value: 35, color: "#60a5fa" },
];

const churnGrowthData = [
  { name: "Renewal", value: 30 },
  { name: "Upgrades", value: 50 },
  { name: "Cancellation", value: 45 },
];

const revenueByPlan = [
  { plan: "BAS", revenue: 1200, customers: 20, avgRevenue: 2333, branches: "48.6%" },
  { plan: "PRO", revenue: 1200, customers: 40, avgRevenue: 556, branches: "34.7%" },
  { plan: "ENT", revenue: 1200, customers: 15, avgRevenue: 96, branches: "15" },
];

const organizationPlans = [
  { 
    id: 1, 
    logo: "🏢",
    name: "Roberts and Sons", 
    code: "ORG001", 
    plan: "BAS", 
    paidAmount: 1200, 
    renewalDate: "15-Aug-2025", 
    branches: 15, 
    growth: "12%", 
    status: "Current" 
  },
  { 
    id: 2, 
    logo: "🏦",
    name: "Russel - Mann", 
    code: "ORG001", 
    plan: "PRO", 
    paidAmount: 1200, 
    renewalDate: "15-Aug-2025", 
    branches: 15, 
    growth: "20%", 
    status: "Trial" 
  },
  { 
    id: 3, 
    logo: "🏛",
    name: "Steuber Group", 
    code: "ORG001", 
    plan: "ENT", 
    paidAmount: 1200, 
    renewalDate: "15-Aug-2025", 
    branches: 15, 
    growth: "10%", 
    status: "Overdue" 
  },
];

const getPlanBadgeVariant = (plan: string) => {
  switch (plan) {
    case "BAS":
      return "default";
    case "PRO":
      return "secondary";
    case "ENT":
      return "destructive";
    default:
      return "outline";
  }
};

const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "Current":
      return "default";
    case "Trial":
      return "secondary";
    case "Overdue":
      return "destructive";
    default:
      return "outline";
  }
};

export default function RevenueReports() {
  const [timeRange, setTimeRange] = useState("monthly");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Revenue Reports</h1>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[150px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">$72,000</p>
                <p className="text-sm text-green-500 mt-1">+7.3%vs last month</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Subscription Created</p>
                <p className="text-2xl font-bold">47</p>
                <p className="text-sm text-green-500 mt-1">+156 new plan this week</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Revenue/Customer</p>
                <p className="text-2xl font-bold">$389</p>
                <p className="text-sm text-green-500 mt-1">+1.2%vs last month</p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-gray-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Churn Rate</p>
                <p className="text-2xl font-bold">2.1%</p>
                <p className="text-sm text-orange-500 mt-1">-2% this month</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue Plan Growth */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Monthly Revenue Plan Growth</CardTitle>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-2xl font-bold text-blue-500">$26.4K</span>
              <span className="text-sm text-muted-foreground">+1%</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Total Spent</span>
              <ArrowUpIcon className="w-3 h-3 text-green-500" />
              <span className="text-green-500">+48.8%</span>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickFormatter={(value) => `+${value}`}
                />
                <Tooltip 
                  formatter={(value) => [`${value}`, 'Value']}
                  contentStyle={{ background: 'white', border: '1px solid #ccc' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-2 text-xs text-blue-500">
              📊 +2% return rate
            </div>
          </CardContent>
        </Card>

        {/* Churn Rate Breakdown */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Churn Rate Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={churnRateData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percent }) => `${name}\n+${(percent * 100).toFixed(0)}% this month`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {churnRateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-2 mt-4 text-xs">
              <div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Pro 4%</span>
                </div>
                <div className="text-green-500">+3% this month</div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <span>Enterprise 2%</span>
                </div>
                <div className="text-green-500">+3% this month</div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  <span>Basic 1%</span>
                </div>
                <div className="text-green-500">+3% this month</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Churn Growth Over time */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Churn Growth Over time</CardTitle>
              <Button variant="link" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-around h-[280px] gap-4">
              {churnGrowthData.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div 
                    className={`w-full rounded-full ${
                      index === 0 ? 'bg-blue-500' : 
                      index === 1 ? 'bg-blue-700' : 
                      'bg-orange-500'
                    }`}
                    style={{ height: `${item.value * 4}px` }}
                  ></div>
                  <span className="text-xs mt-2 text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue by Subscription Plan */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue by Subscription Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sub Plan</TableHead>
                <TableHead>Total Revenue</TableHead>
                <TableHead>Customers</TableHead>
                <TableHead>Avg Revenue/Customer</TableHead>
                <TableHead>Branches</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {revenueByPlan.map((plan) => (
                <TableRow key={plan.plan}>
                  <TableCell>
                    <Badge variant={getPlanBadgeVariant(plan.plan)}>
                      {plan.plan}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">${plan.revenue}</TableCell>
                  <TableCell>{plan.customers}</TableCell>
                  <TableCell>${plan.avgRevenue}</TableCell>
                  <TableCell>{plan.branches}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Revenue by Organization Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Revenue by Organization Plan</CardTitle>
            <div className="flex gap-2">
              <Input placeholder="Search By Org..." className="w-[200px]" />
              <Button>Search</Button>
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                From
              </Button>
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                To
              </Button>
              <Select defaultValue="sort">
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sort">Sort By</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="revenue">Revenue</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">Apply Filters</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No.</TableHead>
                <TableHead>Organizations</TableHead>
                <TableHead>Sub Plan</TableHead>
                <TableHead>Paid amount</TableHead>
                <TableHead>Renewal Date</TableHead>
                <TableHead>Branches</TableHead>
                <TableHead>Growth</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {organizationPlans.map((org, index) => (
                <TableRow key={org.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{org.logo}</span>
                      <div>
                        <div className="font-medium">{org.name}</div>
                        <div className="text-sm text-muted-foreground">{org.code}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getPlanBadgeVariant(org.plan)}>
                      {org.plan}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">${org.paidAmount}</TableCell>
                  <TableCell>{org.renewalDate}</TableCell>
                  <TableCell>{org.branches}</TableCell>
                  <TableCell>{org.growth}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(org.status)}>
                      {org.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Status Summary */}
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-sm">Active- 36 Orgs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-500 rounded"></div>
              <span className="text-sm">Inactive - 12 Orgs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span className="text-sm">Suspended- 5 Orgs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span className="text-sm">Restore- 5 Orgs</span>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm">Records</span>
              <Select defaultValue="5">
                <SelectTrigger className="w-[70px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm">of 10</span>
            </div>
            <div className="flex gap-1">
              <Button variant="outline" size="icon">«</Button>
              <Button variant="outline" size="icon">‹</Button>
              <Button variant="default" size="icon">1</Button>
              <Button variant="outline" size="icon">2</Button>
              <Button variant="outline" size="icon">3</Button>
              <Button variant="outline" size="icon">...</Button>
              <Button variant="outline" size="icon">10</Button>
              <Button variant="outline" size="icon">›</Button>
              <Button variant="outline" size="icon">»</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}