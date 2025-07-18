import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Save, Server, Database, Key, User, LogOut, Home } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import APIStatus from "@/components/APIStatus";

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

  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Load saved configurations
    const savedPterodactyl = localStorage.getItem("pterodactylConfig");
    const savedProxmox = localStorage.getItem("proxmoxConfig");
    const savedUser = localStorage.getItem("userSettings");
    
    if (savedPterodactyl) setPterodactylConfig(JSON.parse(savedPterodactyl));
    if (savedProxmox) setProxmoxConfig(JSON.parse(savedProxmox));
    if (savedUser) setUserSettings(JSON.parse(savedUser));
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
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pterodactyl">Pterodactyl</TabsTrigger>
          <TabsTrigger value="proxmox">Proxmox</TabsTrigger>
          <TabsTrigger value="user">User</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="pterodactyl">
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
        </TabsContent>

        <TabsContent value="proxmox">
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
        </TabsContent>

        <TabsContent value="user">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                User Settings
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

        <TabsContent value="system">
          <div className="space-y-6">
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