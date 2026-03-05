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
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";
import { Policy, WorkflowRule, ApproverRole } from "@/lib/types";
import { Plus, Trash2, Settings, Info, Calendar, User, Pencil, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PoliciesPage = () => {
  const [policies, setPolicies] = React.useState<Policy[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [editingPolicy, setEditingPolicy] = React.useState<Policy | null>(null);
  const { toast } = useToast();

  const [formState, setFormState] = React.useState<Partial<Policy>>({
    id: "",
    name: "",
    description: "",
    workflowRule: "single",
    roles: [],
    csiId: ""
  });

  const fetchPolicies = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/policies');
      const json = await res.json();
      if (json.success) {
        setPolicies(json.data);
      }
    } catch (e) {
      toast({ title: "API Error", description: "Could not load policies from server.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  React.useEffect(() => {
    fetchPolicies();
  }, [fetchPolicies]);

  const resetForm = () => {
    setFormState({ id: "", name: "", description: "", workflowRule: "single", roles: [], csiId: "" });
    setEditingPolicy(null);
  };

  const handleOpenDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleEditClick = (policy: Policy) => {
    setEditingPolicy(policy);
    setFormState({ ...policy });
    setIsDialogOpen(true);
  };

  const handleSavePolicy = async () => {
    if (!formState.id || !formState.name || !formState.workflowRule || !formState.csiId) {
      toast({ 
        title: "Validation Error", 
        description: "Please fill in all mandatory fields.", 
        variant: "destructive" 
      });
      return;
    }

    setIsSubmitting(true);
    const session = localStorage.getItem("authflow_session");
    const user = session ? JSON.parse(session) : { soeid: "SYSTEM" };
    const now = new Date().toISOString();

    try {
      const url = editingPolicy ? `/api/policies/${editingPolicy.id}` : '/api/policies';
      const method = editingPolicy ? 'PUT' : 'POST';
      
      const policyData: Policy = {
        ...(editingPolicy || {}),
        ...formState as Policy,
        updatedAt: now,
        updatedBy: user.soeid,
        ...(editingPolicy ? {} : { createdAt: now, createdBy: user.soeid })
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(policyData)
      });

      const json = await res.json();
      if (json.success) {
        toast({ title: editingPolicy ? "Policy Updated" : "Policy Created", description: json.message });
        setIsDialogOpen(false);
        resetForm();
        fetchPolicies();
      } else {
        toast({ title: "Error", description: json.error, variant: "destructive" });
      }
    } catch (e) {
      toast({ title: "Network Error", description: "Failed to communicate with API.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/policies/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        toast({ title: "Policy Deleted", description: "Configuration removed successfully." });
        fetchPolicies();
      }
    } catch (e) {
      toast({ title: "Error", description: "Failed to delete policy.", variant: "destructive" });
    }
  };

  const toggleRole = (role: ApproverRole) => {
    const currentRoles = formState.roles || [];
    if (currentRoles.includes(role)) {
      setFormState({ ...formState, roles: currentRoles.filter(r => r !== role) });
    } else {
      setFormState({ ...formState, roles: [...currentRoles, role] });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Policies</h1>
          <p className="text-muted-foreground">Manage approval rules via API integration.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="btn-hover-effect" onClick={handleOpenDialog}>
              <Plus className="mr-2 h-4 w-4" />
              New Policy
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingPolicy ? "Edit Policy" : "Define New Policy"}</DialogTitle>
              <DialogDescription>
                Changes will be persisted directly to the backend API.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="policyId" className="text-right">Policy ID</Label>
                <Input 
                  id="policyId" 
                  placeholder="POL_PROD_01" 
                  className="col-span-3 font-mono" 
                  value={formState.id}
                  onChange={(e) => setFormState({...formState, id: e.target.value})}
                  disabled={!!editingPolicy}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="csiId" className="text-right">CSI ID</Label>
                <Input 
                  id="csiId" 
                  placeholder="123456" 
                  className="col-span-3" 
                  value={formState.csiId}
                  onChange={(e) => setFormState({...formState, csiId: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input 
                  id="name" 
                  placeholder="Standard Production" 
                  className="col-span-3" 
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="workflow" className="text-right">Workflow</Label>
                <Select 
                  onValueChange={(v: WorkflowRule) => setFormState({...formState, workflowRule: v})}
                  value={formState.workflowRule}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select workflow rule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single Approval</SelectItem>
                    <SelectItem value="group">Group Approval</SelectItem>
                    <SelectItem value="multi-level">Multi-Level Approval</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <Label className="text-right pt-2">Approvers</Label>
                <div className="col-span-3 space-y-2">
                  {(['Application Manager', 'TISO', 'BISO'] as ApproverRole[]).map(role => (
                    <div key={role} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`role-${role}`} 
                        checked={formState.roles?.includes(role)}
                        onCheckedChange={() => toggleRole(role)}
                      />
                      <label htmlFor={`role-${role}`} className="text-sm font-medium leading-none cursor-pointer">{role}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleSavePolicy} disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editingPolicy ? "Save Changes" : "Save Policy"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="pb-0">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Settings className="h-4 w-4 text-primary" />
            Policy Repository
          </CardTitle>
          <CardDescription>Policies are fetched asynchronously from the API.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">ID</TableHead>
                <TableHead>Policy Name</TableHead>
                <TableHead>CSI ID</TableHead>
                <TableHead>Workflow</TableHead>
                <TableHead>Roles</TableHead>
                <TableHead>Audit Log</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                  </TableCell>
                </TableRow>
              ) : policies.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                    No policies found in API.
                  </TableCell>
                </TableRow>
              ) : (
                policies.map((policy) => (
                  <TableRow key={policy.id} className="group">
                    <TableCell className="font-mono font-bold text-xs">{policy.id}</TableCell>
                    <TableCell className="font-medium">{policy.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[10px] bg-slate-50">
                        {policy.csiId}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="capitalize text-[10px]">
                        {policy.workflowRule.replace("-", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {policy.roles.map(role => (
                          <Badge key={role} variant="outline" className="text-[10px] border-primary/20 text-primary">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-7 px-2 gap-1 text-muted-foreground">
                              <Info className="h-3 w-3" />
                              <span className="text-[10px] uppercase tracking-wider">Details</span>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent className="p-3 space-y-2 min-w-[200px]" side="left">
                            <div className="space-y-1">
                              <p className="text-[10px] font-bold text-primary uppercase tracking-widest border-b pb-1">Creation Info</p>
                              <div className="flex items-center gap-2 text-[11px]">
                                <User className="h-3 w-3" />
                                <span>{policy.createdBy}</span>
                              </div>
                              <div className="flex items-center gap-2 text-[11px]">
                                <Calendar className="h-3 w-3" />
                                <span>{new Date(policy.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] font-bold text-primary uppercase tracking-widest border-b pb-1">Last Update</p>
                              <div className="flex items-center gap-2 text-[11px]">
                                <User className="h-3 w-3" />
                                <span>{policy.updatedBy}</span>
                              </div>
                              <div className="flex items-center gap-2 text-[11px]">
                                <Calendar className="h-3 w-3" />
                                <span>{new Date(policy.updatedAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleEditClick(policy)} 
                          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDelete(policy.id)} 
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

export default PoliciesPage;
