import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Save, Server, Database, Key, User, LogOut, Home, Mail, Shield, Users, Bell, Code } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import APIStatus from "@/components/APIStatus";
import TwoFactorSetup from "@/components/TwoFactorSetup";
import UserManagement from "@/components/UserManagement";
import NotificationSystem from "@/components/NotificationSystem";
import PHPServerManagement from "@/components/PHPServerManagement";

const Settings = () => {
  const [pterodactylConfig, setPterodactylConfig] = useState({
    url: "",
    apiKey: "",
    description: ""
  });
  
  const [proxmoxConfig, setProxmoxConfig] = useState({
    url: "",
    username: "",
    password: "",
    description: ""
  });

  const [userSettings, setUserSettings] = useState({
    email: "",
    name: "",
    theme: "dark"
  });

  const [smtpSettings, setSmtpSettings] = useState({
    host: "",
    port: "587",
    username: "",
    password: "",
    encryption: "tls",
    enabled: false
  });

  const [show2FA, setShow2FA] = useState(false);

  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Load saved configurations
    const savedPterodactyl = localStorage.getItem("pterodactylConfig");
    const savedProxmox = localStorage.getItem("proxmoxConfig");
    const savedUser = localStorage.getItem("userSettings");
    const savedSmtp = localStorage.getItem("smtpSettings");
    
    if (savedPterodactyl) setPterodactylConfig(JSON.parse(savedPterodactyl));
    if (savedProxmox) setProxmoxConfig(JSON.parse(savedProxmox));
    if (savedUser) setUserSettings(JSON.parse(savedUser));
    if (savedSmtp) setSmtpSettings(JSON.parse(savedSmtp));
  }, []);

  const savePterodactylConfig = () => {
    localStorage.setItem("pterodactylConfig", JSON.stringify(pterodactylConfig));
    toast({
      title: "Pterodactyl configuration saved",
      description: "Your API settings have been updated.",
    });
  };

  const saveProxmoxConfig = () => {
    localStorage.setItem("proxmoxConfig", JSON.stringify(proxmoxConfig));
    toast({
      title: "Proxmox configuration saved",
      description: "Your API settings have been updated.",
    });
  };

  const saveUserSettings = () => {
    localStorage.setItem("userSettings", JSON.stringify(userSettings));
    toast({
      title: "User settings saved",
      description: "Your profile has been updated.",
    });
  };

  const saveSmtpSettings = () => {
    localStorage.setItem("smtpSettings", JSON.stringify(smtpSettings));
    toast({
      title: "SMTP settings saved",
      description: "Email configuration has been updated.",
    });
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

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Configure your panel and API connections</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/panel">
              <Database className="w-4 h-4 mr-2" />
              Panel
            </Link>
          </Button>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <Tabs defaultValue="pterodactyl" className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="pterodactyl">APIs</TabsTrigger>
          <TabsTrigger value="user">Profile</TabsTrigger>
          <TabsTrigger value="php">PHP Servers</TabsTrigger>
          <TabsTrigger value="smtp">SMTP</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="pterodactyl">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="w-5 h-5" />
                  Pterodactyl Configuration
                </CardTitle>
                <CardDescription>
                  Configure your Pterodactyl panel API connection for game server management
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ptero-url">Panel URL</Label>
                  <Input
                    id="ptero-url"
                    placeholder="https://panel.example.com"
                    value={pterodactylConfig.url}
                    onChange={(e) => setPterodactylConfig({...pterodactylConfig, url: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ptero-key">API Key</Label>
                  <Input
                    id="ptero-key"
                    type="password"
                    placeholder="ptlc_..."
                    value={pterodactylConfig.apiKey}
                    onChange={(e) => setPterodactylConfig({...pterodactylConfig, apiKey: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ptero-desc">Description (Optional)</Label>
                  <Textarea
                    id="ptero-desc"
                    placeholder="Main game server panel"
                    value={pterodactylConfig.description}
                    onChange={(e) => setPterodactylConfig({...pterodactylConfig, description: e.target.value})}
                  />
                </div>
                <Button onClick={savePterodactylConfig}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Configuration
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  Proxmox Configuration
                </CardTitle>
                <CardDescription>
                  Configure your Proxmox VE API connection for VPS management
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pve-url">Proxmox URL</Label>
                  <Input
                    id="pve-url"
                    placeholder="https://pve.example.com:8006"
                    value={proxmoxConfig.url}
                    onChange={(e) => setProxmoxConfig({...proxmoxConfig, url: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pve-user">Username</Label>
                  <Input
                    id="pve-user"
                    placeholder="root@pam"
                    value={proxmoxConfig.username}
                    onChange={(e) => setProxmoxConfig({...proxmoxConfig, username: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pve-pass">Password/Token</Label>
                  <Input
                    id="pve-pass"
                    type="password"
                    placeholder="Enter password or API token"
                    value={proxmoxConfig.password}
                    onChange={(e) => setProxmoxConfig({...proxmoxConfig, password: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pve-desc">Description (Optional)</Label>
                  <Textarea
                    id="pve-desc"
                    placeholder="Main virtualization server"
                    value={proxmoxConfig.description}
                    onChange={(e) => setProxmoxConfig({...proxmoxConfig, description: e.target.value})}
                  />
                </div>
                <Button onClick={saveProxmoxConfig}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Configuration
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="w-5 h-5" />
                  API Status
                </CardTitle>
                <CardDescription>
                  Monitor your API connections
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <APIStatus 
                    name="Pterodactyl Panel" 
                    url={pterodactylConfig.url}
                    type="pterodactyl"
                  />
                  <APIStatus 
                    name="Proxmox VE" 
                    url={proxmoxConfig.url}
                    type="proxmox"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="user">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Profile Settings
              </CardTitle>
              <CardDescription>
                Manage your profile and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="user-email">Email</Label>
                <Input
                  id="user-email"
                  type="email"
                  value={userSettings.email}
                  onChange={(e) => setUserSettings({...userSettings, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="user-name">Display Name</Label>
                <Input
                  id="user-name"
                  value={userSettings.name}
                  onChange={(e) => setUserSettings({...userSettings, name: e.target.value})}
                />
              </div>
              <Button onClick={saveUserSettings}>
                <Save className="w-4 h-4 mr-2" />
                Save Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="php">
          <PHPServerManagement />
        </TabsContent>

        <TabsContent value="smtp">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                SMTP Configuration
              </CardTitle>
              <CardDescription>
                Configure email settings for notifications and alerts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="smtp-enabled">Enable SMTP</Label>
                <Switch
                  id="smtp-enabled"
                  checked={smtpSettings.enabled}
                  onCheckedChange={(checked) => setSmtpSettings({...smtpSettings, enabled: checked})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="smtp-host">SMTP Host</Label>
                  <Input
                    id="smtp-host"
                    placeholder="smtp.gmail.com"
                    value={smtpSettings.host}
                    onChange={(e) => setSmtpSettings({...smtpSettings, host: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtp-port">Port</Label>
                  <Input
                    id="smtp-port"
                    placeholder="587"
                    value={smtpSettings.port}
                    onChange={(e) => setSmtpSettings({...smtpSettings, port: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="smtp-username">Username</Label>
                <Input
                  id="smtp-username"
                  placeholder="your-email@example.com"
                  value={smtpSettings.username}
                  onChange={(e) => setSmtpSettings({...smtpSettings, username: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="smtp-password">Password</Label>
                <Input
                  id="smtp-password"
                  type="password"
                  placeholder="App password or regular password"
                  value={smtpSettings.password}
                  onChange={(e) => setSmtpSettings({...smtpSettings, password: e.target.value})}
                />
              </div>
              
              <Button onClick={saveSmtpSettings}>
                <Save className="w-4 h-4 mr-2" />
                Save SMTP Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <div className="space-y-6">
            <TwoFactorSetup
              onComplete={() => setShow2FA(false)}
              onCancel={() => setShow2FA(false)}
            />
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security Settings
                </CardTitle>
                <CardDescription>
                  Additional security configurations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg space-y-2">
                  <h3 className="font-semibold">Session Timeout</h3>
                  <p className="text-sm text-muted-foreground">
                    Automatically log out after 24 hours of inactivity
                  </p>
                </div>
                <div className="p-4 border rounded-lg space-y-2">
                  <h3 className="font-semibold">API Rate Limiting</h3>
                  <p className="text-sm text-muted-foreground">
                    Protect against API abuse with rate limiting
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users">
          <UserManagement />
        </TabsContent>

        <TabsContent value="system">
          <div className="space-y-6">
            <NotificationSystem />
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="w-5 h-5" />
                  System Information
                </CardTitle>
                <CardDescription>
                  Panel information and deployment details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold">Panel Version</h3>
                    <p className="text-muted-foreground">v1.0.0</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold">Environment</h3>
                    <p className="text-muted-foreground">Self-hosted</p>
                  </div>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-2">Deployment Notes</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Clone this project to your server</li>
                    <li>• Configure your API endpoints in the settings</li>
                    <li>• Add SSL certificates for production use</li>
                    <li>• Set up a reverse proxy (nginx/apache)</li>
                    <li>• Update API integration code for your backend</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;