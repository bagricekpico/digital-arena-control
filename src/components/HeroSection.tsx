import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Zap, 
  Shield, 
  Rocket,
  ArrowRight,
  GamepadIcon,
  Server
} from "lucide-react";
import heroImage from "@/assets/hero-servers.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-background to-background/50">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>

      <div className="container mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-in">
            <div className="space-y-4">
              <Badge className="bg-primary/10 text-primary border-primary/20 animate-pulse-glow">
                <Zap className="h-3 w-3 mr-1" />
                Ultimate Control Panel
              </Badge>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Game & VPS
                </span>
                <br />
                <span className="text-foreground">Hosting</span>
                <br />
                <span className="text-muted-foreground text-3xl lg:text-4xl">
                  Reimagined
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg">
                The next generation of server management. Powerful, flexible, and beautifully 
                animated platform for gamers, developers, and businesses who demand full control.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                <GamepadIcon className="h-4 w-4 text-primary mr-2" />
                <span className="text-sm">Game Servers</span>
              </div>
              <div className="flex items-center bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                <Server className="h-4 w-4 text-accent mr-2" />
                <span className="text-sm">VPS Management</span>
              </div>
              <div className="flex items-center bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                <Shield className="h-4 w-4 text-success mr-2" />
                <span className="text-sm">Secure & Fast</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:scale-105 transition-all duration-300 text-lg px-8 py-6 animate-pulse-glow"
              >
                <Rocket className="h-5 w-5 mr-2" />
                Start Hosting Now
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary/50 hover:border-primary hover:bg-primary/10 text-lg px-8 py-6 group"
              >
                <Play className="h-5 w-5 mr-2 group-hover:text-primary transition-colors" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">50ms</div>
                <div className="text-sm text-muted-foreground">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-float">
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/20 backdrop-blur-sm">
              <img 
                src={heroImage} 
                alt="Server Infrastructure" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              
              {/* Floating Stats Cards */}
              <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-xl rounded-lg p-3 border border-border/50">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">All Systems Online</span>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-card/80 backdrop-blur-xl rounded-lg p-3 border border-border/50">
                <div className="text-sm">
                  <div className="font-medium text-primary">1,247 Servers</div>
                  <div className="text-muted-foreground">Currently Active</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;