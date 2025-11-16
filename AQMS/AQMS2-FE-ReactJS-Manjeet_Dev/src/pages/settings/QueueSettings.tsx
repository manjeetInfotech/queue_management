import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function QueueSettings() {
  const { toast } = useToast();
  const [autoAssignment, setAutoAssignment] = useState(false);
  const [priorityQueue, setPriorityQueue] = useState(true);
  const [walkInCustomers, setWalkInCustomers] = useState(true);
  const [ticketNoticeText, setTicketNoticeText] = useState(true);
  const [voiceAnnouncements, setVoiceAnnouncements] = useState(true);

  const handleSaveChanges = () => {
    toast({
      title: "Changes Saved",
      description: "Queue settings have been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Queue Settings</h1>
        <Button onClick={handleSaveChanges}>Save Changes</Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Priority and Auto-Assignment */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Priority and Auto-Assignment</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Auto Assignment</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically assign customers to available counters
                  </p>
                </div>
                <Switch checked={autoAssignment} onCheckedChange={setAutoAssignment} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Priority Queue</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable priority-based queue management
                  </p>
                </div>
                <Switch checked={priorityQueue} onCheckedChange={setPriorityQueue} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Walk-in Customers</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow customers without appointments
                  </p>
                </div>
                <Switch checked={walkInCustomers} onCheckedChange={setWalkInCustomers} />
              </div>
            </div>
          </div>

          {/* Queue Configuration */}
          <div className="space-y-4 pt-6 border-t">
            <h3 className="text-lg font-semibold">Queue Configuration</h3>
            <p className="text-sm text-primary">Display Configuration</p>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Display Template</Label>
                <Select defaultValue="videos-queue">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="videos-queue">Videos + Queue</SelectItem>
                    <SelectItem value="queue-only">Queue Only</SelectItem>
                    <SelectItem value="videos-only">Videos Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Upload Display Template</Label>
                <div className="flex items-center gap-2">
                  <Input type="file" className="flex-1" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Ticket/Notice Text</Label>
                <div className="flex items-center gap-2">
                  <Switch checked={ticketNoticeText} onCheckedChange={setTicketNoticeText} />
                  <Button size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Voice Announcements
                  </Button>
                </div>
              </div>
              <Input placeholder="Welcome to our Branch..." defaultValue="Welcome to our Branch..." />
            </div>

            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Schedule Time</Label>
                <div className="relative">
                  <Input type="time" defaultValue="11:30" />
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Show Time</Label>
                <div className="relative">
                  <Input placeholder="10 min" defaultValue="10 min" />
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Working Days</Label>
                <Select defaultValue="5-days">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5-days">5 Days</SelectItem>
                    <SelectItem value="6-days">6 Days</SelectItem>
                    <SelectItem value="7-days">7 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Display Name</Label>
                <Select defaultValue="main-hall">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main-hall">Main Hall</SelectItem>
                    <SelectItem value="waiting-area">Waiting Area</SelectItem>
                    <SelectItem value="counter-1">Counter 1</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Voice Announcements</Label>
                <div className="flex items-center gap-2">
                  <Switch checked={voiceAnnouncements} onCheckedChange={setVoiceAnnouncements} />
                  <Button size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Voice Announcements
                  </Button>
                </div>
              </div>
              <Input type="file" />
            </div>
          </div>

          {/* Data & Compliance */}
          <div className="space-y-4 pt-6 border-t">
            <p className="text-sm text-primary">Data & Compliance</p>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Token/Feedback Retention (days)</Label>
                <Input type="number" defaultValue="365" />
              </div>

              <div className="space-y-2">
                <Label>Mask PII in Exports</Label>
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
