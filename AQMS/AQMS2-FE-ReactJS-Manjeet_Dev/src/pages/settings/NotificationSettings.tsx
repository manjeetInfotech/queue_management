import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export default function NotificationSettings() {
  const { toast } = useToast();
  
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [queueUpdates, setQueueUpdates] = useState(true);
  const [systemMaintenance, setSystemMaintenance] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(true);

  const handleSaveChanges = () => {
    toast({
      title: "Settings saved",
      description: "Notification settings have been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Notification Settings</h1>
        <Button onClick={handleSaveChanges} className="bg-primary hover:bg-primary-hover">
          Save Changes
        </Button>
      </div>

      {/* Notification Channels */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Notification Channels</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Email Alerts</div>
                <div className="text-sm text-muted-foreground">Receive notifications via email</div>
              </div>
              <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">SMS Alerts</div>
                <div className="text-sm text-muted-foreground">Receive critical alerts via SMS</div>
              </div>
              <Switch checked={smsAlerts} onCheckedChange={setSmsAlerts} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Push Notifications</div>
                <div className="text-sm text-muted-foreground">Receive browser push notifications</div>
              </div>
              <Switch checked={pushAlerts} onCheckedChange={setPushAlerts} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Types */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Notification Types</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Queue Updates</div>
                <div className="text-sm text-muted-foreground">Get notified about queue status changes</div>
              </div>
              <Switch checked={queueUpdates} onCheckedChange={setQueueUpdates} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">System Maintenance</div>
                <div className="text-sm text-muted-foreground">Notifications about scheduled maintenance</div>
              </div>
              <Switch checked={systemMaintenance} onCheckedChange={setSystemMaintenance} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Security Alerts</div>
                <div className="text-sm text-muted-foreground">Important security notifications</div>
              </div>
              <Switch checked={securityAlerts} onCheckedChange={setSecurityAlerts} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Weekly Reports</div>
                <div className="text-sm text-muted-foreground">Receive weekly summary reports</div>
              </div>
              <Switch checked={weeklyReports} onCheckedChange={setWeeklyReports} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
