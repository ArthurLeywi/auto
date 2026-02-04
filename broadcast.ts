import type { OptedInStatus, IncomingBlockedStatus } from "./contact/contact.constants";

// ==========================
// ATTRIBUTE OPERATOR CONSTANTS
// ==========================

export const ATTRIBUTE_OPERATOR = {
  IS: "is",
  IS_NOT: "is_not",
  CONTAINS: "contains",
  NOT_CONTAINS: "not_contains",
  HAS: "has",
  HAS_NOT: "has_not",
} as const;

export type AttributeOperator = typeof ATTRIBUTE_OPERATOR[keyof typeof ATTRIBUTE_OPERATOR];

export interface Broadcast {
  id?: number;
  broadcast_id: string;
  name: string;
  template_id?: string;
  template_name?: string;
  status: "live" | "sent" | "scheduled" | "stopped" | "paused" | "pending" | "failed" | "queued";
  total_contact?: number;
  total_recipients?: number;
  delivered?: number;
  read?: number;
  clicked?: number;
  sent_count?: number;
  delivered_count?: number;
  read_count?: number;
  clicked_count?: number;
  replied_count?: number;
  failed?: number;
  failed_count?: number;
  total_credit_usage?: number | string;
  scheduled_at?: string;
  sent_at?: string;
  created_at?: string;
  updated_at?: string;
  // Display fields
  date?: string;
  time?: string;
  message?: string;
  scheduled?: boolean;
  // Campaign metadata
  type?: "broadcast" | "csv" | "qr" | "api";
  element_name?: string;
  created_by?: string;
  tags?: string[];
  attributes?: Record<string, any>;
  templateParams?: string[];
  target_meta?: {
    audienceFilters?: AudienceFilters;
    filteredContactCount?: number;
    campaign_type?: string;
    // Template data for broadcast campaigns
    template?: {
      element_name?: string;
      template_name?: string;
      language_code?: string;
      category?: string;
      template_type?: string;
      container_meta?: any;
      variable_mapping?: Record<string, VariableMapping>;
      media_url?: string | null;
    };
  };
  payload?: {
    variable_mapping?: Record<string, VariableMapping>;
    media_url?: string | null;
    template_params?: string[];
    media?: {
      url?: string;
      type?: string;
      [key: string]: any;
    };
    message?: string; // For API campaigns
  };
  schedule_type?: "scheduled" | "immediate";
  retry_attempts?: number;
  retry_time?: number;
  customer_id?: number;
}

export interface BroadcastStats {
  total: number;
  live: number;
  sent: number;
  scheduled: number;
}

export interface BroadcastParams {
  customer_id: string;
  page?: number;
  limit?: number;
  status?: string;
}

export interface CreateBroadcastPayload {
  customer_id: string;
  name: string;
  template_id: string;
  group_ids: string[];
  scheduled_at?: string;
}

export interface CreateCsvCampaignPayload {
  element_name: string;
  total_contact: number;
  attribute_map: string; // JSON string: {"FullName":"name","Mobile":"mobile"}
  default_country_code: string;
  payload: string; // JSON string: {"template_id":"promo_01","language_code":"en","variable_mapping":{...}}
  schedule_type: "immediate" | "scheduled";
  scheduled_at?: string; // Format: "2026-01-30 10:00:00"
}

export interface BroadcastListResponse {
  broadcasts: Broadcast[];
  total?: number;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}


// Wizard Types
export interface RetryItem {
  hours: number;
  minutes: number;
}

export interface AttributeGroup {
  id: number;
  attribute: string;
  operator: string;
  value: string;
  connector: "and" | "or";
}

export interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

export interface VariableMapping {
  attributes: { key: string; fallback: string }[];
  customValue: string;
}

export interface AudienceFilters {
  lastSeenOption: string;
  lastSeenDateRange: DateRange;
  createdAtOption: string;
  createdAtDateRange: DateRange;
  optedIn: OptedInStatus;
  incomingBlocked: IncomingBlockedStatus;
  readStatus: string;
  attributeGroups: AttributeGroup[];
}

export interface CostBreakdown {
  countryName: string;
  userCount: number;
  price: number;
}

export interface TimezoneOption {
  value: string;
  label: string;
}

/**
 * Country-wise contact count from API
 * Used for cost calculation without fetching full contact list
 */
export interface CountryCount {
  _id: string;      // Country code: "IN", "NG", "US" or dial code
  count: number;    // Number of contacts in this country
}

/**
 * API response for filtered audience
 */
export interface FilteredAudienceResponse {
  total: number;
  groupedUsers: CountryCount[];
}
