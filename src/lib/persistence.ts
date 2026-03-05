import { Policy, CallbackRegistration } from './types';

// The PersistenceEngine now acts as an API client wrapper.
// It still uses localStorage as a fallback for the prototype, 
// but routes requests through the mock API logic.

const POLICIES_KEY = 'authflow_policies';
const CALLBACKS_KEY = 'authflow_callbacks';

export const PersistenceEngine = {
  // Policies
  getPolicies: (): Policy[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(POLICIES_KEY);
    return data ? JSON.parse(data) : [];
  },

  savePolicy: async (policy: Policy): Promise<boolean> => {
    const policies = PersistenceEngine.getPolicies();
    if (policies.some(p => p.id === policy.id)) return false;

    // Call Mock API
    await fetch('/api/policies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policy)
    });

    policies.push(policy);
    localStorage.setItem(POLICIES_KEY, JSON.stringify(policies));
    return true;
  },

  updatePolicy: async (policy: Policy): Promise<boolean> => {
    const policies = PersistenceEngine.getPolicies();
    const index = policies.findIndex(p => p.id === policy.id);
    if (index === -1) return false;

    // Call Mock API
    await fetch(`/api/policies/${policy.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policy)
    });

    policies[index] = policy;
    localStorage.setItem(POLICIES_KEY, JSON.stringify(policies));
    return true;
  },

  deletePolicy: async (id: string) => {
    // Call Mock API
    await fetch(`/api/policies/${id}`, { method: 'DELETE' });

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

  saveCallback: async (reg: CallbackRegistration): Promise<{ success: boolean; error?: string }> => {
    const callbacks = PersistenceEngine.getCallbacks();
    const policies = PersistenceEngine.getPolicies();

    if (callbacks.some(c => c.clientId === reg.clientId)) {
      return { success: false, error: 'Client ID must be unique' };
    }

    if (!policies.some(p => p.id === reg.policyId)) {
      return { success: false, error: 'Selected Policy ID does not exist' };
    }

    // Call Mock API
    await fetch('/api/callbacks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reg)
    });

    callbacks.push(reg);
    localStorage.setItem(CALLBACKS_KEY, JSON.stringify(callbacks));
    return { success: true };
  },

  updateCallback: async (reg: CallbackRegistration): Promise<{ success: boolean; error?: string }> => {
    const callbacks = PersistenceEngine.getCallbacks();
    const index = callbacks.findIndex(c => c.id === reg.id);
    if (index === -1) return { success: false, error: 'Registration not found' };

    // Call Mock API
    await fetch(`/api/callbacks/${reg.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reg)
    });

    callbacks[index] = reg;
    localStorage.setItem(CALLBACKS_KEY, JSON.stringify(callbacks));
    return { success: true };
  },

  deleteCallback: async (id: string) => {
    // Call Mock API
    await fetch(`/api/callbacks/${id}`, { method: 'DELETE' });

    const callbacks = PersistenceEngine.getCallbacks();
    const filtered = callbacks.filter(c => c.id !== id);
    localStorage.setItem(CALLBACKS_KEY, JSON.stringify(filtered));
  }
};
