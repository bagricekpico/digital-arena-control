import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Gamepad2, 
  Monitor, 
  Shield, 
  Zap, 
  Users, 
  BarChart3,
  Settings,
  Clock,
  Globe,
  HardDrive,
  Cpu,
  Activity
} from "lucide-react";

const FeaturesSection = () => {
  const gameFeatures = [
    {
      icon: Gamepad2,
      title: "Pterodactyl Integration",
      description: "Full API integration with custom design layer and automation tools",
      highlights: ["One-click deployment", "Real-time monitoring", "Auto-backups"]
    },
    {
      icon: Activity,
      title: "Live Performance",
      description: "Real-time CPU/RAM/Storage monitoring with player count tracking",
      highlights: ["TPS monitoring", "Player analytics", "Resource alerts"]
    },
    {
      icon: Settings,
      title: "Advanced Management",
      description: "File browser, console access, and mod/plugin installer",
      highlights: ["Web terminal", "File editing", "Plugin marketplace"]
    }
  ];

  const vpsFeatures = [
    {
      icon: Monitor,
      title: "Proxmox Integration", 
      description: "Direct API connection for full virtualization control",
      highlights: ["VM management", "Template library", "Resource allocation"]
    },
    {
      icon: HardDrive,
      title: "Backup & Recovery",
      description: "Automated snapshots with scheduling and recovery tools",
      highlights: ["Scheduled backups", "Instant snapshots", "Auto-recovery"]
    },
    {
      icon: Globe,
      title: "Network Management",
      description: "IPv4/IPv6 management with firewall rules and DNS integration",
      highlights: ["IP management", "Firewall rules", "Cloudflare API"]
    }
  ];

  const adminFeatures = [
    {
      icon: Users,
      title: "User Management",
      description: "Complete user control with permissions and analytics",
      highlights: ["Role-based access", "Usage analytics", "Activity logs"]
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Deep insights into server performance and user behavior",
      highlights: ["Resource tracking", "Uptime monitoring", "Usage reports"]
    },
    {
      icon: Shield,
      title: "Security First",
      description: "CSRF protection, 2FA, IP logging, and session management",
      highlights: ["JWT tokens", "IP restrictions", "Audit trails"]
    }
  ];

  const FeatureCard = ({ feature, gradient }: { feature: any, gradient: string }) => (
    <Card className="group bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} group-hover:scale-110 transition-transform duration-300`}>
              <feature.icon className="h-6 w-6 text-white" />
            </div>
            <Badge variant="secondary" className="text-xs">Pro</Badge>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
              {feature.title}
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              {feature.description}
            </p>
          </div>

          <div className="space-y-2">
            {feature.highlights.map((highlight: string, idx: number) => (
              <div key={idx} className="flex items-center text-sm">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                <span className="text-muted-foreground">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
            <Zap className="h-3 w-3 mr-1" />
            Powerful Features
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need to 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Dominate</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From game server management to VPS control, our platform provides all the tools 
            you need to run a successful hosting business.
          </p>
        </div>

        {/* Game Hosting Features */}
        <div className="mb-20">
          <div className="flex items-center mb-8">
            <Gamepad2 className="h-8 w-8 text-primary mr-3" />
            <h3 className="text-2xl font-bold">Game Hosting Module</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameFeatures.map((feature, idx) => (
              <FeatureCard 
                key={idx} 
                feature={feature} 
                gradient="from-primary to-electric"
              />
            ))}
          </div>
        </div>

        {/* VPS Management Features */}
        <div className="mb-20">
          <div className="flex items-center mb-8">
            <Monitor className="h-8 w-8 text-accent mr-3" />
            <h3 className="text-2xl font-bold">VPS Management Module</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vpsFeatures.map((feature, idx) => (
              <FeatureCard 
                key={idx} 
                feature={feature} 
                gradient="from-accent to-neon"
              />
            ))}
          </div>
        </div>

        {/* Admin Features */}
        <div>
          <div className="flex items-center mb-8">
            <Shield className="h-8 w-8 text-success mr-3" />
            <h3 className="text-2xl font-bold">Advanced Admin Tools</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminFeatures.map((feature, idx) => (
              <FeatureCard 
                key={idx} 
                feature={feature} 
                gradient="from-success to-cyber"
              />
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold mb-8">Built with Modern Technology</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["React", "TailwindCSS", "Pterodactyl API", "Proxmox VE", "WebSockets", "Docker"].map((tech) => (
              <Badge 
                key={tech} 
                variant="outline" 
                className="px-4 py-2 text-sm border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;