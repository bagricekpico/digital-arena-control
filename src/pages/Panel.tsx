import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, 
  Square, 
  RotateCcw, 
  Settings, 
  Server, 
  Users, 
  Activity,
  HardDrive,
  Cpu,
  MemoryStick,
  Network,
  Power,
  PowerOff,
  Pause,
  MoreVertical,
  Database,
  Monitor,
  LogOut,
  Home,
  Plus,
  Terminal
} from "lucide-react";

const Panel = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeServers] = useState([
    {
      id: 1,
      name: "Minecraft Survival",
      type: "minecraft",
      status: "online",
      players: "12/50",
      cpu: 45,
      ram: 67,
      uptime: "2d 14h"
    },
    {
      id: 2,
      name: "Rust PvP Server",
      type: "rust",
      status: "online",
      players: "89/100",
      cpu: 78,
      ram: 85,
      uptime: "5d 8h"
    },
    {
      id: 3,
      name: "CS2 Competitive",
      type: "cs2",
      status: "starting",
      players: "0/32",
      cpu: 12,
      ram: 23,
      uptime: "0h"
    }
  ]);

  const [vpsInstances] = useState([
    {
      id: 1,
      name: "Web Server 01",
      os: "Ubuntu 22.04",
      status: "running",
      cpu: 25,
      ram: 40,
      disk: 65,
      ip: "192.168.1.100"
    },
    {
      id: 2,
      name: "Database Server",
      os: "Debian 12",
      status: "running",
      cpu: 55,
      ram: 78,
      disk: 45,
      ip: "192.168.1.101"
    },
    {
      id: 3,
      name: "Dev Environment",
      os: "CentOS 9",
      status: "stopped",
      cpu: 0,
      ram: 0,
      disk: 30,
      ip: "192.168.1.102"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
      case "running":
        return "bg-success text-success-foreground";
      case "starting":
        return "bg-warning text-warning-foreground";
      case "offline":
      case "stopped":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userEmail");
    toast({
      title: "Logged out",
      description: "You have been signed out successfully.",
    });
    navigate("/login");
  };

  const handleServerAction = (serverName: string, action: string) => {
    toast({
      title: `Server ${action}`,
      description: `${serverName} is being ${action.toLowerCase()}...`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="border-b bg-card">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Control Panel</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link to="/">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/settings">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Link>
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>
      
      <div className="container mx-auto px-4 pt-20 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Control Panel
          </h1>
          <p className="text-muted-foreground">
            Manage your game servers and VPS instances
          </p>
        </div>

        <Tabs defaultValue="gameservers" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-card">
            <TabsTrigger value="gameservers" className="flex items-center gap-2">
              <Server className="h-4 w-4" />
              Game Servers
            </TabsTrigger>
            <TabsTrigger value="vps" className="flex items-center gap-2">
              <Monitor className="h-4 w-4" />
              VPS Management
            </TabsTrigger>
          </TabsList>

          {/* Game Servers Tab */}
          <TabsContent value="gameservers" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-foreground">Game Servers</h2>
              <Button className="bg-gradient-primary hover:scale-105 transition-transform">
                <Plus className="h-4 w-4 mr-2" />
                Create Server
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeServers.map((server) => (
                <Card key={server.id} className="bg-card/50 border-border hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{server.name}</CardTitle>
                      <Badge className={getStatusColor(server.status)}>
                        {server.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground capitalize">
                      {server.type} • {server.uptime}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Players
                      </span>
                      <span className="font-medium">{server.players}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <Cpu className="h-4 w-4" />
                          CPU
                        </span>
                        <span>{server.cpu}%</span>
                      </div>
                      <Progress value={server.cpu} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <MemoryStick className="h-4 w-4" />
                          RAM
                        </span>
                        <span>{server.ram}%</span>
                      </div>
                      <Progress value={server.ram} className="h-2" />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleServerAction(server.name, "Start")}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleServerAction(server.name, "Stop")}
                      >
                        <Square className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleServerAction(server.name, "Restart")}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Terminal className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* VPS Management Tab */}
          <TabsContent value="vps" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-foreground">VPS Instances</h2>
              <Button className="bg-gradient-primary hover:scale-105 transition-transform">
                <Plus className="h-4 w-4 mr-2" />
                Deploy VPS
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {vpsInstances.map((vps) => (
                <Card key={vps.id} className="bg-card/50 border-border hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{vps.name}</CardTitle>
                      <Badge className={getStatusColor(vps.status)}>
                        {vps.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {vps.os} • {vps.ip}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <Cpu className="h-4 w-4" />
                          CPU
                        </span>
                        <span>{vps.cpu}%</span>
                      </div>
                      <Progress value={vps.cpu} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <MemoryStick className="h-4 w-4" />
                          RAM
                        </span>
                        <span>{vps.ram}%</span>
                      </div>
                      <Progress value={vps.ram} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <HardDrive className="h-4 w-4" />
                          Disk
                        </span>
                        <span>{vps.disk}%</span>
                      </div>
                      <Progress value={vps.disk} className="h-2" />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleServerAction(vps.name, "Start")}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleServerAction(vps.name, "Stop")}
                      >
                        <Square className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleServerAction(vps.name, "Restart")}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Panel;