"use client";

import * as React from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { PersistenceEngine } from "@/lib/persistence";
import { CallbackRegistration, Policy } from "@/lib/types";
import { Plus, Trash2, Link2, Pencil, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CallbacksPage = () => {
  const [callbacks, setCallbacks] = React.useState<CallbackRegistration[]>([]);
  const [policies, setPolicies] = React.useState<Policy[]>([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [editingCallback, setEditingCallback] = React.useState<CallbackRegistration | null>(null);
  const { toast } = useToast();

  const [formState, setFormState] = React.useState<Partial<CallbackRegistration>>({
    clientId: "",
    policyId: "",
    callbackUrl: "",
    csiId: ""
  });

  React.useEffect(() => {
    setCallbacks(PersistenceEngine.getCallbacks());
    setPolicies(PersistenceEngine.getPolicies());
  }, []);

  const resetForm = () => {
    setFormState({ clientId: "", policyId: "", callbackUrl: "", csiId: "" });
    setEditingCallback(null);
  };

  const handleOpenDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleEditClick = (cb: CallbackRegistration) => {
    setEditingCallback(cb);
    setFormState({ ...cb });
    setIsDialogOpen(true);
  };

  const handleSaveCallback = async () => {
    if (!formState.clientId || !formState.policyId || !formState.callbackUrl || !formState.csiId) {
      toast({ title: "Validation Error", description: "All fields are mandatory.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingCallback) {
        const regToSave: CallbackRegistration = {
          ...editingCallback,
          ...formState as CallbackRegistration,
        };
        const res = await PersistenceEngine.updateCallback(regToSave);
        if (res.success) {
          toast({ title: "Registration Updated", description: `Callback for ${regToSave.clientId} updated.` });
        } else {
          toast({ title: "Error", description: res.error, variant: "destructive" });
          setIsSubmitting(false);
          return;
        }
      } else {
        const regToSave: CallbackRegistration = {
          id: Math.random().toString(36).substring(7),
          ...formState as CallbackRegistration,
          createdAt: new Date().toISOString()
        };
        const res = await PersistenceEngine.saveCallback(regToSave);
        if (res.success) {
          toast({ title: "Registration Successful", description: `Callback for ${regToSave.clientId} added.` });
        } else {
          toast({ title: "Error", description: res.error, variant: "destructive" });
          setIsSubmitting(false);
          return;
        }
      }

      setCallbacks(PersistenceEngine.getCallbacks());
      setIsDialogOpen(false);
      resetForm();
    } catch (e) {
      toast({ title: "Network Error", description: "Failed to communicate with API.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    await PersistenceEngine.deleteCallback(id);
    setCallbacks(PersistenceEngine.getCallbacks());
    toast({ title: "Callback Removed", description: "The registration has been deleted." });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Callbacks</h1>
          <p className="text-muted-foreground">Configure webhooks and relay URLs for approval notifications.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="btn-hover-effect" disabled={policies.length === 0} onClick={handleOpenDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Register Callback
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingCallback ? "Edit Registration" : "System Registration"}</DialogTitle>
              <DialogDescription>
                Register your application's client ID and associate it with a specific approval policy.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="clientId" className="text-right">Client ID</Label>
                <Input 
                  id="clientId" 
                  placeholder="APP_CORP_01" 
                  className="col-span-3 font-mono" 
                  value={formState.clientId}
                  onChange={(e) => setFormState({...formState, clientId: e.target.value})}
                  disabled={!!editingCallback}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="csiId" className="text-right">CSI ID</Label>
                <Input 
                  id="csiId" 
                  placeholder="234567" 
                  className="col-span-3" 
                  value={formState.csiId}
                  onChange={(e) => setFormState({...formState, csiId: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="policyId" className="text-right">Policy ID</Label>
                <Select 
                  onValueChange={(v) => setFormState({...formState, policyId: v})}
                  value={formState.policyId}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select existing policy" />
                  </SelectTrigger>
                  <SelectContent>
                    {policies.map(p => (
                      <SelectItem key={p.id} value={p.id}>{p.name} ({p.id})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="url" className="text-right">Callback URL</Label>
                <Input 
                  id="url" 
                  placeholder="https://api.myapp.com/callback" 
                  className="col-span-3" 
                  value={formState.callbackUrl}
                  onChange={(e) => setFormState({...formState, callbackUrl: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleSaveCallback} disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editingCallback ? "Save Changes" : "Register Integration"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {policies.length === 0 && (
        <Card className="border-orange-200 bg-orange-50/50">
          <CardHeader className="py-4">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-orange-700">
              Action Required
            </CardTitle>
            <CardDescription className="text-orange-600/80">
              You must create at least one Policy before registering a Callback integration.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-0">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Link2 className="h-4 w-4 text-primary" />
            Callback Registrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client ID</TableHead>
                <TableHead>Policy</TableHead>
                <TableHead>CSI ID</TableHead>
                <TableHead>Callback Endpoint</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {callbacks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                    No callback systems registered.
                  </TableCell>
                </TableRow>
              ) : (
                callbacks.map((cb) => (
                  <TableRow key={cb.id}>
                    <TableCell className="font-mono font-bold text-xs">{cb.clientId}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{cb.policyId}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{cb.csiId}</TableCell>
                    <TableCell className="max-w-[200px] truncate">
                      <span className="text-xs font-mono">{cb.callbackUrl}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleEditClick(cb)} 
                          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDelete(cb.id)} 
                          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CallbacksPage;
