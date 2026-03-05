export type WorkflowRule = 'single' | 'group' | 'multi-level';

export type ApproverRole = 'Application Manager' | 'TISO' | 'BISO';

export interface Policy {
  id: string;
  name: string;
  description: string;
  workflowRule: WorkflowRule;
  roles: ApproverRole[];
  csiId: string;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

export interface CallbackRegistration {
  id: string;
  clientId: string;
  policyId: string;
  callbackUrl: string;
  csiId: string;
  metadata?: Record<string, string>;
  createdAt: string;
}

export interface ApprovalRequest {
  clientId: string;
  policyId: string;
  requestId: string;
  payload: any;
}

export interface ApprovalResponse {
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ERROR';
  message: string;
  timestamp: string;
  gatewayRef: string;
}
