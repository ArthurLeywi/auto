export interface PlanFeatures {
  api?: boolean;
  drip?: boolean;
  sla?: boolean;
  [key: string]: boolean | undefined;
}

export interface Plan {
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

export interface CurrentPlanResponse {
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

export interface ChangePlanRequest {
  plan_id: number;
}

export interface ChangePlanResponse {
  success: boolean;
  message: string;
}

export interface CreatePaymentRequest {
  plan_id: number;
  quantity?: number;
}

export interface CreatePaymentResponse {
  success: boolean;
  order: {
    id: string;
    entity: string;
    amount: number;
    amount_paid: number;
    amount_due: number;
    currency: string;
    receipt: string;
    status: string;
    attempts: number;
    created_at: number;
    notes: any[];
  };
  pricing: {
    base_amount: number;
    tax_percent: number;
    tax_amount: number;
    total: number;
    billing_cycle: string;
  };
}

export interface VerifyPaymentRequest {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
}
