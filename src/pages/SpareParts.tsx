import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockSpareParts } from "@/lib/mockData";
import { Search, Package, ShoppingCart } from "lucide-react";
import partsBg from "@/assets/parts-bg.jpg";
import OrderPartDialog from "@/components/OrderPartDialog";

const SpareParts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [parts] = useState(mockSpareParts);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<typeof parts[0] | null>(null);

  const filteredParts = parts.filter(
    (part) =>
      part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.partNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTotalStock = (part: typeof parts[0]) => {
    return part.availability.reduce((sum, branch) => sum + branch.quantity, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div 
        className="flex-1 relative"
        style={{ 
          backgroundImage: `url(${partsBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Spare Parts Catalog</h1>
            <p className="text-muted-foreground">
              Browse and order spare parts with real-time branch availability
            </p>
          </div>

          <Card className="mb-6 card-shadow bg-card/95 backdrop-blur">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by part name, number, or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredParts.map((part) => (
              <Card key={part.id} className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{part.name}</CardTitle>
                        <p className="text-sm text-muted-foreground font-mono">{part.partNumber}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{part.category}</Badge>
                      <p className="text-2xl font-bold text-accent">${part.price}</p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium">Branch Availability:</p>
                      {part.availability.map((branch, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{branch.branch}</span>
                          <Badge 
                            variant="outline" 
                            className={branch.quantity > 0 
                              ? "bg-green-500/10 text-green-500 border-green-500/20" 
                              : "bg-red-500/10 text-red-500 border-red-500/20"
                            }
                          >
                            {branch.quantity} in stock
                          </Badge>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-2">
                        Total Stock: <span className="font-semibold text-foreground">{getTotalStock(part)}</span>
                      </p>
                      <Button 
                        className="w-full accent-gradient text-white"
                        onClick={() => {
                          setSelectedPart(part);
                          setOrderDialogOpen(true);
                        }}
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Order Part
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredParts.length === 0 && (
            <Card className="card-shadow bg-card/95 backdrop-blur">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No parts found matching your search.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <OrderPartDialog 
        open={orderDialogOpen} 
        onOpenChange={setOrderDialogOpen}
        part={selectedPart}
      />
    </div>
  );
};

export default SpareParts;
