import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export default function OrgAdminPreferences() {
  const { toast } = useToast();

  // Billing Settings
  const [automaticBilling, setAutomaticBilling] = useState(true);
  const [gracePeriod, setGracePeriod] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [latePaymentReminders, setLatePaymentReminders] = useState(false);
  const [usageBasedBilling, setUsageBasedBilling] = useState(false);

  // Security Settings
  const [sessionTimeout, setSessionTimeout] = useState("30");

  // Operating Hours
  const [operatingHours, setOperatingHours] = useState({
    monday: { open: true, start: "09:00", end: "07:00" },
    tuesday: { open: true, start: "09:00", end: "07:00" },
    wednesday: { open: true, start: "09:00", end: "07:00" },
    thursday: { open: true, start: "09:00", end: "07:00" },
    friday: { open: true, start: "09:00", end: "07:00" },
    saturday: { open: true, start: "09:00", end: "07:00" },
    sunday: { open: true, start: "09:00", end: "07:00" },
  });

  const handleSaveChanges = () => {
    toast({
      title: "Settings saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Preferences</h1>
        <Button onClick={handleSaveChanges} className="bg-blue-500 hover:bg-blue-600">
          Save Changes
        </Button>
      </div>

      {/* API Access & Security Settings */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* API Access */}
            <div>
              <h3 className="text-lg font-semibold mb-4">API Access</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">API Keys</div>
                    <div className="text-sm text-muted-foreground">Manage third-party integrations</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Manage Keys
                  </Button>
                </div>

                <div className="space-y-3">
                  <div className="font-medium text-sm">Active API Keys</div>
                  
                  <div className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm">Production Key</div>
                        <div className="text-xs text-muted-foreground">Last used: 2 hours ago</div>
                      </div>
                      <Badge className="bg-green-500 hover:bg-green-600">Active</Badge>
                    </div>
                  </div>

                  <div className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm">Production Key</div>
                        <div className="text-xs text-muted-foreground">Last used: 1 day ago</div>
                      </div>
                      <Badge variant="secondary">Limited</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Security Settings</h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Two-Factor Authentication</div>
                    <div className="text-sm text-muted-foreground">Add an extra layer of security</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Session Timeout</div>
                    <div className="text-sm text-muted-foreground">Automatically log out inactive users</div>
                  </div>
                  <Select value={sessionTimeout} onValueChange={setSessionTimeout}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 Minutes</SelectItem>
                      <SelectItem value="30">30 Minutes</SelectItem>
                      <SelectItem value="60">60 Minutes</SelectItem>
                      <SelectItem value="120">2 Hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Password Policy</div>
                    <div className="text-sm text-muted-foreground">Enforce strong password requirements</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit Policy
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Billing Settings Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8 pt-8 border-t">
            {/* Automatic Billing Column */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Automatic Billing</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Automatic Billing</div>
                    <div className="text-sm text-muted-foreground">Process payments automatically</div>
                  </div>
                  <Switch checked={automaticBilling} onCheckedChange={setAutomaticBilling} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Grace Period</div>
                    <div className="text-sm text-muted-foreground">Allow grace period for payments</div>
                  </div>
                  <Switch checked={gracePeriod} onCheckedChange={setGracePeriod} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Maintenance Mode</div>
                    <div className="text-sm text-muted-foreground">Pause subscriptions for payments</div>
                  </div>
                  <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="default" size="sm" className="bg-blue-500 hover:bg-blue-600">
                    Use Payment Analytics
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Export Revenue Report
                  </Button>
                </div>
              </div>
            </div>

            {/* Additional Billing Options Column */}
            <div>
              <h3 className="text-lg font-semibold mb-4 opacity-0">Placeholder</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Late Payment Reminders</div>
                    <div className="text-sm text-muted-foreground">Send automated overdue emails</div>
                  </div>
                  <Switch checked={latePaymentReminders} onCheckedChange={setLatePaymentReminders} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Usage-Based Billing</div>
                    <div className="text-sm text-muted-foreground">Charge based on usage metrics</div>
                  </div>
                  <Switch checked={usageBasedBilling} onCheckedChange={setUsageBasedBilling} />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Operating Hours */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-6">Operating Hours</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Object.entries(operatingHours).map(([day, hours]) => (
              <div key={day} className="flex items-center gap-4">
                <div className="w-24 font-medium capitalize">{day}</div>
                <div className="flex items-center gap-2">
                  <Switch 
                    checked={hours.open} 
                    onCheckedChange={(checked) => 
                      setOperatingHours(prev => ({
                        ...prev,
                        [day]: { ...prev[day as keyof typeof prev], open: checked }
                      }))
                    }
                  />
                  <span className="text-sm text-muted-foreground">{hours.open ? 'Open' : 'Closed'}</span>
                </div>
                {hours.open && (
                  <>
                    <Input
                      type="time"
                      value={hours.start}
                      onChange={(e) => 
                        setOperatingHours(prev => ({
                          ...prev,
                          [day]: { ...prev[day as keyof typeof prev], start: e.target.value }
                        }))
                      }
                      className="w-32"
                    />
                    <Input
                      type="time"
                      value={hours.end}
                      onChange={(e) => 
                        setOperatingHours(prev => ({
                          ...prev,
                          [day]: { ...prev[day as keyof typeof prev], end: e.target.value }
                        }))
                      }
                      className="w-32"
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
