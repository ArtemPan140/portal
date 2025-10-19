import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface AssistanceRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AssistanceRequestDialog = ({ open, onOpenChange }: AssistanceRequestDialogProps) => {
  const [formData, setFormData] = useState({
    chassisNumber: "",
    location: "",
    issue: "",
    priority: "medium",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Assistance request submitted! Calculating optimal route...");
    onOpenChange(false);
    setFormData({ chassisNumber: "", location: "", issue: "", priority: "medium" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card">
        <DialogHeader>
          <DialogTitle>Request Technical Assistance</DialogTitle>
          <DialogDescription>
            Our AI system will optimize the route for fastest response time
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="chassisNumber">Chassis Number</Label>
            <Input
              id="chassisNumber"
              value={formData.chassisNumber}
              onChange={(e) => setFormData({ ...formData, chassisNumber: e.target.value })}
              placeholder="VIN123456789ABCD"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Current Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="123 Main St, City"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="issue">Issue Description</Label>
            <Textarea
              id="issue"
              value={formData.issue}
              onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
              placeholder="Describe the problem..."
              rows={3}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="priority">Priority Level</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="low">Low - Can wait</SelectItem>
                <SelectItem value="medium">Medium - Soon as possible</SelectItem>
                <SelectItem value="high">High - Urgent</SelectItem>
                <SelectItem value="urgent">Urgent - Emergency</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 hero-gradient text-white">
              Request Assistance
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AssistanceRequestDialog;
