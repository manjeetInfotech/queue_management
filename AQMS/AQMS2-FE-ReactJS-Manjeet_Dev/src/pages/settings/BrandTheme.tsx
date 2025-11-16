import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export default function BrandTheme() {
  const { toast } = useToast();
  const [primaryColorEnabled, setPrimaryColorEnabled] = useState(true);

  const handleSaveChanges = () => {
    toast({
      title: "Changes Saved",
      description: "Brand theme has been updated successfully.",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Brand Theme</h1>
        <Button onClick={handleSaveChanges}>Save Changes</Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          <h3 className="text-lg font-semibold">Brand Theme</h3>

          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label>Upload Logo</Label>
              <Input type="file" />
            </div>

            <div className="space-y-2">
              <Label>Favicon</Label>
              <Input type="file" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <Label>Primary Color</Label>
                <Switch checked={primaryColorEnabled} onCheckedChange={setPrimaryColorEnabled} />
              </div>
              <div className="flex items-center gap-2">
                <Input 
                  type="color" 
                  defaultValue="#FFC107" 
                  className="w-20 h-10 p-1 cursor-pointer"
                />
                <Button variant="outline" size="sm">Pick Color</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
