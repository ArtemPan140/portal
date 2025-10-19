import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockAppointments } from "@/lib/mockData";
import { Calendar, Clock, MapPin, User, Plus } from "lucide-react";
import appointmentBg from "@/assets/appointment-bg.jpg";
import AddAppointmentDialog from "@/components/AddAppointmentDialog";
import { toast } from "sonner";

const Appointments = () => {
  const [appointments] = useState(mockAppointments);
  const [addAppointmentOpen, setAddAppointmentOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "completed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "cancelled":
        return "bg-red-500/10 text-red-500 border-red-500/20";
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
          backgroundImage: `url(${appointmentBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Appointments</h1>
              <p className="text-muted-foreground">
                Schedule and manage your technical service appointments
              </p>
            </div>
            <Button onClick={() => setAddAppointmentOpen(true)} className="hero-gradient text-white w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              New Appointment
            </Button>
          </div>

          <div className="grid gap-6">
            {appointments.map((appointment) => (
              <Card key={appointment.id} className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <CardTitle className="text-xl">{appointment.type}</CardTitle>
                    <Badge variant="outline" className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Date</p>
                        <p className="text-sm font-semibold">{appointment.date}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Time</p>
                        <p className="text-sm font-semibold">{appointment.time}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Branch</p>
                        <p className="text-sm font-semibold">{appointment.branch}</p>
                      </div>
                    </div>
                    {appointment.technician && (
                      <div className="flex items-start gap-3">
                        <User className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Technician</p>
                          <p className="text-sm font-semibold">{appointment.technician}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-medium text-muted-foreground">Chassis Number</p>
                    <p className="text-sm font-mono mt-1">{appointment.chassisNumber}</p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => toast.info("View details feature - Coming soon!")}
                    >
                      View Details
                    </Button>
                    {appointment.status === "pending" && (
                      <Button 
                        size="sm" 
                        className="accent-gradient text-white"
                        onClick={() => toast.success("Appointment confirmed!")}
                      >
                        Confirm
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <AddAppointmentDialog open={addAppointmentOpen} onOpenChange={setAddAppointmentOpen} />
    </div>
  );
};

export default Appointments;
