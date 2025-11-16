import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Upload } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function DeveloperSettings() {
  const { toast } = useToast();
  
  const [webmasterEmail, setWebmasterEmail] = useState("");
  const [sendCopyWebmaster, setSendCopyWebmaster] = useState(false);
  const [developerEmail, setDeveloperEmail] = useState("");
  const [testMode, setTestMode] = useState(false);
  const [sendCopyDeveloper, setSendCopyDeveloper] = useState(false);
  const [firebaseProjectId, setFirebaseProjectId] = useState("assr-38c3f");
  const [configFile, setConfigFile] = useState<File | null>(null);
  const [testNotificationUser, setTestNotificationUser] = useState("User");
  const [deviceId, setDeviceId] = useState("");

  const handleSaveChanges = () => {
    toast({
      title: "Settings saved",
      description: "Developer settings have been updated successfully.",
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setConfigFile(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    toast({
      title: "File uploaded",
      description: "Config file has been uploaded successfully.",
    });
  };

  const handleSendNotification = () => {
    toast({
      title: "Test notification sent",
      description: "Test notification has been sent to the device.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Developer Settings</h1>
        <Button onClick={handleSaveChanges} className="bg-primary hover:bg-primary-hover">
          Save Changes
        </Button>
      </div>

      {/* Environment & Contacts */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Environment & Contacts</h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Webmaster Email</Label>
              <Input 
                value={webmasterEmail} 
                onChange={(e) => setWebmasterEmail(e.target.value)}
                placeholder="Webmaster Email"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="sendCopyWebmaster" 
                checked={sendCopyWebmaster}
                onCheckedChange={(checked) => setSendCopyWebmaster(checked as boolean)}
              />
              <label 
                htmlFor="sendCopyWebmaster"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Send copy to webmaster
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Developer */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Developer</h2>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Developer Email</Label>
              <Input 
                value={developerEmail} 
                onChange={(e) => setDeveloperEmail(e.target.value)}
                placeholder="Developer Email"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="testMode" 
                checked={testMode}
                onCheckedChange={(checked) => setTestMode(checked as boolean)}
              />
              <label 
                htmlFor="testMode"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Test mode
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="sendCopyDeveloper" 
                checked={sendCopyDeveloper}
                onCheckedChange={(checked) => setSendCopyDeveloper(checked as boolean)}
              />
              <label 
                htmlFor="sendCopyDeveloper"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Send copy to developer
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FCM Settings */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">FCM Settings</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Firebase/ Project ID</Label>
              <Input 
                value={firebaseProjectId} 
                onChange={(e) => setFirebaseProjectId(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Config File Upload</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input 
                    type="text" 
                    value={configFile ? configFile.name : ""}
                    placeholder="Choose file"
                    readOnly
                  />
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Upload className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button 
              onClick={handleUploadClick}
              className="bg-primary hover:bg-primary-hover"
            >
              Upload
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Send Test Notification */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Send Test Notification</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Send Test Notification</Label>
              <Select value={testNotificationUser} onValueChange={setTestNotificationUser}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="User">User</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="All">All</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Device ID</Label>
              <Input 
                value={deviceId} 
                onChange={(e) => setDeviceId(e.target.value)}
                placeholder="Device Id"
              />
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button 
              onClick={handleSendNotification}
              className="bg-primary hover:bg-primary-hover"
            >
              Send Notification
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
