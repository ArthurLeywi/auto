export type DripStatusFilter = "all" | "active" | "inactive" | "draft";

export interface DripTrigger {
  type: "tag_added" | "tag_removed";
  tag_id?: number;
}

export interface DripParameter {
  key: string;
  value: string;
  fallback?: string;
}

export interface DripTemplate {
  element_name?: string;
  id?: string | number;
  data?: string;
  container_meta?: {
    data?: string;
    sampleText?: string;
    mediaUrl?: string;
  };
  template_type?: string;
}

export interface DripStep {
  step_name: string;
  step_type: "delay" | "action";
  step_order?: number;
  delay_value: number;
  delay_unit: "minutes" | "hours" | "days" | "exact_date";
  exact_date?: string;
  action_type?: "send_template" | "send_message" | "apply_tag" | "remove_tag";
  template?: DripTemplate | null;
  tag_ids?: number[];
  tag_names?: string[];
  parameters?: DripParameter[];
  variable_mapping?: Record<string, { attributes: { key: string; fallback: string }[]; customValue: string }>;
}

export interface DripSettings {
  allow_once: boolean;
  continue_after_delivery: boolean;
  max_attempts: number;
  retry_delay_minutes: number;
}

export interface Drip {
  id: string | number;
  drip_id?: string | number;
  name?: string;
  drip_name: string;
  description?: string;
  drip_description?: string;
  status: string;
  stepCount?: number;
  contactCount?: number;
  contact_count?: number;
  enrolled?: number;
  enrolled_count?: number;
  completed?: number;
  completed_count?: number;
  goal_count?: number;
  created_at?: string;
  steps?: DripStep[];
  triggers?: DripTrigger[];
  tag?: number[];
  tags?: number[];
  max_attempts?: number;
  retry_delay_minutes?: number;
  allow_once?: boolean;
  continue_after_delivery?: boolean;
  customer_id?: number;
}

export interface DripFilterCounts {
  all: number;
  active: number;
  inactive: number;
  draft: number;
}
