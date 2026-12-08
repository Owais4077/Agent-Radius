import {
  User,
  Lead,
  QualificationRecord,
  Appointment,
  CallTransferRecord,
  ReferralRecord,
  Territory,
  PlanConfig,
  DisputeCase,
  AuditLogEntry
} from './types';

// Initial Mock / Seed Data adhering strictly to PRD specs:
// Distinctly labeled as reference / operational sample records.
// No fake customer claims, no fabricated reviews.

export const INITIAL_PLANS: PlanConfig[] = [
  {
    id: 'plan_realtor',
    name: 'Realtor Plan',
    tagline: 'Ideal for solo top-producing agents wanting exclusive ZIP code presence.',
    setupFee: 499,
    monthlyFee: 499,
    agentCapacity: 1,
    advertisedReferralPercentage: 25,
    description: 'Pre-screened, double-verified buyer and seller leads in your designated ZIP codes connected via live warm calls.',
    features: [
      '1 Licensed Agent Seat',
      'Up to 3 Primary Target ZIP Codes',
      'Diligent Screening by Expert ISAs',
      'Live Warm Call Transfers (Mon-Sat 8am-7pm CST)',
      '100% Setup Fee Credited Back After 1st Closing ($499 Credit)',
      'Direct Calendar Appointment Booking',
      'Realtor Portal & Closing Referral Ledger',
      'Lead Dispute & Replacement Credit Guarantee'
    ],
    isPopular: false,
    status: 'ACTIVE',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'plan_teams',
    name: 'Teams Plan',
    tagline: 'Built for high-volume sales teams and boutique multi-agent groups.',
    setupFee: 4999,
    monthlyFee: 4999,
    agentCapacity: 10,
    advertisedReferralPercentage: 25,
    description: 'Territory expansion, team lead routing, ISA call prioritization, and team manager oversight.',
    features: [
      'Up to 10 Licensed Active Agents',
      'Up to 15 Target ZIP Codes / Territory Radius',
      'Configurable Round-Robin Lead Routing',
      'ISA Live Warm Transfers & Direct Booking',
      '100% Setup Fee Credited Back After 10 Closings ($4,999 Credit)',
      'Team Lead Dispute & Credit Protection',
      'Team Performance & Conversion Metrics',
      'Custom CRM Webhook & Export Support'
    ],
    isPopular: true,
    status: 'ACTIVE',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'plan_brokerage',
    name: 'Brokerage Plan',
    tagline: 'Enterprise territory dominance for regional brokerages and offices.',
    setupFee: 12499,
    monthlyFee: 12499,
    agentCapacity: 30,
    advertisedReferralPercentage: 20,
    description: 'Comprehensive metro-wide territory coverage, multi-branch lead assignment, and brokerage compliance.',
    features: [
      'Up to 30 Licensed Active Agents (Expandable)',
      'County-Wide / Multi-Metro ZIP Coverage',
      'Brokerage Master Dashboard & Sub-Team Roster',
      'Custom ISA Qualification Scripting',
      '100% Setup Fee Credited Back After 30 Closings ($12,499 Credit)',
      'Brokerage Compliance & Referral Accounting (20% Broker / 25% Agent)',
      'Dedicated Account Director & Weekly Strategy Call',
      'SLA-Backed Live Transfer Guarantee'
    ],
    isPopular: false,
    status: 'ACTIVE',
    updatedAt: new Date().toISOString()
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'usr_realtor_1',
    email: 'agent.sarah@premierproperties.com',
    name: 'Sarah Jenkins',
    role: 'REALTOR',
    phone: '(512) 555-0142',
    brokerageName: 'Premier Austin Realty',
    licenseNumber: 'TX-742918',
    licenseState: 'TX',
    planId: 'plan_realtor',
    targetZips: ['78701', '78702', '78704'],
    status: 'ACTIVE',
    createdAt: '2026-01-15T09:00:00Z'
  },
  {
    id: 'usr_isa_1',
    email: 'isa.marcus@agentradius.com',
    name: 'Marcus Vance (Senior ISA)',
    role: 'ISA',
    phone: '(800) 555-0199',
    status: 'ACTIVE',
    createdAt: '2025-11-01T08:00:00Z'
  },
  {
    id: 'usr_admin_1',
    email: 'admin@agentradius.com',
    name: 'Executive Operations',
    role: 'SUPER_ADMIN',
    phone: '(800) 555-0100',
    status: 'ACTIVE',
    createdAt: '2025-08-01T08:00:00Z'
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead_1001',
    leadType: 'SELLER',
    firstName: 'Robert',
    lastName: 'Chen',
    phone: '(512) 555-8392',
    email: 'robert.chen77@example.com',
    city: 'Austin',
    state: 'TX',
    zipCode: '78704',
    intent: 'Downsizing 4-bedroom single family home to a condo. Wants market valuation.',
    timeline: 'Within 30 to 60 days',
    budgetOrValue: '$780,000 - $850,000',
    financingStatus: 'Owns home outright (Free & Clear)',
    propertyType: 'Single Family Residence',
    source: 'GOOGLE_ADS',
    campaignId: 'TX-AUSTIN-SELLERS-Q1',
    consentCaptured: true,
    consentTimestamp: '2026-05-10T14:22:10Z',
    consentNotice: '1-to-1 express written consent recorded under TCPA guidelines with verified timestamp.',
    status: 'QUALIFIED',
    qualificationNotes: 'ISA Marcus verified intent and ownership on Travis County CAD. Urgent motivation to close before July.',
    isaNotes: 'Confirmed ready for consultation. Prefers weekday afternoon call.',
    assignedAgentId: 'usr_realtor_1',
    assignedAgentName: 'Sarah Jenkins',
    assignedAt: '2026-05-10T15:00:00Z',
    createdAt: '2026-05-10T14:22:10Z',
    updatedAt: '2026-05-10T15:15:00Z'
  },
  {
    id: 'lead_1002',
    leadType: 'BUYER',
    firstName: 'Amanda & David',
    lastName: 'Miller',
    phone: '(512) 555-2741',
    email: 'david.miller84@example.com',
    city: 'Austin',
    state: 'TX',
    zipCode: '78701',
    intent: 'First-time home buyer relocating from Chicago for tech role. Wants 2-bed downtown condo.',
    timeline: 'Immediately (Currently staying in corporate housing)',
    budgetOrValue: '$550,000 - $625,000',
    financingStatus: 'Pre-Approved with Chase Bank (Conventional 20% down)',
    propertyType: 'Condominium',
    source: 'FACEBOOK_ADS',
    campaignId: 'RELOCATION-AUSTIN-DOWNTOWN',
    consentCaptured: true,
    consentTimestamp: '2026-05-11T10:15:00Z',
    consentNotice: 'Digital consent form submission with IP, timestamp and TCPA disclaimer.',
    status: 'APPOINTMENT_SCHEDULED',
    qualificationNotes: 'Double-verified by ISA Marcus. Pre-approval letter viewed and verified.',
    assignedAgentId: 'usr_realtor_1',
    assignedAgentName: 'Sarah Jenkins',
    assignedAt: '2026-05-11T10:45:00Z',
    createdAt: '2026-05-11T10:15:00Z',
    updatedAt: '2026-05-11T11:00:00Z'
  },
  {
    id: 'lead_1003',
    leadType: 'SELLER',
    firstName: 'Elena',
    lastName: 'Rodriguez',
    phone: '(512) 555-9120',
    email: 'elena.r.austin@example.com',
    city: 'Austin',
    state: 'TX',
    zipCode: '78702',
    intent: 'Inherited East Austin bungalow, looking for an experienced local listing agent.',
    timeline: '1 to 3 months',
    budgetOrValue: '$650,000',
    financingStatus: 'Probate completed, sole heir',
    propertyType: 'Single Family Residence',
    source: 'WEBSITE_FORM',
    campaignId: 'ORGANIC-DIRECT',
    consentCaptured: true,
    consentTimestamp: '2026-05-12T08:30:00Z',
    consentNotice: 'Direct web submission with TCPA checkbox.',
    status: 'CALL_TRANSFERRED',
    qualificationNotes: 'ISA live warm-transferred to Sarah Jenkins on 05/12. Call duration 14 minutes.',
    assignedAgentId: 'usr_realtor_1',
    assignedAgentName: 'Sarah Jenkins',
    assignedAt: '2026-05-12T09:00:00Z',
    createdAt: '2026-05-12T08:30:00Z',
    updatedAt: '2026-05-12T09:15:00Z'
  },
  {
    id: 'lead_1004',
    leadType: 'BUYER',
    firstName: 'Marcus',
    lastName: 'Taylor',
    phone: '(512) 555-6671',
    email: 'marcus.t.invest@example.com',
    city: 'Austin',
    state: 'TX',
    zipCode: '78704',
    intent: 'Investor looking for duplex or multi-family for short-term rental or long-term lease.',
    timeline: '3 to 6 months',
    budgetOrValue: '$900,000 - $1,100,000',
    financingStatus: 'Cash Buyer / Verified Funds',
    propertyType: 'Multi-Family',
    source: 'GOOGLE_ADS',
    campaignId: 'TX-INVESTOR-AUSTIN',
    consentCaptured: true,
    consentTimestamp: '2026-05-14T11:05:00Z',
    consentNotice: 'Captured with TCPA disclosure.',
    status: 'UNDER_CONTRACT',
    qualificationNotes: 'High net worth client, verified bank statement proof of funds.',
    assignedAgentId: 'usr_realtor_1',
    assignedAgentName: 'Sarah Jenkins',
    assignedAt: '2026-05-14T11:30:00Z',
    createdAt: '2026-05-14T11:05:00Z',
    updatedAt: '2026-05-16T16:00:00Z'
  },
  {
    id: 'lead_1005',
    leadType: 'SELLER',
    firstName: 'James',
    lastName: 'Wilson',
    phone: '(512) 555-4309',
    email: 'jwilson.tx@example.com',
    city: 'Austin',
    state: 'TX',
    zipCode: '78701',
    intent: 'Condo listing at The Independent. Relocating to Denver.',
    timeline: '30 days',
    budgetOrValue: '$1,250,000',
    financingStatus: 'Mortgage remaining $400k',
    propertyType: 'Luxury Condominium',
    source: 'GOOGLE_ADS',
    campaignId: 'AUSTIN-LUXURY-SELLERS',
    consentCaptured: true,
    consentTimestamp: '2026-05-15T16:40:00Z',
    consentNotice: 'Express written consent verified.',
    status: 'CLOSED',
    qualificationNotes: 'ISA qualified. Closed escrow successfully.',
    assignedAgentId: 'usr_realtor_1',
    assignedAgentName: 'Sarah Jenkins',
    assignedAt: '2026-05-15T17:00:00Z',
    createdAt: '2026-05-15T16:40:00Z',
    updatedAt: '2026-05-17T18:00:00Z'
  },
  {
    id: 'lead_1006',
    leadType: 'BUYER',
    firstName: 'Sophia',
    lastName: 'Patel',
    phone: '(512) 555-7188',
    email: 'spatel.design@example.com',
    city: 'Austin',
    state: 'TX',
    zipCode: '78704',
    intent: 'Seeking craftsman or modern home near Zilker Park.',
    timeline: 'Ready to submit offers',
    budgetOrValue: '$875,000',
    financingStatus: 'Pre-Approved Wells Fargo',
    propertyType: 'Single Family Residence',
    source: 'FACEBOOK_ADS',
    campaignId: 'SOUTH-AUSTIN-BUYERS',
    consentCaptured: true,
    consentTimestamp: '2026-05-17T09:12:00Z',
    consentNotice: 'Consent recorded.',
    status: 'NEW',
    qualificationNotes: 'Awaiting ISA outbound contact attempt.',
    createdAt: '2026-05-17T09:12:00Z',
    updatedAt: '2026-05-17T09:12:00Z'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt_501',
    leadId: 'lead_1002',
    prospectName: 'Amanda & David Miller',
    prospectPhone: '(512) 555-2741',
    prospectEmail: 'david.miller84@example.com',
    agentId: 'usr_realtor_1',
    agentName: 'Sarah Jenkins',
    scheduledTime: '2026-05-20T14:00:00-05:00',
    timeZone: 'America/Chicago (CST)',
    meetingType: 'IN_PERSON_VIEWING',
    status: 'CONFIRMED',
    notes: 'Meeting at coffee shop near 2nd Street District before downtown high-rise tour.',
    createdAt: '2026-05-11T10:50:00Z'
  },
  {
    id: 'apt_502',
    leadId: 'lead_1001',
    prospectName: 'Robert Chen',
    prospectPhone: '(512) 555-8392',
    prospectEmail: 'robert.chen77@example.com',
    agentId: 'usr_realtor_1',
    agentName: 'Sarah Jenkins',
    scheduledTime: '2026-05-21T11:00:00-05:00',
    timeZone: 'America/Chicago (CST)',
    meetingType: 'LISTING_PRESENTATION',
    status: 'SCHEDULED',
    notes: 'Home walkthrough and comparative market analysis presentation.',
    createdAt: '2026-05-10T15:10:00Z'
  }
];

