import { Button } from "@/components/ui/button";
import { 
  Zap, 
  Twitter, 
  Github, 
  MessageSquare,
  Mail,
  Gamepad2,
  Server,
  Shield,
  BarChart3
} from "lucide-react";

const Footer = () => {
  const footerLinks = {
    product: [
      { label: "Game Hosting", href: "#" },
      { label: "VPS Management", href: "#" },
      { label: "Admin Tools", href: "#" },
      { label: "Pricing", href: "#" }
    ],
    features: [
      { label: "Pterodactyl Integration", href: "#" },
      { label: "Proxmox VE Support", href: "#" },
      { label: "Real-time Monitoring", href: "#" },
      { label: "Automated Backups", href: "#" }
    ],
    resources: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Community", href: "#" },
      { label: "Support", href: "#" }
    ],
    company: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" }
    ]
  };

  return (
    <footer className="bg-background border-t border-border/50">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Zap className="h-8 w-8 text-primary animate-pulse-glow" />
                  <div className="absolute inset-0 h-8 w-8 bg-primary/20 rounded-full blur-xl"></div>
                </div>
                <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  HostingPro
                </span>
              </div>
              
              <p className="text-muted-foreground max-w-md">
                The ultimate control panel for game and VPS hosting. Built for gamers, 
                developers, and businesses who demand full control over their infrastructure.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-card/30 rounded-lg">
                  <div className="text-lg font-bold text-primary">2,847</div>
                  <div className="text-xs text-muted-foreground">Active Servers</div>
                </div>
                <div className="text-center p-3 bg-card/30 rounded-lg">
                  <div className="text-lg font-bold text-accent">99.9%</div>
                  <div className="text-xs text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center p-3 bg-card/30 rounded-lg">
                  <div className="text-lg font-bold text-success">24/7</div>
                  <div className="text-xs text-muted-foreground">Support</div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-3">
                <Button size="icon" variant="outline" className="border-border/50 hover:border-primary">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="border-border/50 hover:border-primary">
                  <Github className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="border-border/50 hover:border-primary">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="border-border/50 hover:border-primary">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="font-semibold mb-4 flex items-center">
                <Gamepad2 className="h-4 w-4 mr-2 text-primary" />
                Product
              </h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 flex items-center">
                <Server className="h-4 w-4 mr-2 text-accent" />
                Features
              </h4>
              <ul className="space-y-3">
                {footerLinks.features.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 flex items-center">
                <BarChart3 className="h-4 w-4 mr-2 text-success" />
                Resources
              </h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="py-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h4 className="font-semibold mb-1">Stay in the loop</h4>
              <p className="text-muted-foreground text-sm">
                Get the latest updates on new features and improvements.
              </p>
            </div>
            <div className="flex space-x-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-2 bg-card border border-border/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm min-w-[250px]"
              />
              <Button className="bg-gradient-primary">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span>© 2024 HostingPro. All rights reserved.</span>
              <span className="hidden md:block">•</span>
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span>Built with</span>
              <div className="flex items-center space-x-1">
                <Shield className="h-4 w-4 text-success" />
                <span>Enterprise Security</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;