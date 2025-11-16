import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TokenType {
  id: string;
  name: string;
  color: string;
  priority: string;
  priorityLabel: string;
  estimatedTime: number;
  enabled: boolean;
  colorHex: string;
}

export default function TokenSettings() {
  const { toast } = useToast();
  const [tokenTypes, setTokenTypes] = useState<TokenType[]>([
    {
      id: "1",
      name: "Normal",
      color: "yellow",
      priority: "lowest",
      priorityLabel: "Priority 1",
      estimatedTime: 16,
      enabled: true,
      colorHex: "#FFC107",
    },
    {
      id: "2",
      name: "Senior Citizen",
      color: "green",
      priority: "medium",
      priorityLabel: "Priority 2",
      estimatedTime: 16,
      enabled: true,
      colorHex: "#4CAF50",
    },
    {
      id: "3",
      name: "VIP",
      color: "red",
      priority: "high",
      priorityLabel: "Priority 1",
      estimatedTime: 16,
      enabled: true,
      colorHex: "#F44336",
    },
  ]);

  const handleSaveChanges = () => {
    toast({
      title: "Changes Saved",
      description: "Token settings have been updated successfully.",
    });
  };

  const handleAddTokenType = () => {
    toast({
      title: "Add Token Type",
      description: "New token type form would open here.",
    });
  };

  const handleDeleteToken = (id: string) => {
    setTokenTypes(tokenTypes.filter((token) => token.id !== id));
    toast({
      title: "Token Deleted",
      description: "Token type has been removed.",
    });
  };

  const toggleToken = (id: string) => {
    setTokenTypes(
      tokenTypes.map((token) =>
        token.id === id ? { ...token, enabled: !token.enabled } : token
      )
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Token Settings</h1>
        <Button onClick={handleSaveChanges}>Save Changes</Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Token Type</h3>
            <Button onClick={handleAddTokenType}>
              <Plus className="w-4 h-4 mr-2" />
              Add Token Type
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {tokenTypes.map((token) => (
              <Card key={token.id}>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="w-10 h-10 rounded-full flex-shrink-0"
                        style={{ backgroundColor: token.colorHex }}
                      />
                      <Input
                        value={token.name}
                        onChange={(e) =>
                          setTokenTypes(
                            tokenTypes.map((t) =>
                              t.id === token.id ? { ...t, name: e.target.value } : t
                            )
                          )
                        }
                        className="flex-1"
                      />
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {token.priorityLabel}
                    </Badge>
                    <Switch
                      checked={token.enabled}
                      onCheckedChange={() => toggleToken(token.id)}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteToken(token.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Priority Level</Label>
                      <Select
                        value={token.priority}
                        onValueChange={(value) =>
                          setTokenTypes(
                            tokenTypes.map((t) =>
                              t.id === token.id ? { ...t, priority: value } : t
                            )
                          )
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="lowest">1- Lowest</SelectItem>
                          <SelectItem value="medium">1- Medium</SelectItem>
                          <SelectItem value="high">1- High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Estimated Time (min)</Label>
                      <Input
                        type="number"
                        value={token.estimatedTime}
                        onChange={(e) =>
                          setTokenTypes(
                            tokenTypes.map((t) =>
                              t.id === token.id
                                ? { ...t, estimatedTime: parseInt(e.target.value) }
                                : t
                            )
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Color</Label>
                    <div
                      className="w-full h-10 rounded-md border"
                      style={{ backgroundColor: token.colorHex }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
