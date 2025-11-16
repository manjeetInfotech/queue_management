import { useState } from "react";
import { ArrowLeft, Plus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const CreateSubscriptionPlan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Form state
  const [planName, setPlanName] = useState("Expert");
  const [price, setPrice] = useState("49.85");
  const [gstin, setGstin] = useState("10%");
  const [subscription, setSubscription] = useState("Monthly");
  const [maxUsers, setMaxUsers] = useState("40");
  const [maxBranches, setMaxBranches] = useState("8");
  const [description, setDescription] = useState("Brief description of the plan...");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "15 Branches",
    "Custom Branding",
    "Unlimited visitors"
  ]);
  const [showFeatureSelect, setShowFeatureSelect] = useState(false);
  
  // Available features
  const availableFeatures = [
    "15 Branches",
    "Custom Branding",
    "Unlimited visitors",
    "Priority Support",
    "Advanced Analytics",
    "API Access",
    "White Label",
    "Custom Integrations"
  ];

  const handleRemoveFeature = (feature: string) => {
    setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
  };

  const handleAddFeature = (feature: string) => {
    if (!selectedFeatures.includes(feature)) {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
    setShowFeatureSelect(false);
  };

  const handleCreatePlan = () => {
    toast({
      title: "Plan Created",
      description: "Subscription plan has been created successfully.",
    });
  };

  // Calculate summary values
  const monthlyCost = parseFloat(price) * parseInt(maxUsers) || 0;
  const activeBranches = parseInt(maxBranches) || 0;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="h-10 w-10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold">Create Subscription Plan</h1>
        </div>

        {/* Plan Details Form */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4">Plan Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="space-y-2">
                  <Label htmlFor="planName">Subscription Plan Name</Label>
                  <Input
                    id="planName"
                    value={planName}
                    onChange={(e) => setPlanName(e.target.value)}
                    placeholder="Enter plan name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="$0.00"
                    type="number"
                    step="0.01"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="gstin">GSTIN</Label>
                  <Input
                    id="gstin"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="10%"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subscription">Subscription</Label>
                  <Select value={subscription} onValueChange={setSubscription}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="Yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="maxUsers">Max Users (-1 for unlimited)</Label>
                  <Input
                    id="maxUsers"
                    value={maxUsers}
                    onChange={(e) => setMaxUsers(e.target.value)}
                    placeholder="Enter max users"
                    type="number"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="maxBranches">Max Branches (-1 for unlimited)</Label>
                  <Input
                    id="maxBranches"
                    value={maxBranches}
                    onChange={(e) => setMaxBranches(e.target.value)}
                    placeholder="Enter max branches"
                    type="number"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of the plan..."
                rows={4}
              />
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Features</Label>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => setShowFeatureSelect(!showFeatureSelect)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Features
                </Button>
              </div>

              {showFeatureSelect && (
                <Select onValueChange={handleAddFeature}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select features" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableFeatures
                      .filter(f => !selectedFeatures.includes(f))
                      .map((feature) => (
                        <SelectItem key={feature} value={feature}>
                          {feature}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              )}

              <div className="flex flex-wrap gap-2">
                {selectedFeatures.map((feature) => (
                  <Badge
                    key={feature}
                    variant="secondary"
                    className="px-3 py-1.5 flex items-center gap-2"
                  >
                    {feature}
                    <button
                      onClick={() => handleRemoveFeature(feature)}
                      className="hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Plan Benefits Summary */}
            <Card className="bg-muted/50">
              <CardContent className="pt-6">
                <h3 className="text-sm font-semibold mb-4">Plan Benefits Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      ${monthlyCost.toFixed(2)}
                    </div>
                    <div className="text-sm text-muted-foreground">Monthly Cost</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {activeBranches}
                    </div>
                    <div className="text-sm text-muted-foreground">Active Branches</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {planName}
                    </div>
                    <div className="text-sm text-muted-foreground">Current Plan</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button onClick={handleCreatePlan} className="flex-1">
                Create Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreateSubscriptionPlan;
