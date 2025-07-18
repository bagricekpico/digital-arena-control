import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, 
  ArrowRight, 
  Star, 
  CheckCircle,
  Gamepad2,
  Server,
  Shield,
  Zap
} from "lucide-react";

const CTASection = () => {
  const benefits = [
    "5-minute setup for new servers",
    "24/7 premium support included", 
    "99.9% uptime SLA guarantee",
    "Free migration from other platforms",
    "Advanced monitoring & alerts",
    "Automatic backups & recovery"
  ];

  const testimonials = [
    {
      text: "Switched from other panels and never looked back. The automation features saved us hours every week.",
      author: "Alex M.",
      role: "Gaming Community Owner"
    },
    {
      text: "Best VPS management interface I've used. Clean, fast, and powerful.",
      author: "Sarah K.", 
      role: "Full-Stack Developer"
    },
    {
      text: "The support team is incredible. They helped migrate our entire infrastructure seamlessly.",
      author: "Mike R.",
      role: "Hosting Reseller"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-background via-primary/5 to-accent/5 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>

      <div className="container mx-auto px-4 relative">
        {/* Main CTA */}
        <div className="text-center mb-20">
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-6 animate-pulse-glow">
            <Star className="h-3 w-3 mr-1" />
            Limited Time: 50% Off First Month
          </Badge>
          
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Ready to 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Dominate </span>
            <br />Your Hosting Game?
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Join thousands of developers and gamers who've already made the switch. 
            Start with our free trial - no credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:scale-105 transition-all duration-300 text-lg px-8 py-6 animate-pulse-glow"
            >
              <Rocket className="h-5 w-5 mr-2" />
              Start Free Trial
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary/50 hover:border-primary hover:bg-primary/10 text-lg px-8 py-6"
            >
              <Gamepad2 className="h-5 w-5 mr-2" />
              View Pricing Plans
            </Button>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mb-16">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center text-left bg-card/30 backdrop-blur-sm rounded-lg p-4 border border-border/50">
                <CheckCircle className="h-5 w-5 text-success mr-3 flex-shrink-0" />
                <span className="text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mb-16">
          <p className="text-sm text-muted-foreground mb-8">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {["Minecraft Networks", "FiveM Communities", "Rust Servers", "CS2 Tournaments", "Development Teams", "Gaming Startups"].map((company) => (
              <div key={company} className="text-sm font-medium bg-card/20 px-4 py-2 rounded-lg">
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-12">What Our Users Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex text-warning">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                    <div className="border-t border-border/50 pt-4">
                      <div className="font-medium">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6 text-center">
              <Gamepad2 className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Game Hosting</h4>
              <p className="text-muted-foreground text-sm">
                Deploy Minecraft, Rust, FiveM and more with one click. Full Pterodactyl integration.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <CardContent className="p-6 text-center">
              <Server className="h-12 w-12 text-accent mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">VPS Management</h4>
              <p className="text-muted-foreground text-sm">
                Full Proxmox integration with automated backups and recovery tools.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
            <CardContent className="p-6 text-center">
              <Shield className="h-12 w-12 text-success mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Enterprise Security</h4>
              <p className="text-muted-foreground text-sm">
                2FA, IP restrictions, audit logs, and CSRF protection included.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CTASection;