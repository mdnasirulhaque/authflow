# AuthFlow | Enterprise Gateway

AuthFlow is a centralized management system for enterprise approval routing and policy enforcement. It provides a unified Gateway API for applications to request approvals based on predefined business rules, ensuring compliance and security across distributed systems.

## 🚀 Overview

The AuthFlow Gateway acts as an intermediary between client applications and approval systems. It centralizes policy definitions and callback configurations, allowing developers to integrate complex approval workflows with a single API call.

## ✨ Key Features

- **Policy Management**: Define and manage sophisticated approval workflows:
  - **Single Approval**: Requires one authorized actor.
  - **Group Approval**: Requires consensus from a group.
  - **Multi-Level Approval**: Sequential approval stages.
- **Role-Based Routing**: Assign specific roles like `Application Manager`, `TISO` (Technical Information Security Officer), and `BISO` (Business Information Security Officer) to policies.
- **Callback Registrations**: Register webhooks and CSI (Critical System Inventory) IDs to link client systems with their respective approval policies.
- **Gateway Simulation**: Built-in testing tools to verify API request payloads and response structures.
- **Enterprise Authentication**: Secure mock login supporting geographic regions (APAC, NAM, EMEA) and standard SOEID credentials.

## 🛠 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/) (built on Radix UI)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Persistence**: Custom Client-side Persistence Engine using `LocalStorage`.
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📂 Project Structure

- `src/app/`: Contains the application's pages and the `/api/approval` mock gateway.
- `src/components/layout/`: Core application shell and navigation logic.
- `src/components/ui/`: Reusable primitive components (buttons, cards, inputs, etc.).
- `src/lib/`: Business logic, types, and the `PersistenceEngine`.
- `src/hooks/`: Custom React hooks for UI interactions and state management.

## 🚦 Getting Started

1. **Authentication**: Sign in using your enterprise SOEID. Choose your geographic region to customize the gateway context.
2. **Setup Policies**: Go to the **Policy Management** tab to define the rules governing your requests.
3. **Register Systems**: In the **Callbacks** section, register your client application by providing its Client ID and associating it with a Policy ID.
4. **Trigger Requests**: Use the dashboard simulation or POST to `/api/approval` to see the gateway in action.

## 💻 Development

### Bypassing Login
For local development and rapid prototyping, you can bypass the authentication screen by setting the following in your environment:
`NEXT_PUBLIC_DISABLE_LOGIN=true`

---
*AuthFlow is a secure-by-design prototype. Data is currently stored locally in your browser for demonstration purposes.*
