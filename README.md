# Agent Radius — Real Estate Lead Generation & Referral Platform

A modern, production-ready full-stack web platform built for **Agent Radius**, a US-based real estate lead generation, ISA qualification, and broker-to-broker referral network.

> **Crucial Business Model Distinction:** Agent Radius is **NOT** a consumer property listing search website like Zillow or Realtor.com. It is a B2B client acquisition, ISA qualification, live call transfer, and referral accounting platform engineered for licensed US realtors, sales teams, and brokerages.

---

## 🏗️ Architecture & Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server-Side Rendering, React 18, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with a custom design system:
  - Deep Navy (`#10243A`)
  - Forest Green (`#1C6E61`)
  - Warm Amber (`#E7A84B`)
  - Light Slate Neutral (`#F8FAFC`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State & Data Models**: Full relational data structures modeling Users, Leads, Qualifications, Appointments, Call Transfers, Referral Agreements, ZIP Territories, Disputes, and Audit Logs.
- **RESTful API Layer**: Next.js App Router API endpoints (`/api/leads`, `/api/plans`, `/api/territories`, `/api/disputes`).
- **Compliance & Legal**: Draft legal frameworks for US counsel review covering TCPA 1-to-1 express written consent, RESPA Section 8 cooperative broker referrals, and state licensing verification.

---

## 🚀 Quick Start & Local Development

### 1. Prerequisites
- Node.js 18+ (tested on Node v20/v26)
- npm 9+

### 2. Install Dependencies & Build
```bash
# Install packages
npm install

# Run automated integration test suite (verifies all 20 public pages, portals, and APIs)
npm test

# Run development server
npm run dev

# Build and launch production server
npm run build
npm start
```
The application will be live at `http://localhost:3000`.

---

## 🌐 Complete Route Map

### 1. Public Marketing Website
- `/`: **Homepage** — Hero with direct value proposition, interactive ZIP code lookup, multi-channel lead generation breakdown, buyer & seller lead streams, ISA double-verification process, tailored benefits (Realtor, Teams, Brokerage), reference pricing preview, FAQs, and trust disclosures.
- `/how-it-works`: **How It Works** — 6-stage visual pipeline diagram, ISA 5-point qualification rubric, and 3-way warm call transfer protocol.
- `/pricing`: **Pricing & Plans** — Configurable packages (Realtor $499, Teams $4,499, Brokerage $12,999), feature matrix, reference legal disclaimers, and interactive ROI / net commission calculator.
- `/coverage`: **ZIP Territory Coverage** — Live searchable database of US metro ZIP codes with capacity indicators (`AVAILABLE`, `LIMITED`, `RESERVED`) and direct reservation links.
- `/about`: **About Us** — Transparent company vision, operating principles, and zero-fabrication trust standards.
- `/faq`: **FAQ** — Searchable knowledge base answering questions on lead exclusivity, live transfers, cancellation, RESPA, and disputes.
- `/contact`: **Contact Us** — Sales and territory consultation form with live validation and office details.
- `/privacy`: **Privacy Policy** — Draft TCPA, DNC suppression, and data privacy document for US attorney review.
- `/terms`: **Terms & Conditions** — Draft terms covering broker referral agreements, non-guarantees, and service obligations.
- `/refund-policy`: **Refund & Cancellation Policy** — Transparent rules for setup fees, monthly renewal notice, and 48-hour lead replacement credits.
- `/cookie-policy`: **Cookie Policy** — Tracking disclosures for authentication and advertising attribution.

### 2. Authentication & Onboarding
- `/login`: **Member Sign In** — Secure role-based login with one-click demo role switchers for Realtor, ISA, and Super Admin.
- `/register`: **Agent Onboarding Wizard** — 5-step registration:
  1. Territory Plan Selection
  2. State Real Estate Licensure & Brokerage Verification
  3. Target US ZIP Code Territory Allocation
  4. Cooperative Broker Referral Agreement Review & E-Signature
  5. Order Summary & Encrypted Checkout

### 3. Operational Dashboards
- `/portal/realtor`: **Realtor Portal**
  - KPI overview cards (Total Leads, ISA Verified, Under Contract, Accrued Referral Obligations)
  - Multi-filter lead table (Status, Lead Type, ZIP code)
  - Interactive Lead Details Drawer with full ISA intake notes and TCPA consent metadata
  - Lead Dispute Workflow (submit evidence for replacement credit within 48 hours)
  - Transaction & Referral Tracker (record Under Contract / Closed milestones with 25% referral calculation)
  - Protected ZIP Territory Status
- `/portal/isa`: **Inside Sales Agent (ISA) Portal**
  - Inbound prospect queue
  - Active prospect screening and live dialing console
  - 3-Way Warm Call Transfer engine with agent availability check and whisper briefing simulation
  - Standardized qualification rubric (Intent, Timeline, Budget, Financing, Decision-Maker)
  - Daily productivity metrics (Assigned, Reached, Qualified, Transferred, Booked)
- `/portal/admin`: **Super Administrator Operations Desk**
  - Executive overview cards (Subscriptions, Total Leads, Qualified Volume, Accrued Referral Fees)
  - **Dynamic Pricing & Plan Editor**: Modify setup fees, monthly fees, seat limits, and referral rates in real time without code changes!
  - Territory & ZIP Code Capacity Manager: Add ZIP codes, adjust agent limits, and toggle availability
  - Lead Operations Desk: Inspect lead sources, consent records, and reassign agents
  - Dispute Resolution Desk: Review evidence and grant replacement credits
  - User Licensure Governance: Verify state real estate license credentials
  - Tamper-Evident System Audit Trail with timestamps, actors, and detailed change logs

---

## 🔒 Security, Compliance & Legal Architecture

1. **TCPA Consent Tracking**: Every lead captured records exact 1-to-1 written consent language, source attribution, IP address, and timestamp.
2. **RESPA Section 8 Compliance**: Referral calculations and agreements are structured strictly as cooperative broker-to-broker referral contracts with W-9 collection prior to closing disbursements.
3. **Draft Legal Status**: All legal documents (`/privacy`, `/terms`, `/refund-policy`, `/cookie-policy`) are explicitly designated as draft documents requiring ratification by licensed US real estate counsel.
4. **Data Privacy**: No multi-party data selling; leads are strictly routed to the designated territory subscriber.
5. **Audit Logging**: Sensitive administrative actions (pricing updates, territory locks, dispute approvals) generate immutable audit records.
