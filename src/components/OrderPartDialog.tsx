import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface OrderPartDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  part: {
    id: string;
    name: string;
    partNumber: string;
    price: number;
    availability: { branch: string; quantity: number }[];
  } | null;
}

const OrderPartDialog = ({ open, onOpenChange, part }: OrderPartDialogProps) => {
  const [quantity, setQuantity] = useState(1);
  const [branch, setBranch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!part) return;
    
    const selectedBranch = part.availability.find(b => b.branch === branch);
    if (selectedBranch && quantity > selectedBranch.quantity) {
      toast.error(`Only ${selectedBranch.quantity} units available at ${branch}`);
      return;
    }
    
    toast.success(`Order placed for ${quantity} x ${part.name}`);
    onOpenChange(false);
    setQuantity(1);
    setBranch("");
  };

  if (!part) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card">
        <DialogHeader>
          <DialogTitle>Order Spare Part</DialogTitle>
          <DialogDescription>
            Place an order for {part.name}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-4 rounded-lg bg-muted/50">
            <p className="font-semibold">{part.name}</p>
            <p className="text-sm text-muted-foreground">Part #: {part.partNumber}</p>
            <p className="text-lg font-bold text-accent mt-2">${part.price.toFixed(2)} each</p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="branch">Select Branch</Label>
            <Select value={branch} onValueChange={setBranch} required>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="Choose pickup location" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {part.availability.map((b) => (
                  <SelectItem key={b.branch} value={b.branch} disabled={b.quantity === 0}>
                    {b.branch} ({b.quantity} in stock)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              required
            />
          </div>

          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total:</span>
              <span className="text-2xl font-bold text-accent">
                ${(part.price * quantity).toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 accent-gradient text-white">
              Place Order
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default OrderPartDialog;