export const INITIAL_CALL_TRANSFERS: CallTransferRecord[] = [
  {
    id: 'trans_201',
    leadId: 'lead_1003',
    prospectName: 'Elena Rodriguez',
    isaId: 'usr_isa_1',
    isaName: 'Marcus Vance',
    agentId: 'usr_realtor_1',
    agentName: 'Sarah Jenkins',
    agentPhone: '(512) 555-0142',
    durationSeconds: 840,
    transferOutcome: 'CONNECTED_WARM',
    recordingNoticeGiven: true,
    timestamp: '2026-05-12T09:05:00Z',
    notes: 'Seamless warm transfer after briefing Sarah on inherited property details.'
  }
];

export const INITIAL_REFERRALS: ReferralRecord[] = [
  {
    id: 'ref_901',
    leadId: 'lead_1005',
    prospectName: 'James Wilson',
    agentId: 'usr_realtor_1',
    agentName: 'Sarah Jenkins',
    brokerageName: 'Premier Austin Realty',
    propertyAddress: '301 West Ave #3802, Austin, TX 78701',
    contractDate: '2026-04-02',
    actualCloseDate: '2026-05-16',
    salePrice: 1250000,
    grossCommissionPercentage: 3.0,
    grossCommissionAmount: 37500,
    referralPercentage: 25.0,
    referralFeeDue: 9375,
    status: 'CLOSED_PENDING_INVOICE',
    agreementVersion: 'v2026.1-Signed',
    invoiceNumber: 'INV-2026-049',
    createdAt: '2026-04-03T10:00:00Z',
    updatedAt: '2026-05-17T08:00:00Z'
  },
  {
    id: 'ref_902',
    leadId: 'lead_1004',
    prospectName: 'Marcus Taylor',
    agentId: 'usr_realtor_1',
    agentName: 'Sarah Jenkins',
    brokerageName: 'Premier Austin Realty',
    propertyAddress: '1904 South Congress Ave, Austin, TX 78704',
    contractDate: '2026-05-15',
    projectedCloseDate: '2026-06-20',
    salePrice: 980000,
    grossCommissionPercentage: 3.0,
    grossCommissionAmount: 29400,
    referralPercentage: 25.0,
    referralFeeDue: 7350,
    status: 'PENDING_CLOSING',
    agreementVersion: 'v2026.1-Signed',
    createdAt: '2026-05-16T12:00:00Z',
    updatedAt: '2026-05-16T12:00:00Z'
  }
];

