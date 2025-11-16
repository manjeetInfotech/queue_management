import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ApplicationSettings() {
  const { toast } = useToast();
  
  const [adminUrl, setAdminUrl] = useState("http://kurtis.net");
  const [applicationUrl, setApplicationUrl] = useState("https://gina.net");
  const [apiBaseUrl, setApiBaseUrl] = useState("https://boris.com");
  const [companyUrl, setCompanyUrl] = useState("https://earnest.com");
  const [supervisorUrl, setSupervisorUrl] = useState("https://emil.com");
  const [workerReportUrl, setWorkerReportUrl] = useState("https://percival.net");
  const [userImageUrl, setUserImageUrl] = useState("https://denis.org");
  const [workerDocUrl, setWorkerDocUrl] = useState("http://cathryn.name");
  const [theme, setTheme] = useState("Dark");
  const [ratingScale, setRatingScale] = useState("1 to 5");
  const [autoSummaryEmail, setAutoSummaryEmail] = useState("Weekly");
  const [facebookUrl, setFacebookUrl] = useState("http://dexter.com");
  const [twitterUrl, setTwitterUrl] = useState("http://asha.net");
  const [youtubeUrl, setYoutubeUrl] = useState("http://broderick.com");
  const [instagramUrl, setInstagramUrl] = useState("");

  const handleSaveChanges = () => {
    toast({
      title: "Settings saved",
      description: "Application settings have been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Application Settings</h1>
        <Button onClick={handleSaveChanges} className="bg-primary hover:bg-primary-hover">
          Save Changes
        </Button>
      </div>

      {/* Application URLs */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Application URLs</h2>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Admin URL</Label>
              <Input value={adminUrl} onChange={(e) => setAdminUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Application URL</Label>
              <Input value={applicationUrl} onChange={(e) => setApplicationUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>API Base URL</Label>
              <Input value={apiBaseUrl} onChange={(e) => setApiBaseUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Company URL</Label>
              <Input value={companyUrl} onChange={(e) => setCompanyUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Supervisor URL</Label>
              <Input value={supervisorUrl} onChange={(e) => setSupervisorUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Worker Report Images URL</Label>
              <Input value={workerReportUrl} onChange={(e) => setWorkerReportUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>User Image URL</Label>
              <Input value={userImageUrl} onChange={(e) => setUserImageUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Worker Document Images URL</Label>
              <Input value={workerDocUrl} onChange={(e) => setWorkerDocUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Theme</Label>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dark">Dark</SelectItem>
                  <SelectItem value="Light">Light</SelectItem>
                  <SelectItem value="Auto">Auto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feedback & Reporting */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Feedback & Reporting</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Rating Scale</Label>
              <Input value={ratingScale} onChange={(e) => setRatingScale(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Auto Summary Email</Label>
              <Select value={autoSummaryEmail} onValueChange={setAutoSummaryEmail}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Important URLs */}
      <Card>
        <CardContent className="pt-6 space-y-6">
          <h2 className="text-xl font-semibold">Social Media URLs</h2>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Facebook URL</Label>
              <Input value={facebookUrl} onChange={(e) => setFacebookUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Twitter URL</Label>
              <Input value={twitterUrl} onChange={(e) => setTwitterUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Youtube URL</Label>
              <Input value={youtubeUrl} onChange={(e) => setYoutubeUrl(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Instagram URL</Label>
              <Input 
                value={instagramUrl} 
                onChange={(e) => setInstagramUrl(e.target.value)}
                placeholder="Enter Instagram URL"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
