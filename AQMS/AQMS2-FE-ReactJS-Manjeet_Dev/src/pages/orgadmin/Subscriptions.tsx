import { CreditCard, Crown, Check, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function OrgAdminSubscriptions() {
  const currentSubscription = {
    id: "sub_001",
    organization: "City Bank",
    plan: "Enterprise", 
    status: "active",
    amount: 299,
    nextBilling: "2024-02-15",
    features: [
      "Unlimited branches",
      "Full API access", 
      "White-label branding",
      "24/7 premium support",
      "Unlimited tickets",
      "Custom integrations",
      "Dedicated account manager"
    ],
    usage: {
      branches: 12,
      tickets: 15670,
      apiCalls: 89432
    },
    limits: {
      branches: "unlimited",
      tickets: "unlimited", 
      apiCalls: "unlimited"
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success text-success-foreground";
      case "trial": return "bg-warning text-warning-foreground";
      case "past_due": return "bg-destructive text-destructive-foreground";
      case "canceled": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your Subscription</h1>
          <p className="text-muted-foreground mt-1">Manage your organization's subscription plan</p>
        </div>
        <Button>
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh Status
        </Button>
      </div>

      {/* Current Plan Card */}
      <Card className="border-primary">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{currentSubscription.plan} Plan</CardTitle>
              <CardDescription>Current active subscription for {currentSubscription.organization}</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">
                ${currentSubscription.amount}
                <span className="text-sm font-normal text-muted-foreground">/month</span>
              </div>
              <Badge className={getStatusColor(currentSubscription.status)}>
                {currentSubscription.status}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Features */}
          <div>
            <h3 className="font-semibold mb-3">Included Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {currentSubscription.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-success" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Usage Stats */}
          <div>
            <h3 className="font-semibold mb-3">Current Usage</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{currentSubscription.usage.branches}</p>
                    <p className="text-sm text-muted-foreground">Active Branches</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Limit: {currentSubscription.limits.branches === "unlimited" ? "Unlimited" : currentSubscription.limits.branches}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{currentSubscription.usage.tickets.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Tickets This Month</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Limit: {currentSubscription.limits.tickets === "unlimited" ? "Unlimited" : currentSubscription.limits.tickets.toLocaleString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{currentSubscription.usage.apiCalls.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">API Calls This Month</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Limit: {currentSubscription.limits.apiCalls === "unlimited" ? "Unlimited" : currentSubscription.limits.apiCalls.toLocaleString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Billing Info */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <p className="font-medium">Next Billing Date</p>
              <p className="text-sm text-muted-foreground">{new Date(currentSubscription.nextBilling).toLocaleDateString()}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <CreditCard className="w-4 h-4 mr-2" />
                Update Payment
              </Button>
              <Button>
                <Crown className="w-4 h-4 mr-2" />
                Upgrade Plan
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
