import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Code,
  Database,
  Globe,
  Shield,
  Settings,
  LogOut,
  Home,
  Plus,
  Play,
  Square,
  RotateCcw,
  Monitor,
  Activity,
  FileText,
  Server,
  AlertTriangle
} from "lucide-react";

const PHPPanel = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [phpApplications] = useState([
    {
      id: 1,
      name: "Laravel E-commerce",
      domain: "shop.example.com",
      phpVersion: "8.2",
      framework: "Laravel 10",
      status: "running",
      ssl: true,
      visitors: "2.4k",
      uptime: "99.9%",
      cpuUsage: 35,
      memoryUsage: 55,
      diskUsage: 65,
      lastUpdate: "2 hours ago"
    },
    {
      id: 2,
      name: "WordPress Blog",
      domain: "blog.mysite.com",
      phpVersion: "8.1", 
      framework: "WordPress 6.4",
      status: "running",
      ssl: true,
      visitors: "1.8k",
      uptime: "99.7%",
      cpuUsage: 20,
      memoryUsage: 40,
      diskUsage: 45,
      lastUpdate: "5 hours ago"
    },
    {
      id: 3,
      name: "Symfony API",
      domain: "api.example.com",
      phpVersion: "8.3",
      framework: "Symfony 6.4",
      status: "maintenance",
      ssl: true,
      visitors: "892",
      uptime: "95.2%",
      cpuUsage: 0,
      memoryUsage: 0,
      diskUsage: 30,
      lastUpdate: "1 day ago"
    },
    {
      id: 4,
      name: "Custom PHP App",
      domain: "app.dev.com",
      phpVersion: "8.2",
      framework: "Custom",
      status: "stopped",
      ssl: false,
      visitors: "156",
      uptime: "89.1%",
      cpuUsage: 0,
      memoryUsage: 0,
      diskUsage: 20,
      lastUpdate: "3 days ago"
    }
  ]);

  const [systemStats] = useState({
    totalApps: 4,
    runningApps: 2,
    totalDatabases: 6,
    activeDatabases: 4,
    totalDomains: 8,
    sslCertificates: 6,
    diskUsageTotal: 45,
    memoryUsageTotal: 32,
    cpuUsageTotal: 18
  });

  const [recentActivity] = useState([
    {
      id: 1,
      action: "SSL certificate renewed",
      target: "shop.example.com",
      timestamp: "10 minutes ago",
      type: "success"
    },
    {
      id: 2,
      action: "PHP version updated",
      target: "Symfony API",
      timestamp: "2 hours ago", 
      type: "info"
    },
    {
      id: 3,
      action: "Backup completed",
      target: "WordPress Blog",
      timestamp: "6 hours ago",
      type: "success"
    },
    {
      id: 4,
      action: "High CPU usage detected",
      target: "Laravel E-commerce",
      timestamp: "1 day ago",
      type: "warning"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running":
        return "bg-success text-success-foreground";
      case "maintenance":
        return "bg-warning text-warning-foreground";
      case "stopped":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "success":
        return <Shield className="w-4 h-4 text-success" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case "info":
        return <Activity className="w-4 h-4 text-info" />;
      default:
        return <FileText className="w-4 h-4" />;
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

  const handleAppAction = (appName: string, action: string) => {
    toast({
      title: `Application ${action}`,
      description: `${appName} is being ${action.toLowerCase()}...`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="border-b bg-card">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold">PHP Control Panel</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link to="/">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/panel">
                <Server className="w-4 h-4 mr-2" />
                Game Servers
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
            PHP Applications
          </h1>
          <p className="text-muted-foreground">
            Manage your PHP websites, APIs, and web applications
          </p>
        </div>

        {/* System Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Apps</p>
                  <p className="text-2xl font-bold">{systemStats.totalApps}</p>
                </div>
                <Code className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {systemStats.runningApps} running
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Databases</p>
                  <p className="text-2xl font-bold">{systemStats.totalDatabases}</p>
                </div>
                <Database className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {systemStats.activeDatabases} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Domains</p>
                  <p className="text-2xl font-bold">{systemStats.totalDomains}</p>
                </div>
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {systemStats.sslCertificates} with SSL
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">CPU Usage</p>
                  <p className="text-2xl font-bold">{systemStats.cpuUsageTotal}%</p>
                </div>
                <Monitor className="w-8 h-8 text-primary" />
              </div>
              <Progress value={systemStats.cpuUsageTotal} className="h-2 mt-2" />
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-card">
            <TabsTrigger value="applications" className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              PHP Applications
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Recent Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="applications" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-foreground">Applications</h2>
              <Button className="bg-gradient-primary hover:scale-105 transition-transform">
                <Plus className="h-4 w-4 mr-2" />
                Deploy New App
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
              {phpApplications.map((app) => (
                <Card key={app.id} className="bg-card/50 border-border hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{app.name}</CardTitle>
                      <Badge className={getStatusColor(app.status)}>
                        {app.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Globe className="h-4 w-4" />
                      {app.domain}
                      {app.ssl && <Shield className="h-4 w-4 text-success" />}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {app.framework} • PHP {app.phpVersion}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Visitors</span>
                        <p className="font-medium">{app.visitors}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Uptime</span>
                        <p className="font-medium">{app.uptime}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>CPU</span>
                        <span>{app.cpuUsage}%</span>
                      </div>
                      <Progress value={app.cpuUsage} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Memory</span>
                        <span>{app.memoryUsage}%</span>
                      </div>
                      <Progress value={app.memoryUsage} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Disk</span>
                        <span>{app.diskUsage}%</span>
                      </div>
                      <Progress value={app.diskUsage} className="h-2" />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleAppAction(app.name, "Start")}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleAppAction(app.name, "Stop")}
                      >
                        <Square className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleAppAction(app.name, "Restart")}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Last updated: {app.lastUpdate}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.target}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PHPPanel;