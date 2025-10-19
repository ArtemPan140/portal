import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Car, Calendar, Wrench, Package, TrendingUp, Users } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import AddUnitDialog from "@/components/AddUnitDialog";
import AddAppointmentDialog from "@/components/AddAppointmentDialog";
import AssistanceRequestDialog from "@/components/AssistanceRequestDialog";

const Dashboard = () => {
  const [addUnitOpen, setAddUnitOpen] = useState(false);
  const [addAppointmentOpen, setAddAppointmentOpen] = useState(false);
  const [assistanceOpen, setAssistanceOpen] = useState(false);

  const stats = [
    {
      title: "Active Units",
      value: "24",
      icon: Car,
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      title: "Appointments",
      value: "18",
      icon: Calendar,
      change: "+3",
      changeType: "positive" as const,
    },
    {
      title: "Pending Requests",
      value: "7",
      icon: Wrench,
      change: "-2",
      changeType: "positive" as const,
    },
    {
      title: "Parts Orders",
      value: "32",
      icon: Package,
      change: "+8",
      changeType: "positive" as const,
    },
    {
      title: "Revenue",
      value: "$12.5K",
      icon: TrendingUp,
      change: "+18%",
      changeType: "positive" as const,
    },
    {
      title: "Active Customers",
      value: "156",
      icon: Users,
      change: "+24",
      changeType: "positive" as const,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div 
        className="flex-1 relative"
        style={{ 
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's an overview of your automotive service platform.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.title} className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className="text-accent font-medium">{stat.change}</span> from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 mt-8">
            <Card className="card-shadow bg-card/95 backdrop-blur">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">New appointment scheduled</p>
                      <p className="text-xs text-muted-foreground">VIN123456789ABCD - 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                      <Wrench className="h-5 w-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Service request completed</p>
                      <p className="text-xs text-muted-foreground">VIN987654321EFGH - 5 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Spare parts delivered</p>
                      <p className="text-xs text-muted-foreground">Order #12345 - 1 day ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-shadow bg-card/95 backdrop-blur">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setAddAppointmentOpen(true)}
                    className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
                  >
                    <Calendar className="h-6 w-6 text-primary" />
                    <span className="text-sm font-medium">New Appointment</span>
                  </button>
                  <button 
                    onClick={() => setAddUnitOpen(true)}
                    className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
                  >
                    <Car className="h-6 w-6 text-primary" />
                    <span className="text-sm font-medium">Add Unit</span>
                  </button>
                  <button 
                    onClick={() => setAssistanceOpen(true)}
                    className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border p-4 transition-colors hover:bg-muted"
                  >
                    <Wrench className="h-6 w-6 text-accent" />
                    <span className="text-sm font-medium">Request Service</span>
                  </button>
                  <button className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border p-4 transition-colors hover:bg-muted">
                    <Package className="h-6 w-6 text-accent" />
                    <span className="text-sm font-medium">Order Parts</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <AddUnitDialog open={addUnitOpen} onOpenChange={setAddUnitOpen} />
      <AddAppointmentDialog open={addAppointmentOpen} onOpenChange={setAddAppointmentOpen} />
      <AssistanceRequestDialog open={assistanceOpen} onOpenChange={setAssistanceOpen} />
    </div>
  );
};

export default Dashboard;
