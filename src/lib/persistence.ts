import { Policy, CallbackRegistration } from './types';

const POLICIES_KEY = 'authflow_policies';
const CALLBACKS_KEY = 'authflow_callbacks';

export const PersistenceEngine = {
  // Policies
  getPolicies: (): Policy[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(POLICIES_KEY);
    return data ? JSON.parse(data) : [];
  },

  savePolicy: (policy: Policy): boolean => {
    const policies = PersistenceEngine.getPolicies();
    if (policies.some(p => p.id === policy.id)) return false;
    policies.push(policy);
    localStorage.setItem(POLICIES_KEY, JSON.stringify(policies));
    return true;
  },

  deletePolicy: (id: string) => {
    const policies = PersistenceEngine.getPolicies();
    const filtered = policies.filter(p => p.id !== id);
    localStorage.setItem(POLICIES_KEY, JSON.stringify(filtered));
  },

  // Callbacks
  getCallbacks: (): CallbackRegistration[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(CALLBACKS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveCallback: (reg: CallbackRegistration): { success: boolean; error?: string } => {
    const callbacks = PersistenceEngine.getCallbacks();
    const policies = PersistenceEngine.getPolicies();

    // Validate uniqueness of clientId
    if (callbacks.some(c => c.clientId === reg.clientId)) {
      return { success: false, error: 'Client ID must be unique' };
    }

    // Validate policy exists
    if (!policies.some(p => p.id === reg.policyId)) {
      return { success: false, error: 'Selected Policy ID does not exist' };
    }

    callbacks.push(reg);
    localStorage.setItem(CALLBACKS_KEY, JSON.stringify(callbacks));
    return { success: false };
  },

  deleteCallback: (id: string) => {
    const callbacks = PersistenceEngine.getCallbacks();
    const filtered = callbacks.filter(c => c.id !== id);
    localStorage.setItem(CALLBACKS_KEY, JSON.stringify(filtered));
  }
};
