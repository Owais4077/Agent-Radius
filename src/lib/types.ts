export type UserRole = 'REALTOR' | 'TEAM_MANAGER' | 'BROKERAGE_ADMIN' | 'ISA' | 'SUPER_ADMIN';

export type LeadType = 'BUYER' | 'SELLER';

export type LeadStatus =
  | 'NEW'
  | 'ASSIGNED'
  | 'CONTACTED'
  | 'QUALIFIED'
  | 'APPOINTMENT_SCHEDULED'
  | 'CALL_TRANSFERRED'
  | 'UNDER_CONTRACT'
  | 'CLOSED'
  | 'LOST'
  | 'DISPUTED';

export type LeadSource = 'GOOGLE_ADS' | 'FACEBOOK_ADS' | 'WEBSITE_FORM' | 'EXPIRED_LISTINGS' | 'OUTREACH';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  brokerageName?: string;
  licenseNumber?: string;
  licenseState?: string;
  planId?: string;
  targetZips?: string[];
  status: 'ACTIVE' | 'PENDING_VERIFICATION' | 'SUSPENDED';
  createdAt: string;
}

export interface Lead {
  id: string;
  leadType: LeadType;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  zipCode: string;
  intent: string;
  timeline: string;
  budgetOrValue: string;
  financingStatus: string;
  propertyType?: string;
  source: LeadSource;
  campaignId?: string;
  consentCaptured: boolean;
  consentTimestamp: string;
  consentNotice: string;
  status: LeadStatus;
  qualificationNotes?: string;
  isaNotes?: string;
  assignedAgentId?: string;
  assignedAgentName?: string;
  assignedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface QualificationRecord {
  leadId: string;
  isaId: string;
  isaName: string;
  intentConfirmed: boolean;
  timeline: string;
  budgetVerified: string;
  preApproved: boolean;
  motivation: string;
  decisionMaker: boolean;
  callOutcome: 'QUALIFIED' | 'CALLBACK_REQUESTED' | 'NO_ANSWER' | 'WRONG_NUMBER' | 'NOT_INTERESTED' | 'DISQUALIFIED' | 'TRANSFERRED';
  notes: string;
  score: number; // 0 - 100
  completedAt: string;
}

export interface Appointment {
  id: string;
  leadId: string;
  prospectName: string;
  prospectPhone: string;
  prospectEmail: string;
  agentId: string;
  agentName: string;
  scheduledTime: string;
  timeZone: string;
  meetingType: 'PHONE_CONSULTATION' | 'IN_PERSON_VIEWING' | 'LISTING_PRESENTATION' | 'VIRTUAL_MEETING';
  status: 'SCHEDULED' | 'CONFIRMED' | 'COMPLETED' | 'RESCHEDULED' | 'NO_SHOW' | 'CANCELLED';
  notes: string;
  createdAt: string;
}

export interface CallTransferRecord {
  id: string;
  leadId: string;
  prospectName: string;
  isaId: string;
  isaName: string;
  agentId: string;
  agentName: string;
  agentPhone: string;
  durationSeconds: number;
  transferOutcome: 'CONNECTED_WARM' | 'AGENT_NO_ANSWER' | 'AGENT_BUSY' | 'PROSPECT_DROPPED' | 'FAILED';
  recordingNoticeGiven: boolean;
  timestamp: string;
  notes: string;
}

export interface ReferralRecord {
  id: string;
  leadId: string;
  prospectName: string;
  agentId: string;
  agentName: string;
  brokerageName: string;
  propertyAddress: string;
  contractDate: string;
  projectedCloseDate?: string;
  actualCloseDate?: string;
  salePrice: number;
  grossCommissionPercentage: number;
  grossCommissionAmount: number;
  referralPercentage: number;
  referralFeeDue: number;
  status: 'PENDING_CLOSING' | 'CLOSED_PENDING_INVOICE' | 'INVOICED' | 'PAID' | 'DISPUTED';
  agreementVersion: string;
  invoiceNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Territory {
  zipCode: string;
  city: string;
  state: string;
  county: string;
  activeAgents: number;
  maxCapacity: number;
  status: 'AVAILABLE' | 'LIMITED' | 'RESERVED' | 'WAITLIST';
  medianHomePrice?: string;
  monthlyLeadAverage?: number;
}

export interface PlanConfig {
  id: string;
  name: string;
  tagline: string;
  setupFee: number;
  monthlyFee: number;
  agentCapacity: number;
  advertisedReferralPercentage: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  status: 'ACTIVE' | 'ARCHIVED';
  updatedAt: string;
}

export interface DisputeCase {
  id: string;
  leadId: string;
  prospectName: string;
  agentId: string;
  agentName: string;
  reason: 'INVALID_PHONE_NUMBER' | 'OUT_OF_SERVICE_AREA' | 'DUPLICATE_LEAD' | 'NOT_LOOKING_TO_TRANSACT' | 'ALREADY_REPRESENTED';
  evidence: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED_CREDITED' | 'REJECTED';
  submittedAt: string;
  resolvedAt?: string;
  resolutionNotes?: string;
  creditedAmount?: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: 'LEAD' | 'USER' | 'PLAN' | 'TERRITORY' | 'REFERRAL' | 'DISPUTE';
  entityId: string;
  details: string;
}