export const INITIAL_TERRITORIES: Territory[] = [
  { zipCode: '78701', city: 'Austin', state: 'TX', county: 'Travis', activeAgents: 1, maxCapacity: 1, status: 'RESERVED', medianHomePrice: '$680,000', monthlyLeadAverage: 42 },
  { zipCode: '78702', city: 'Austin', state: 'TX', county: 'Travis', activeAgents: 1, maxCapacity: 2, status: 'LIMITED', medianHomePrice: '$640,000', monthlyLeadAverage: 38 },
  { zipCode: '78704', city: 'Austin', state: 'TX', county: 'Travis', activeAgents: 1, maxCapacity: 1, status: 'RESERVED', medianHomePrice: '$820,000', monthlyLeadAverage: 45 },
  { zipCode: '78746', city: 'West Lake Hills', state: 'TX', county: 'Travis', activeAgents: 0, maxCapacity: 1, status: 'AVAILABLE', medianHomePrice: '$1,950,000', monthlyLeadAverage: 24 },
  { zipCode: '75201', city: 'Dallas', state: 'TX', county: 'Dallas', activeAgents: 0, maxCapacity: 2, status: 'AVAILABLE', medianHomePrice: '$540,000', monthlyLeadAverage: 55 },
  { zipCode: '30301', city: 'Atlanta', state: 'GA', county: 'Fulton', activeAgents: 0, maxCapacity: 2, status: 'AVAILABLE', medianHomePrice: '$430,000', monthlyLeadAverage: 60 },
  { zipCode: '85001', city: 'Phoenix', state: 'AZ', county: 'Maricopa', activeAgents: 0, maxCapacity: 2, status: 'AVAILABLE', medianHomePrice: '$460,000', monthlyLeadAverage: 72 },
  { zipCode: '80202', city: 'Denver', state: 'CO', county: 'Denver', activeAgents: 0, maxCapacity: 1, status: 'AVAILABLE', medianHomePrice: '$590,000', monthlyLeadAverage: 40 },
  { zipCode: '33101', city: 'Miami', state: 'FL', county: 'Miami-Dade', activeAgents: 0, maxCapacity: 2, status: 'AVAILABLE', medianHomePrice: '$610,000', monthlyLeadAverage: 65 },
  { zipCode: '28202', city: 'Charlotte', state: 'NC', county: 'Mecklenburg', activeAgents: 0, maxCapacity: 2, status: 'AVAILABLE', medianHomePrice: '$415,000', monthlyLeadAverage: 48 },
  { zipCode: '98101', city: 'Seattle', state: 'WA', county: 'King', activeAgents: 0, maxCapacity: 1, status: 'AVAILABLE', medianHomePrice: '$850,000', monthlyLeadAverage: 35 },
  { zipCode: '37201', city: 'Nashville', state: 'TN', county: 'Davidson', activeAgents: 0, maxCapacity: 2, status: 'AVAILABLE', medianHomePrice: '$490,000', monthlyLeadAverage: 52 }
];

