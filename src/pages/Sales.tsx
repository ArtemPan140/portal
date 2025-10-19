import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockQuotes } from "@/lib/mockData";
import { FileText, TrendingUp, Package, Plus } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import NewQuoteDialog from "@/components/NewQuoteDialog";
import { toast } from "sonner";

const Sales = () => {
  const [quotes] = useState(mockQuotes);
  const [newQuoteOpen, setNewQuoteOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "sent":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "draft":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
      case "rejected":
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
              <h1 className="text-4xl font-bold mb-2">Sales Channel</h1>
              <p className="text-muted-foreground">
                Manage quotes, track deliveries, and monitor sales
              </p>
            </div>
            <Button onClick={() => setNewQuoteOpen(true)} className="hero-gradient text-white w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              New Quote
            </Button>
          </div>

          <Tabs defaultValue="quotes" className="space-y-6">
            <TabsList className="bg-card/95 backdrop-blur">
              <TabsTrigger value="quotes">Quotes</TabsTrigger>
              <TabsTrigger value="deliveries">Deliveries</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="quotes" className="space-y-6">
              <div className="grid gap-6">
                {quotes.map((quote) => (
                  <Card key={quote.id} className="card-shadow bg-card/95 backdrop-blur">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Quote #{quote.id}</CardTitle>
                            <p className="text-sm text-muted-foreground">{quote.date}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className={getStatusColor(quote.status)}>
                          {quote.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          {quote.items.map((item, index) => (
                            <div key={index} className="flex items-center justify-between text-sm py-2 border-b last:border-0">
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-muted-foreground">Qty: {item.quantity}</p>
                              </div>
                              <p className="font-semibold">${item.price.toFixed(2)}</p>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t">
                          <div>
                            <p className="text-sm text-muted-foreground">Valid Until</p>
                            <p className="font-medium">{quote.validUntil}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Total</p>
                            <p className="text-2xl font-bold text-accent">${quote.total.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => toast.info("View details feature - Coming soon!")}
                          >
                            View Details
                          </Button>
                          {quote.status === "draft" && (
                            <Button 
                              className="flex-1 accent-gradient text-white"
                              onClick={() => toast.success("Quote sent successfully!")}
                            >
                              Send Quote
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="deliveries" className="space-y-6">
              <Card className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <CardTitle>Active Deliveries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                          <Package className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium">Order #DE-2024-001</p>
                          <p className="text-sm text-muted-foreground">Toyota Corolla - Brake System</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                        In Transit
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                          <Package className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium">Order #DE-2024-002</p>
                          <p className="text-sm text-muted-foreground">Honda Civic - Engine Parts</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                        Delivered
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="card-shadow bg-card/95 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Total Revenue
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">$15,480</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="text-green-500 font-medium">+12%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-shadow bg-card/95 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Quotes Sent
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">28</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="text-green-500 font-medium">+5</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-shadow bg-card/95 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Deliveries
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">42</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="text-green-500 font-medium">+8</span> from last month
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <CardTitle>Conversion Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">Quotes to Sales</span>
                    <span className="text-2xl font-bold text-accent">72%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{ width: '72%' }} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <NewQuoteDialog open={newQuoteOpen} onOpenChange={setNewQuoteOpen} />
    </div>
  );
};

export default Sales;
