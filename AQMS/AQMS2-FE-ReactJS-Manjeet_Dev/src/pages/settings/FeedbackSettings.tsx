import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function FeedbackSettings() {
  const { toast } = useToast();
  const [feedbackEnabled, setFeedbackEnabled] = useState(true);

  const handleSaveChanges = () => {
    toast({
      title: "Changes Saved",
      description: "Feedback settings have been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Feedback Settings</h1>
        <Button onClick={handleSaveChanges}>Save Changes</Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-primary font-medium">Feedback & Reporting</p>
            <Switch checked={feedbackEnabled} onCheckedChange={setFeedbackEnabled} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Rating Style</Label>
              <Select defaultValue="1-5-numbers">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-5-numbers">1-5 Numbers</SelectItem>
                  <SelectItem value="1-10-numbers">1-10 Numbers</SelectItem>
                  <SelectItem value="stars">Stars</SelectItem>
                  <SelectItem value="emojis">Emojis</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Summary Recipients</Label>
              <Input placeholder="ops@org.com,admin@org.com" defaultValue="ops@org.com,admin@org.com" />
            </div>

            <div className="space-y-2">
              <Label>Auto Daily Summary Email</Label>
              <Select defaultValue="enabled">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="enabled">Enabled</SelectItem>
                  <SelectItem value="disabled">Disabled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Open Feedback Form after Call</Label>
              <Select defaultValue="yes">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Rating Comment Box</Label>
              <Select defaultValue="yes">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Summary Recipients</Label>
              <Input placeholder="ops@org.com,admin@org.com" defaultValue="ops@org.com,admin@org.com" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
