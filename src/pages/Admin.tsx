import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockReceipts } from "@/lib/mockData";
import { FileText, Download, Upload, DollarSign } from "lucide-react";
import adminBg from "@/assets/admin-bg.jpg";
import { toast } from "sonner";

const Admin = () => {
  const [receipts] = useState(mockReceipts);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "overdue":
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
          backgroundImage: `url(${adminBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Administrative Portal</h1>
            <p className="text-muted-foreground">
              Manage receipts, payments, and financial documents
            </p>
          </div>

          <Tabs defaultValue="receipts" className="space-y-6">
            <TabsList className="bg-card/95 backdrop-blur">
              <TabsTrigger value="receipts">Receipts</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="summary">Summary</TabsTrigger>
            </TabsList>

            <TabsContent value="receipts" className="space-y-6">
              <div className="grid gap-6">
                {receipts.map((receipt) => (
                  <Card key={receipt.id} className="card-shadow bg-card/95 backdrop-blur">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">Receipt #{receipt.id}</CardTitle>
                            <p className="text-sm text-muted-foreground">{receipt.date}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className={getStatusColor(receipt.status)}>
                          {receipt.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Description</p>
                          <p className="font-medium">{receipt.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground mb-1">Amount</p>
                          <p className="text-2xl font-bold text-accent">${receipt.amount.toFixed(2)}</p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full mt-4"
                        onClick={() => toast.success("Receipt downloaded!")}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download Receipt
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="payments" className="space-y-6">
              <Card className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <CardTitle>Upload Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-border rounded-lg p-12 text-center">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Drag and drop your payment proof here, or click to browse
                    </p>
                    <Button 
                      className="hero-gradient text-white"
                      onClick={() => toast.success("Payment uploaded successfully!")}
                    >
                      Select File
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <CardTitle>Recent Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div>
                        <p className="font-medium">Payment #001</p>
                        <p className="text-sm text-muted-foreground">2024-01-15</p>
                      </div>
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                        Verified
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div>
                        <p className="font-medium">Payment #002</p>
                        <p className="text-sm text-muted-foreground">2024-02-20</p>
                      </div>
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                        Verified
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="summary" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="card-shadow bg-card/95 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Paid
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      <span className="text-3xl font-bold">$1,340.00</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-shadow bg-card/95 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Pending
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-yellow-500" />
                      <span className="text-3xl font-bold">$125.00</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-shadow bg-card/95 backdrop-blur">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Receipts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      <span className="text-3xl font-bold">{receipts.length}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="card-shadow bg-card/95 backdrop-blur">
                <CardHeader>
                  <CardTitle>Automatic Summary Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Generate comprehensive financial summaries for any date range
                  </p>
                  <Button 
                    className="accent-gradient text-white"
                    onClick={() => toast.success("Summary generated successfully!")}
                  >
                    Generate Summary
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Admin;
