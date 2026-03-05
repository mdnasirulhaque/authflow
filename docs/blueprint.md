# **App Name**: AuthFlow

## Core Features:

- Approval Request Gateway API: Expose a secure API route accepting configurable approval request payloads (including mandatory clientId and policyId) for transparent forwarding to a 'One Approval' system and relaying its response.
- Policy Lifecycle Management UI: Provide a clean UI to define, view, and manage unique approval policies, including customizable workflow rules (e.g., single, group, multi-level) and definable approver roles like Application Manager, TISO, and BISO.
- Callback Registration Management UI: Implement a UI for configuring callback registrations, requiring a unique clientId, selection from existing policyId dropdowns, and input of metadata such as callbackUrl and csiId, with uniqueness validation.
- Configuration Persistence Engine: Implement a robust data management layer for structured storage and retrieval of policy definitions and callback configurations, enforcing uniqueness constraints for policyId and clientId, ensuring data integrity.

## Style Guidelines:

- Default Theme (Light Mode): Primary background is White (#FFFFFF) for a clean, professional look.
- Default Theme (Light Mode): Text and major UI elements utilize Dark/Accent Blue (#0F1632) for high contrast and readability.
- Default Theme (Light Mode): Interactive elements and primary accents use Citi Blue (#255BE3).
- Default Theme (Light Mode): Warnings and important actions use Citi Red (#FF3D28). This theme is the default.
- Dark Mode: Primary background is Dark/Accent Blue (#0F1632) to reduce eye strain in low-light environments.
- Dark Mode: Text and major UI elements use White (#FFFFFF) for contrast.
- Dark Mode: Interactive elements and primary accents maintain Citi Blue (#255BE3).
- Dark Mode: Warnings and important actions use Citi Red (#FF3D28).
- 'Inter' (sans-serif) for all text (headlines and body). Chosen for its modern, neutral, and highly legible characteristics, ensuring clarity and professionalism across all textual content, ideal for an enterprise application's informational demands.
- Simple, clean iconography rendered through basic CSS shapes or clear textual representations, in line with the constraint of using no external UI libraries, to convey meaning efficiently.
- A clean, functional, and organized layout prioritizing information clarity and ease of use. Forms and configuration displays will leverage native HTML structures with basic CSS for clear demarcation and logical flow.
- Subtle and minimal UI transitions, such as slight hover effects on interactive elements, to provide clear feedback without introducing unnecessary visual complexity, aligning with a performant and lightweight user experience.