export const INITIAL_DISPUTES: DisputeCase[] = [
  {
    id: 'disp_101',
    leadId: 'lead_999',
    prospectName: 'Kenneth Brooks',
    agentId: 'usr_realtor_1',
    agentName: 'Sarah Jenkins',
    reason: 'INVALID_PHONE_NUMBER',
    evidence: 'Number rings disconnected (tri-tone error message). Call log attached showing 3 failed attempts.',
    status: 'APPROVED_CREDITED',
    submittedAt: '2026-05-02T11:00:00Z',
    resolvedAt: '2026-05-03T14:00:00Z',
    resolutionNotes: 'Carrier check confirmed disconnected line. 1 Replacement lead credit granted to Realtor account.',
    creditedAmount: 1
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud_001',
    timestamp: '2026-05-17T08:00:00Z',
    actorId: 'usr_admin_1',
    actorName: 'Operations Admin',
    actorRole: 'SUPER_ADMIN',
    action: 'TERRITORY_CAPACITY_UPDATED',
    entityType: 'TERRITORY',
    entityId: '78701',
    details: 'Max agent capacity set to 1 for exclusivity policy.'
  },
  {
    id: 'aud_002',
    timestamp: '2026-05-16T12:00:00Z',
    actorId: 'usr_realtor_1',
    actorName: 'Sarah Jenkins',
    actorRole: 'REALTOR',
    action: 'REFERRAL_MILESTONE_UPDATED',
    entityType: 'REFERRAL',
    entityId: 'ref_902',
    details: 'Contract status moved to PENDING_CLOSING for 1904 South Congress Ave ($980,000).'
  },
  {
    id: 'aud_003',
    timestamp: '2026-05-12T09:05:00Z',
    actorId: 'usr_isa_1',
    actorName: 'Marcus Vance',
    actorRole: 'ISA',
    action: 'LIVE_CALL_TRANSFER_EXECUTED',
    entityType: 'LEAD',
    entityId: 'lead_1003',
    details: 'Warm transfer connected to Sarah Jenkins (Duration: 14 mins).'
  }
];
