import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockUnits } from "@/lib/mockData";
import { Search, Plus } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import AddUnitDialog from "@/components/AddUnitDialog";
import { toast } from "sonner";

const Units = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [units] = useState(mockUnits);
  const [addUnitOpen, setAddUnitOpen] = useState(false);

  const filteredUnits = units.filter(
    (unit) =>
      unit.chassisNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "maintenance":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "inactive":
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
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Units Management</h1>
              <p className="text-muted-foreground">
                Associate and manage your vehicles by chassis number
              </p>
            </div>
            <Button onClick={() => setAddUnitOpen(true)} className="hero-gradient text-white w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              Add Unit
            </Button>
          </div>

          <Card className="mb-6 card-shadow bg-card/95 backdrop-blur">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by chassis number, model, or owner..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredUnits.map((unit) => (
              <Card key={unit.id} className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{unit.model}</CardTitle>
                    <Badge variant="outline" className={getStatusColor(unit.status)}>
                      {unit.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium text-muted-foreground">Chassis Number:</span>
                      <p className="font-mono text-xs mt-1">{unit.chassisNumber}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Owner:</span>
                      <p className="mt-1">{unit.owner}</p>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <div>
                        <span className="font-medium text-muted-foreground">Year:</span>
                        <p className="mt-1">{unit.year}</p>
                      </div>
                      <div>
                        <span className="font-medium text-muted-foreground">Last Service:</span>
                        <p className="mt-1">{unit.lastService}</p>
                      </div>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => toast.info("View details feature - Coming soon!")}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredUnits.length === 0 && (
            <Card className="card-shadow bg-card/95 backdrop-blur">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No units found matching your search.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <AddUnitDialog open={addUnitOpen} onOpenChange={setAddUnitOpen} />
    </div>
  );
};

export default Units;
