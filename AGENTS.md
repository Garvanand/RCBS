## Project Summary
The Resident Banking India System (RBIS) is a high-fidelity simulation of a production banking system localized for the Indian market. It handles user onboarding (KYC with PAN/Aadhar), account management, idempotent transactions (UPI/NEFT/IMPS), and fraud detection. The system is designed to handle real-world constraints like concurrency, failure recovery, and RBI regulatory compliance through a multi-agent AI architecture.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Styling**: Tailwind CSS
- **State Management**: React Server Components & Supabase Realtime

## Architecture
- **Core Banking Logic**: Centralized in service classes/functions using SQL transactions for data integrity, adhering to RBI core banking standards.
- **AI Agents**:
    - **Fraud Agent**: Monitors UPI and NEFT transactions for suspicious patterns common in the Indian fintech space.
    - **Compliance Agent**: Enforces RBI guidelines, account states, and KYC rules.
    - **Load Agent**: Manages system throughput.
    - **Observer Agent**: Monitors system health and triggers recovery.
- **Database**: PostgreSQL with strict constraints, immutable transaction logs, and audit trails.

## User Preferences
- Senior fintech architecture approach.
- Focus on realism and failure scenarios over UI.
- AI agents as first-class components.
- Localized for India (INR currency, en-IN formatting, RBI regulations).

## Project Guidelines
- Use idempotent transaction keys for all financial operations.
- Ensure all balance updates are wrapped in SQL transactions.
- Maintain immutable logs for all state changes.
- Implement soft deletes where appropriate.
- Follow RBI circulars for transaction limits and funds availability.

## Common Patterns
- **Idempotency**: Check `idempotency_key` before processing transactions.
- **Concurrency**: Use `SELECT FOR UPDATE` when updating balances.
- **Audit**: Every action must be recorded in `audit_logs`.
- **Formatting**: Always use `en-IN` locale for currency and number formatting.
