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
import { PersistenceEngine } from "@/lib/persistence";
import { Policy, WorkflowRule, ApproverRole } from "@/lib/types";
import { Plus, Trash2, Settings, Info, Calendar, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PoliciesPage() {
  const [policies, setPolicies] = React.useState<Policy[]>([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const [newPolicy, setNewPolicy] = React.useState<Partial<Policy>>({
    id: "",
    name: "",
    description: "",
    workflowRule: "single",
    roles: [],
    csiId: ""
  });

  React.useEffect(() => {
    setPolicies(PersistenceEngine.getPolicies());
  }, []);

  const handleAddPolicy = () => {
    if (!newPolicy.id || !newPolicy.name || !newPolicy.workflowRule || !newPolicy.csiId) {
      toast({ 
        title: "Validation Error", 
        description: "Please fill in all mandatory fields including CSI ID.", 
        variant: "destructive" 
      });
      return;
    }

    const session = localStorage.getItem("authflow_session");
    const user = session ? JSON.parse(session) : { soeid: "SYSTEM" };
    const now = new Date().toISOString();

    const policyToSave: Policy = {
      ...newPolicy as Policy,
      createdAt: now,
      createdBy: user.soeid,
      updatedAt: now,
      updatedBy: user.soeid,
    };

    const success = PersistenceEngine.savePolicy(policyToSave);
    if (success) {
      setPolicies(PersistenceEngine.getPolicies());
      setIsDialogOpen(false);
      setNewPolicy({ id: "", name: "", description: "", workflowRule: "single", roles: [], csiId: "" });
      toast({ title: "Policy Created", description: `Successfully added ${policyToSave.id}.` });
    } else {
      toast({ title: "Duplicate ID", description: "Policy ID must be unique.", variant: "destructive" });
    }
  };

  const handleDelete = (id: string) => {
    PersistenceEngine.deletePolicy(id);
    setPolicies(PersistenceEngine.getPolicies());
    toast({ title: "Policy Deleted", description: "Configuration removed successfully." });
  };

  const toggleRole = (role: ApproverRole) => {
    const currentRoles = newPolicy.roles || [];
    if (currentRoles.includes(role)) {
      setNewPolicy({ ...newPolicy, roles: currentRoles.filter(r => r !== role) });
    } else {
      setNewPolicy({ ...newPolicy, roles: [...currentRoles, role] });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Policies</h1>
          <p className="text-muted-foreground">Manage approval rules and workflow definitions for enterprise systems.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="btn-hover-effect">
              <Plus className="mr-2 h-4 w-4" />
              New Policy
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Define New Policy</DialogTitle>
              <DialogDescription>
                Policies define how approval requests are routed and who is authorized to act.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="policyId" className="text-right">Policy ID</Label>
                <Input 
                  id="policyId" 
                  placeholder="POL_PROD_01" 
                  className="col-span-3 font-mono" 
                  value={newPolicy.id}
                  onChange={(e) => setNewPolicy({...newPolicy, id: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="csiId" className="text-right">CSI ID</Label>
                <Input 
                  id="csiId" 
                  placeholder="123456" 
                  className="col-span-3" 
                  value={newPolicy.csiId}
                  onChange={(e) => setNewPolicy({...newPolicy, csiId: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input 
                  id="name" 
                  placeholder="Standard Production" 
                  className="col-span-3" 
                  value={newPolicy.name}
                  onChange={(e) => setNewPolicy({...newPolicy, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="workflow" className="text-right">Workflow</Label>
                <Select 
                  onValueChange={(v: WorkflowRule) => setNewPolicy({...newPolicy, workflowRule: v})}
                  value={newPolicy.workflowRule}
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
                        checked={newPolicy.roles?.includes(role)}
                        onCheckedChange={() => toggleRole(role)}
                      />
                      <label htmlFor={`role-${role}`} className="text-sm font-medium leading-none cursor-pointer">{role}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleAddPolicy}>Save Policy</Button>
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
          <CardDescription>Comprehensive list of all registered approval policies and audit metadata.</CardDescription>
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
              {policies.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                    No policies defined. Click "New Policy" to start.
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
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(policy.id)} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                        <Trash2 className="h-4 w-4" />
                      </Button>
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
}
