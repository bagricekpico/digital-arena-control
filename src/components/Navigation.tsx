import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Server, 
  Monitor, 
  Settings, 
  BarChart3, 
  Menu, 
  X,
  Gamepad2,
  Shield,
  Zap,
  Code
} from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { icon: Server, label: "Game Servers", href: "/panel" },
    { icon: Code, label: "PHP Apps", href: "/php-panel" },
    { icon: Monitor, label: "VPS Management", href: "/panel" },
    { icon: BarChart3, label: "Analytics", href: "#analytics" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="relative">
              <Zap className="h-8 w-8 text-primary animate-pulse-glow" />
              <div className="absolute inset-0 h-8 w-8 bg-primary/20 rounded-full blur-xl"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              HostingPro
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              item.href.startsWith("#") ? (
                <Button
                  key={item.label}
                  variant="ghost"
                  className="text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              ) : (
                <Link key={item.label} to={item.href}>
                  <Button
                    variant="ghost"
                    className="text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                </Link>
              )
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="outline" className="border-primary/50 hover:border-primary" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button className="bg-gradient-primary hover:scale-105 transition-transform duration-300 mr-2" asChild>
              <Link to="/panel">
                <Gamepad2 className="h-4 w-4 mr-2" />
                Game Panel
              </Link>
            </Button>
            <Button className="bg-gradient-primary hover:scale-105 transition-transform duration-300" asChild>
              <Link to="/php-panel">
                <Code className="h-4 w-4 mr-2" />
                PHP Panel
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden animate-slide-in">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card/50 rounded-lg mt-2 backdrop-blur-xl">
              {navItems.map((item) => (
                item.href.startsWith("#") ? (
                  <Button
                    key={item.label}
                    variant="ghost"
                    className="w-full justify-start text-foreground hover:text-primary hover:bg-primary/10"
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                ) : (
                  <Link key={item.label} to={item.href} className="block">
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-foreground hover:text-primary hover:bg-primary/10"
                    >
                      <item.icon className="h-4 w-4 mr-2" />
                      {item.label}
                    </Button>
                  </Link>
                )
              ))}
              <div className="flex flex-col space-y-2 pt-2">
                <Button variant="outline" className="border-primary/50" asChild>
                  <Link to="/login">Login</Link>
                </Button>
                <Button className="bg-gradient-primary mb-2" asChild>
                  <Link to="/panel">
                    <Gamepad2 className="h-4 w-4 mr-2" />
                    Game Panel
                  </Link>
                </Button>
                <Button className="bg-gradient-primary" asChild>
                  <Link to="/php-panel">
                    <Code className="h-4 w-4 mr-2" />
                    PHP Panel
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;