import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import OrgAdminSubscriptions from "./orgadmin/Subscriptions";
import { 
  CreditCard, 
  Crown, 
  Check, 
  X,
  TrendingUp,
  DollarSign,
  Calendar,
  AlertTriangle,
  MoreHorizontal,
  Eye,
  Edit,
  RefreshCw,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Users,
  UserCheck,
  Building2
} from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ManageSubscription component for super_admin users
function ManageSubscription() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [showPlanSheet, setShowPlanSheet] = useState(false);
  const [showFeaturesDialog, setShowFeaturesDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  
  // Plan form state
  const [planName, setPlanName] = useState("");
  const [planPrice, setPlanPrice] = useState("");
  const [planGSTIN, setPlanGSTIN] = useState("");
  const [planSubscription, setPlanSubscription] = useState("Monthly");
  const [planMaxUsers, setPlanMaxUsers] = useState("");
  const [planMaxBranches, setPlanMaxBranches] = useState("");
  const [planDescription, setPlanDescription] = useState("");
  const [planFeatures, setPlanFeatures] = useState<string[]>([]);
  
  // Feature dialog state
  const [featureName, setFeatureName] = useState("");
  const [featureKey, setFeatureKey] = useState("");
  const [featureDescription, setFeatureDescription] = useState("");
  
  // Mock data
  const [plans, setPlans] = useState([
    {
      name: "Free",
      price: 0,
      priceLabel: "$0/monthly",
      activeSubscribers: 1200,
      subscribersLabel: "1200 active subscribers",
      trialPeriod: "Trial Period: 7 days",
      status: "Active",
      features: [
        "50 users",
        "15 Branches",
        "Unlimited visitors"
      ]
    },
    {
      name: "Basic",
      price: 225,
      priceLabel: "$225/monthly",
      activeSubscribers: 789,
      subscribersLabel: "789 active subscribers",
      trialPeriod: "Trial Period: 7 days",
      status: "Active",
      features: [
        "50 users",
        "15 Branches",
        "Unlimited visitors",
        "Unlimited locations"
      ]
    },
    {
      name: "Pro",
      price: 589,
      priceLabel: "$589/monthly",
      activeSubscribers: 987,
      subscribersLabel: "987 active subscribers",
      trialPeriod: "Trial Period: 7 days",
      status: "Active",
      features: [
        "50 users",
        "15 Branches",
        "Unlimited visitors",
        "Unlimited locations",
        "Unlimited service lines",
        "SMS notifications & chat"
      ]
    },
    {
      name: "Enterprise",
      price: 1289,
      priceLabel: "$1289/monthly",
      activeSubscribers: 90,
      subscribersLabel: "90 active subscribers",
      trialPeriod: "Trial Period: 7 days",
      status: "Active",
      features: [
        "50 users",
        "15 Branches",
        "Unlimited visitors",
        "Unlimited locations",
        "Unlimited service lines",
        "SMS notifications & chat",
        "Custom Branding",
        "API support",
        "Security log"
      ]
    }
  ]);

  const revenueData = {
    totalRevenue: 72000,
    revenueGrowth: 3,
    paidSubscriptions: 236,
    subscriptionGrowth: 87,
    trialUsers: 158,
    trialRate: 67,
    overduePayments: 36,
    overdueChange: -2
  };

  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const generateChurnData = () => {
    const data: any[][] = [];
    for (let month = 0; month < 12; month++) {
      const monthData: any[] = [];
      for (let day = 1; day <= 31; day++) {
        const intensity = Math.random();
        monthData.push({
          day,
          intensity,
          level: intensity < 0.25 ? "LOW" : intensity < 0.5 ? "MEDIUM" : intensity < 0.75 ? "HIGH" : "EXTREME"
        });
      }
      data.push(monthData);
    }
    return data;
  };
  const churnData = generateChurnData();

  const revenueGrowthData = [
    { month: "JAN", blue: 68, orange: 26 },
    { month: "FEB", blue: 97, orange: 55 },
    { month: "MAR", blue: 130, orange: 68 },
    { month: "APR", blue: 162, orange: 88 },
    { month: "JUN", blue: 194, orange: 110 },
    { month: "JUL", blue: 226, orange: 132 },
    { month: "AUG", blue: 258, orange: 162 },
    { month: "SEP", blue: 290, orange: 194 },
    { month: "OCT", blue: 322, orange: 226 },
    { month: "NOV", blue: 354, orange: 275 },
    { month: "DEC", blue: 386, orange: 303 }
  ];

  const pieData = [
    { name: "Pro", value: 4, color: "#3b82f6" },
    { name: "Basic", value: 1, color: "#f59e0b" },
    { name: "Enterprise", value: 2, color: "#e5e7eb" }
  ];

  const openPlanSheet = (plan?: any) => {
    if (plan) {
      setEditMode(true);
      setSelectedPlan(plan);
      setPlanName(plan.name);
      setPlanPrice(plan.price.toString());
      setPlanGSTIN("10%");
      setPlanSubscription("Monthly");
      setPlanMaxUsers("40");
      setPlanMaxBranches("8");
      setPlanDescription("Brief description of the plan...");
      setPlanFeatures(plan.features);
    } else {
      setEditMode(false);
      setSelectedPlan(null);
      setPlanName("");
      setPlanPrice("");
      setPlanGSTIN("");
      setPlanSubscription("Monthly");
      setPlanMaxUsers("");
      setPlanMaxBranches("");
      setPlanDescription("");
      setPlanFeatures([]);
    }
    setShowPlanSheet(true);
  };

  const handleSavePlan = () => {
    const newPlan = {
      name: planName,
      price: Number(planPrice),
      priceLabel: `$${planPrice}/monthly`,
      activeSubscribers: 0,
      subscribersLabel: "0 active subscribers",
      trialPeriod: "Trial Period: 7 days",
      status: "Active",
      features: planFeatures
    };

    if (editMode && selectedPlan) {
      setPlans(plans.map(p => p.name === selectedPlan.name ? newPlan : p));
    } else {
      setPlans([...plans, newPlan]);
    }
    setShowPlanSheet(false);
  };

  const handleDeletePlan = (planName: string) => {
    setPlans(plans.filter(p => p.name !== planName));
  };

  const handleAddFeature = () => {
    if (featureName && featureKey) {
      setPlanFeatures([...planFeatures, featureName]);
      setFeatureName("");
      setFeatureKey("");
      setFeatureDescription("");
      setShowFeaturesDialog(false);
    }
  };

  const removeFeature = (feature: string) => {
    setPlanFeatures(planFeatures.filter(f => f !== feature));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Subscriptions</h1>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="weekly">
            <SelectTrigger className="w-32">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => navigate("/app/subscriptions/create-plan")}>
            <Plus className="w-4 h-4 mr-2" />
            Create Plan
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
          <TabsTrigger value="plans" className="flex-1">Subscription Plans</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue (MRR)</CardTitle>
                <DollarSign className="w-4 h-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${revenueData.totalRevenue.toLocaleString()}</div>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <ArrowUp className="w-3 h-3" />
                  +{revenueData.revenueGrowth} this month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Paid Subscriptions</CardTitle>
                <UserCheck className="w-4 h-4 text-info" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{revenueData.paidSubscriptions}</div>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <ArrowUp className="w-3 h-3" />
                  {revenueData.subscriptionGrowth}% conversion this month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Trial Users</CardTitle>
                <Building2 className="w-4 h-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{revenueData.trialUsers}</div>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <ArrowUp className="w-3 h-3" />
                  {revenueData.trialRate}% active rate this Month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Overdue Payments</CardTitle>
                <AlertTriangle className="w-4 h-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{revenueData.overduePayments}</div>
                <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                  <ArrowDown className="w-3 h-3" />
                  {revenueData.overdueChange}% this month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Churn Rate Heatmap */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Churn Rate</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    2025 <X className="w-3 h-3 ml-1" />
                  </Button>
                  <Select defaultValue="year">
                    <SelectTrigger className="w-24">
                      <Calendar className="w-4 h-4 mr-1" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="year">Year</SelectItem>
                      <SelectItem value="month">Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1 overflow-x-auto">
                  <div className="inline-flex flex-col gap-1 min-w-max">
                    {churnData.map((monthData, monthIdx) => (
                      <div key={monthIdx} className="flex gap-1">
                        <div className="w-12 text-xs font-medium flex items-center">{months[monthIdx]}</div>
                        {monthData.map((day, dayIdx) => {
                          const getColor = (intensity: number) => {
                            if (intensity < 0.25) return "bg-blue-400";
                            if (intensity < 0.5) return "bg-blue-300";
                            if (intensity < 0.6) return "bg-orange-200";
                            if (intensity < 0.75) return "bg-orange-400";
                            return "bg-orange-600";
                          };
                          return (
                            <div
                              key={dayIdx}
                              className={`w-6 h-4 ${getColor(day.intensity)} rounded-sm`}
                              title={`${months[monthIdx]} ${day.day}: ${day.level}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                    <div className="flex gap-1 mt-2">
                      <div className="w-12"></div>
                      {Array.from({ length: 31 }, (_, i) => (
                        <div key={i} className="w-6 text-xs text-center">{i + 1}</div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-400 rounded-sm"></div>
                    <span>LOW</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-300 rounded-sm"></div>
                    <span>MEDIUM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-400 rounded-sm"></div>
                    <span>HIGH</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-600 rounded-sm"></div>
                    <span>EXTREME</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Revenue Plan Growth */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Revenue Plan Growth</CardTitle>
                <div className="flex items-center gap-4 text-sm mt-2">
                  <div className="text-2xl font-bold text-info">$26.4K</div>
                  <div className="text-xs text-muted-foreground">
                    Total Spent <span className="text-success">+4.81%</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fontSize: 12 }}
                      axisLine={false}
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      axisLine={false}
                      tickFormatter={(value) => {
                        if (value >= 1000) return `+${value / 1000}K`;
                        if (value <= -100) return `${value}`;
                        if (value === 0) return "0";
                        return `+${value}`;
                      }}
                    />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="blue" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ fill: "#3b82f6", r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="orange" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      dot={{ fill: "#f59e0b", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 text-xs text-muted-foreground">
                  <span className="text-warning">+2% return rate</span>
                </div>
              </CardContent>
            </Card>

            {/* Subscription Plan Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription Plan Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3 mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span>Pro 4%</span>
                    </div>
                    <span className="text-success text-xs flex items-center gap-1">
                      <ArrowUp className="w-3 h-3" />
                      +3% this month
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span>Basic 1%</span>
                    </div>
                    <span className="text-success text-xs flex items-center gap-1">
                      <ArrowUp className="w-3 h-3" />
                      +3% this month
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                      <span>Enterprise 2%</span>
                    </div>
                    <span className="text-destructive text-xs flex items-center gap-1">
                      <ArrowDown className="w-3 h-3" />
                      -3% this month
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="plans" className="space-y-6">
          {/* Plan Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, idx) => (
              <Card key={idx} className={plan.status === "Active" ? "border-green-500" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{plan.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{plan.priceLabel}</p>
                    </div>
                    <Badge className="bg-green-500 text-white">{plan.status}</Badge>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-bold">{plan.activeSubscribers}</p>
                    <p className="text-xs text-muted-foreground">{plan.subscribersLabel}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{plan.trialPeriod}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-xs font-semibold">Features</Label>
                    <div className="space-y-2 mt-2">
                      {plan.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-blue-500" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button 
                      size="sm" 
                      className="flex-1 bg-blue-500 hover:bg-blue-600"
                      onClick={() => openPlanSheet(plan)}
                    >
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive" 
                      className="flex-1"
                      onClick={() => handleDeletePlan(plan.name)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function Subscriptions() {
  const [userRole, setUserRole] = useState<string>("");

  useEffect(() => {
    const role = localStorage.getItem("userRole") || "org_admin";
    setUserRole(role);
  }, []);

  if (userRole === "super_admin") {
    return <ManageSubscription />;
  } else if (userRole === "org_admin") {
    return <OrgAdminSubscriptions />;
  } else {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
          <p className="text-muted-foreground">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }
}
