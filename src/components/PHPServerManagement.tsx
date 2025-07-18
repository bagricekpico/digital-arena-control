import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { 
  Code, 
  Database, 
  FolderOpen, 
  Shield, 
  Globe, 
  Play, 
  Square, 
  RotateCcw,
  Download,
  Upload,
  FileText,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Edit,
  Monitor,
  Activity
} from "lucide-react";

const PHPServerManagement = () => {
  const { toast } = useToast();
  
  const [phpServers] = useState([
    {
      id: 1,
      name: "Laravel Production",
      domain: "myapp.com",
      phpVersion: "8.2",
      status: "running",
      ssl: true,
      databases: 2,
      diskUsage: 65,
      memoryUsage: 45,
      cpuUsage: 25
    },
    {
      id: 2,
      name: "WordPress Site",
      domain: "blog.example.com", 
      phpVersion: "8.1",
      status: "running",
      ssl: true,
      databases: 1,
      diskUsage: 40,
      memoryUsage: 30,
      cpuUsage: 15
    },
    {
      id: 3,
      name: "Dev Environment",
      domain: "dev.myapp.com",
      phpVersion: "8.3",
      status: "stopped",
      ssl: false,
      databases: 1,
      diskUsage: 20,
      memoryUsage: 0,
      cpuUsage: 0
    }
  ]);

  const [phpExtensions] = useState([
    { name: "curl", enabled: true, required: true },
    { name: "gd", enabled: true, required: false },
    { name: "json", enabled: true, required: true },
    { name: "mbstring", enabled: true, required: true },
    { name: "mysql", enabled: true, required: false },
    { name: "xml", enabled: true, required: true },
    { name: "zip", enabled: false, required: false },
    { name: "redis", enabled: true, required: false },
    { name: "imagick", enabled: false, required: false },
    { name: "opcache", enabled: true, required: false }
  ]);

  const [databases] = useState([
    {
      id: 1,
      name: "laravel_prod",
      type: "MySQL",
      size: "245 MB",
      host: "localhost",
      status: "active"
    },
    {
      id: 2,
      name: "wordpress_db",
      type: "MySQL", 
      size: "89 MB",
      host: "localhost",
      status: "active"
    },
    {
      id: 3,
      name: "dev_database",
      type: "PostgreSQL",
      size: "12 MB", 
      host: "localhost",
      status: "inactive"
    }
  ]);

  const [phpConfig, setPhpConfig] = useState({
    maxExecutionTime: "300",
    maxInputTime: "300",
    memoryLimit: "512M",
    postMaxSize: "64M",
    uploadMaxFilesize: "64M",
    maxFileUploads: "20",
    displayErrors: false,
    logErrors: true,
    errorReporting: "E_ALL & ~E_DEPRECATED & ~E_STRICT"
  });

  const handleServerAction = (serverName: string, action: string) => {
    toast({
      title: `Server ${action}`,
      description: `${serverName} is being ${action.toLowerCase()}...`,
    });
  };

  const handleExtensionToggle = (extensionName: string) => {
    toast({
      title: "Extension Updated",
      description: `PHP extension ${extensionName} has been toggled.`,
    });
  };

  const savePhpConfig = () => {
    toast({
      title: "PHP Configuration Saved",
      description: "PHP settings have been updated successfully.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running":
      case "active":
        return "bg-success text-success-foreground";
      case "stopped":
      case "inactive":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">PHP Server Management</h2>
          <p className="text-muted-foreground">Manage PHP applications, configurations, and resources</p>
        </div>
        <Button className="bg-gradient-primary hover:scale-105 transition-transform">
          <Plus className="w-4 h-4 mr-2" />
          New PHP Server
        </Button>
      </div>

      <Tabs defaultValue="servers" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="servers">Servers</TabsTrigger>
          <TabsTrigger value="php-config">PHP Config</TabsTrigger>
          <TabsTrigger value="extensions">Extensions</TabsTrigger>
          <TabsTrigger value="databases">Databases</TabsTrigger>
          <TabsTrigger value="files">File Manager</TabsTrigger>
          <TabsTrigger value="ssl">SSL/Domains</TabsTrigger>
        </TabsList>

        <TabsContent value="servers">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {phpServers.map((server) => (
              <Card key={server.id} className="bg-card/50 border-border hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{server.name}</CardTitle>
                    <Badge className={getStatusColor(server.status)}>
                      {server.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Globe className="h-4 w-4" />
                    {server.domain}
                    {server.ssl && <Shield className="h-4 w-4 text-success" />}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    PHP {server.phpVersion} • {server.databases} databases
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>CPU Usage</span>
                      <span>{server.cpuUsage}%</span>
                    </div>
                    <Progress value={server.cpuUsage} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Memory</span>
                      <span>{server.memoryUsage}%</span>
                    </div>
                    <Progress value={server.memoryUsage} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Disk Usage</span>
                      <span>{server.diskUsage}%</span>
                    </div>
                    <Progress value={server.diskUsage} className="h-2" />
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
                      <Monitor className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="php-config">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                PHP Configuration
              </CardTitle>
              <CardDescription>
                Manage PHP settings and performance parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="max-execution-time">Max Execution Time (seconds)</Label>
                  <Input
                    id="max-execution-time"
                    value={phpConfig.maxExecutionTime}
                    onChange={(e) => setPhpConfig({...phpConfig, maxExecutionTime: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="memory-limit">Memory Limit</Label>
                  <Input
                    id="memory-limit"
                    value={phpConfig.memoryLimit}
                    onChange={(e) => setPhpConfig({...phpConfig, memoryLimit: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="post-max-size">POST Max Size</Label>
                  <Input
                    id="post-max-size"
                    value={phpConfig.postMaxSize}
                    onChange={(e) => setPhpConfig({...phpConfig, postMaxSize: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="upload-max-filesize">Upload Max Filesize</Label>
                  <Input
                    id="upload-max-filesize"
                    value={phpConfig.uploadMaxFilesize}
                    onChange={(e) => setPhpConfig({...phpConfig, uploadMaxFilesize: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="display-errors">Display Errors</Label>
                <Switch
                  id="display-errors"
                  checked={phpConfig.displayErrors}
                  onCheckedChange={(checked) => setPhpConfig({...phpConfig, displayErrors: checked})}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="log-errors">Log Errors</Label>
                <Switch
                  id="log-errors"
                  checked={phpConfig.logErrors}
                  onCheckedChange={(checked) => setPhpConfig({...phpConfig, logErrors: checked})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="error-reporting">Error Reporting</Label>
                <Textarea
                  id="error-reporting"
                  value={phpConfig.errorReporting}
                  onChange={(e) => setPhpConfig({...phpConfig, errorReporting: e.target.value})}
                  rows={2}
                />
              </div>

              <Button onClick={savePhpConfig}>
                <Settings className="w-4 h-4 mr-2" />
                Save Configuration
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="extensions">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                PHP Extensions
              </CardTitle>
              <CardDescription>
                Manage installed PHP extensions and modules
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {phpExtensions.map((extension) => (
                  <div key={extension.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        {extension.enabled ? (
                          <CheckCircle className="w-4 h-4 text-success" />
                        ) : (
                          <XCircle className="w-4 h-4 text-muted-foreground" />
                        )}
                        <span className="font-medium">{extension.name}</span>
                      </div>
                      {extension.required && (
                        <Badge variant="outline" className="text-xs">
                          Required
                        </Badge>
                      )}
                    </div>
                    <Switch
                      checked={extension.enabled}
                      onCheckedChange={() => handleExtensionToggle(extension.name)}
                      disabled={extension.required}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="databases">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    Database Management
                  </CardTitle>
                  <CardDescription>
                    Manage MySQL and PostgreSQL databases
                  </CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Database
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {databases.map((db) => (
                    <TableRow key={db.id}>
                      <TableCell className="font-medium">{db.name}</TableCell>
                      <TableCell>{db.type}</TableCell>
                      <TableCell>{db.size}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(db.status)}>
                          {db.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="files">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderOpen className="w-5 h-5" />
                File Manager
              </CardTitle>
              <CardDescription>
                Browse and manage server files
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Folder
                </Button>
                <Button variant="outline" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  New File
                </Button>
              </div>
              
              <ScrollArea className="h-[300px] border rounded-lg">
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 p-2 hover:bg-muted rounded">
                    <FolderOpen className="w-4 h-4 text-primary" />
                    <span>public_html</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-muted rounded ml-4">
                    <FileText className="w-4 h-4" />
                    <span>index.php</span>
                    <span className="text-xs text-muted-foreground ml-auto">2.5 KB</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-muted rounded ml-4">
                    <FolderOpen className="w-4 h-4 text-primary" />
                    <span>assets</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-muted rounded ml-4">
                    <FileText className="w-4 h-4" />
                    <span>.htaccess</span>
                    <span className="text-xs text-muted-foreground ml-auto">1.2 KB</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-muted rounded">
                    <FolderOpen className="w-4 h-4 text-primary" />
                    <span>logs</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 hover:bg-muted rounded">
                    <FileText className="w-4 h-4" />
                    <span>composer.json</span>
                    <span className="text-xs text-muted-foreground ml-auto">4.1 KB</span>
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ssl">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  SSL Certificates
                </CardTitle>
                <CardDescription>
                  Manage SSL certificates and domains
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">myapp.com</div>
                      <div className="text-sm text-muted-foreground">Let's Encrypt</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-success text-success-foreground">Valid</Badge>
                      <span className="text-sm text-muted-foreground">Expires: Dec 15, 2024</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">dev.myapp.com</div>
                      <div className="text-sm text-muted-foreground">Self-signed</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-warning text-warning-foreground">Warning</Badge>
                      <span className="text-sm text-muted-foreground">Self-signed</span>
                    </div>
                  </div>
                </div>
                
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Generate SSL Certificate
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Domain Management
                </CardTitle>
                <CardDescription>
                  Configure domains and subdomains
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="domain">Domain Name</Label>
                    <Input id="domain" placeholder="example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="document-root">Document Root</Label>
                    <Input id="document-root" placeholder="/public_html" />
                  </div>
                </div>
                
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Domain
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PHPServerManagement;