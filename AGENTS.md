## Project Summary
The Resident Consumer Banking System (RCBS) is a high-fidelity simulation of a production banking system. It handles user onboarding (KYC), account management, idempotent transactions, and fraud detection. The system is designed to handle real-world constraints like concurrency, failure recovery, and regulatory compliance through a multi-agent AI architecture.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Styling**: Tailwind CSS
- **State Management**: React Server Components & Supabase Realtime

## Architecture
- **Core Banking Logic**: Centralized in service classes/functions using SQL transactions for data integrity.
- **AI Agents**:
    - **Fraud Agent**: Monitors transactions for suspicious patterns.
    - **Compliance Agent**: Enforces account states and KYC rules.
    - **Load Agent**: Manages system throughput.
    - **Observer Agent**: Monitors system health and triggers recovery.
- **Database**: PostgreSQL with strict constraints, immutable transaction logs, and audit trails.

## User Preferences
- Senior fintech architecture approach.
- Focus on realism and failure scenarios over UI.
- AI agents as first-class components.

## Project Guidelines
- Use idempotent transaction keys for all financial operations.
- Ensure all balance updates are wrapped in SQL transactions.
- Maintain immutable logs for all state changes.
- Implement soft deletes where appropriate.

## Common Patterns
- **Idempotency**: Check `idempotency_key` before processing transactions.
- **Concurrency**: Use `SELECT FOR UPDATE` when updating balances.
- **Audit**: Every action must be recorded in `audit_logs`.
