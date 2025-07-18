import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Server, 
  Users, 
  Clock, 
  Zap,
  TrendingUp,
  Shield,
  Globe,
  Activity
} from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: Server,
      label: "Active Servers",
      value: "2,847",
      trend: "+23%",
      description: "Game & VPS instances running",
      color: "text-primary"
    },
    {
      icon: Users,
      label: "Happy Clients",
      value: "15,000+",
      trend: "+18%", 
      description: "Developers and gamers worldwide",
      color: "text-accent"
    },
    {
      icon: Clock,
      label: "Uptime",
      value: "99.98%",
      trend: "Stable",
      description: "Rock solid infrastructure",
      color: "text-success"
    },
    {
      icon: Zap,
      label: "Response Time",
      value: "47ms",
      trend: "-8ms",
      description: "Lightning fast performance",
      color: "text-warning"
    }
  ];

  const liveStats = [
    { label: "CPU Usage", value: "23%", status: "optimal" },
    { label: "Memory", value: "67%", status: "good" },
    { label: "Network I/O", value: "1.2 GB/s", status: "high" },
    { label: "Active Games", value: "847", status: "peak" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal": return "text-success";
      case "good": return "text-primary";
      case "high": return "text-warning";
      case "peak": return "text-accent";
      default: return "text-muted-foreground";
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-success/10 text-success border-success/20 mb-4">
            <Activity className="h-3 w-3 mr-1" />
            Live Performance
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Numbers That 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Speak</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time insights into our platform performance and the growing community
            of developers and gamers who trust us with their infrastructure.
          </p>
        </div>

        {/* Main Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <Card key={idx} className="group bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <Badge 
                    variant={stat.trend.includes('+') ? 'default' : stat.trend.includes('-') ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {stat.trend}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className={`text-3xl font-bold ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-foreground">
                    {stat.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.description}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Live System Stats */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Real-time Dashboard Preview */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Live System Status</h3>
                <Badge className="bg-success/10 text-success border-success/20">
                  <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse"></div>
                  All Systems Operational
                </Badge>
              </div>

              <div className="space-y-4">
                {liveStats.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span className="text-sm font-medium">{item.label}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`font-bold ${getStatusColor(item.status)}`}>
                        {item.value}
                      </span>
                      <div className={`w-2 h-2 rounded-full ${
                        item.status === 'optimal' ? 'bg-success' :
                        item.status === 'good' ? 'bg-primary' :
                        item.status === 'high' ? 'bg-warning' : 'bg-accent'
                      } animate-pulse`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Global Reach */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <Globe className="h-6 w-6 text-primary mr-3" />
                <h3 className="text-xl font-semibold">Global Infrastructure</h3>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-primary">12</div>
                    <div className="text-sm text-muted-foreground">Data Centers</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-2xl font-bold text-accent">45</div>
                    <div className="text-sm text-muted-foreground">Countries</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { region: "North America", load: "23%", color: "bg-primary" },
                    { region: "Europe", load: "34%", color: "bg-accent" },
                    { region: "Asia Pacific", load: "28%", color: "bg-success" },
                    { region: "Other Regions", load: "15%", color: "bg-warning" }
                  ].map((region, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{region.region}</span>
                        <span className="text-muted-foreground">{region.load}</span>
                      </div>
                      <div className="w-full bg-muted/30 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${region.color} transition-all duration-1000`}
                          style={{ width: region.load }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;