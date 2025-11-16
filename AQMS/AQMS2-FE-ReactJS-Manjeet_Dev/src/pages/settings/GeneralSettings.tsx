import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Upload } from "lucide-react";

export default function GeneralSettings() {
  const { toast } = useToast();
  
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [subscriptionRenewal, setSubscriptionRenewal] = useState(true);
  const [gracePeriod, setGracePeriod] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSaveChanges = () => {
    toast({
      title: "Settings saved",
      description: "Your settings have been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">General Settings</h1>
        <Button onClick={handleSaveChanges} className="bg-primary hover:bg-primary-hover">
          Save Changes
        </Button>
      </div>

      {/* Subscription Settings */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Subscription Settings</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Email Notifications</div>
                <div className="text-sm text-muted-foreground">Receive notifications via email</div>
              </div>
              <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">SMS Notifications</div>
                <div className="text-sm text-muted-foreground">Receive critical alerts via SMS</div>
              </div>
              <Switch checked={smsNotifications} onCheckedChange={setSmsNotifications} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Push Notifications</div>
                <div className="text-sm text-muted-foreground">Receive browser push notifications</div>
              </div>
              <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Subscription Renewal Reminder</div>
                <div className="text-sm text-muted-foreground">Get notified before renewal</div>
              </div>
              <Switch checked={subscriptionRenewal} onCheckedChange={setSubscriptionRenewal} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Gateway Integration */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Payment Gateway Integration</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Grace Period</div>
                <div className="text-sm text-muted-foreground">Allow 7-day grace period for payments</div>
              </div>
              <Switch checked={gracePeriod} onCheckedChange={setGracePeriod} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Notify Maintenance Mode</div>
                <div className="text-sm text-muted-foreground">Alert users during maintenance</div>
              </div>
              <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
            </div>

            <div className="flex gap-3">
              <Button className="bg-primary hover:bg-primary-hover">
                View Payment Analytics
              </Button>
              <Button variant="outline" className="gap-2">
                Export Revenue Report
                <Upload className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
