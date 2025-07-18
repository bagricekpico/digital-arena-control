import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, AlertCircle, CheckCircle, XCircle } from "lucide-react";

interface APIStatusProps {
  name: string;
  url: string;
  type: "pterodactyl" | "proxmox";
}

const APIStatus = ({ name, url, type }: APIStatusProps) => {
  const [status, setStatus] = useState<"checking" | "online" | "offline">("checking");
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const checkStatus = async () => {
    setStatus("checking");
    try {
      // In a real implementation, you would make actual API calls here
      // For demo purposes, we'll simulate the check
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate success/failure based on URL configuration
      const savedConfig = localStorage.getItem(`${type}Config`);
      if (savedConfig) {
        const config = JSON.parse(savedConfig);
        setStatus(config.url && config.url.length > 0 ? "online" : "offline");
      } else {
        setStatus("offline");
      }
    } catch (error) {
      setStatus("offline");
    }
    setLastChecked(new Date());
  };

  useEffect(() => {
    checkStatus();
  }, []);

  const getStatusIcon = () => {
    switch (status) {
      case "checking":
        return <RefreshCw className="w-4 h-4 animate-spin" />;
      case "online":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "offline":
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case "checking":
        return <Badge variant="secondary">Checking...</Badge>;
      case "online":
        return <Badge className="bg-green-500">Online</Badge>;
      case "offline":
        return <Badge variant="destructive">Offline</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span className="flex items-center gap-2">
            {getStatusIcon()}
            {name}
          </span>
          {getStatusBadge()}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>URL: {url || "Not configured"}</p>
          {lastChecked && (
            <p>Last checked: {lastChecked.toLocaleTimeString()}</p>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={checkStatus}
          disabled={status === "checking"}
          className="mt-3"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${status === "checking" ? "animate-spin" : ""}`} />
          Check Status
        </Button>
      </CardContent>
    </Card>
  );
};

export default APIStatus;