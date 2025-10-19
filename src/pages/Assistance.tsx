import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockAssistanceRequests } from "@/lib/mockData";
import { MapPin, AlertCircle, Clock, Plus, Navigation } from "lucide-react";
import assistanceBg from "@/assets/assistance-bg.jpg";
import AssistanceRequestDialog from "@/components/AssistanceRequestDialog";
import { toast } from "sonner";

const Assistance = () => {
  const [requests] = useState(mockAssistanceRequests);
  const [assistanceOpen, setAssistanceOpen] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      case "high":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "low":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default:
        return "";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "in-progress":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "assigned":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20";
      case "pending":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div 
        className="flex-1 relative"
        style={{ 
          backgroundImage: `url(${assistanceBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Technical Assistance</h1>
              <p className="text-muted-foreground">
                Request roadside assistance with AI-powered route optimization
              </p>
            </div>
            <Button onClick={() => setAssistanceOpen(true)} className="hero-gradient text-white w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              New Request
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              <Card className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Navigation className="h-5 w-5 text-primary" />
                    AI Route Optimization
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our AI system analyzes traffic patterns, technician locations, and urgency levels to optimize response times and routes.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm font-medium">Average Response Time</span>
                      <span className="text-sm font-bold text-accent">18 minutes</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm font-medium">Active Technicians</span>
                      <span className="text-sm font-bold text-primary">12</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm font-medium">Coverage Area</span>
                      <span className="text-sm font-bold text-primary">50 km radius</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              {requests.map((request) => (
                <Card key={request.id} className="card-shadow bg-card/95 backdrop-blur">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Request #{request.id}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={getPriorityColor(request.priority)}>
                          {request.priority}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(request.status)}>
                          {request.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Location</p>
                          <p className="text-sm font-semibold">{request.location}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-accent mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Issue</p>
                          <p className="text-sm font-semibold">{request.issue}</p>
                        </div>
                      </div>
                      {request.estimatedArrival && (
                        <div className="flex items-start gap-3">
                          <Clock className="h-5 w-5 text-primary mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">ETA</p>
                            <p className="text-sm font-semibold text-accent">{request.estimatedArrival}</p>
                          </div>
                        </div>
                      )}
                      <div className="pt-3 border-t">
                        <p className="text-sm font-medium text-muted-foreground">Chassis Number</p>
                        <p className="text-xs font-mono mt-1">{request.chassisNumber}</p>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => toast.info("Tracking feature - Coming soon!")}
                        >
                          Track Technician
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 accent-gradient text-white"
                          onClick={() => toast.info("Contact feature - Coming soon!")}
                        >
                          Contact
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AssistanceRequestDialog open={assistanceOpen} onOpenChange={setAssistanceOpen} />
    </div>
  );
};

export default Assistance;
