import type { PlanFeatures } from "./plan";

export interface ProfileData {
  id: number;
  name: string;
  email: string;
  mobile_number: string;
  country: string;
  state: string;
  company_name: string;
  company_description: string;
  company_size: string;
  industry: string;
  website_url: string | null;
  timezone: string;
  plan: string;
  status: string;
  created_at: string;
  updated_at: string;
}

/**
 * Profile update payload
 */
export interface UpdateProfilePayload {
  name?: string;
  mobile_number?: string;
}

/**
 * Plan data from API
 */
export interface PlanData {
  id: number;
  name: string;
  currency: string;
  tax_percent: string;
  billing_cycle: "monthly" | "quarterly" | "yearly";
  amount: number;
  max_sub_users: number;
  max_attributes: number;
  max_storage_gb: number;
  features: PlanFeatures;
  created_at: string;
}

/**
 * Change plan payload
 */
export interface ChangePlanPayload {
  plan_id: number;
}
