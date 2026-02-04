/**
 * WABA (WhatsApp Business API) types
 */

/**
 * WABA information for the authenticated user.
 */
export interface WabaInfo {
  id: number;
  customer_id: number;
  phone: string;
  verified_name: string;
  vertical: string;

  // Strongly typed status fields
  account_status: "active" | "pending" | "suspended" | "NOT_LIVE" | "CONNECTED" | "PENDING";
  docker_status: "running" | "stopped";
  phone_quality: "green" | "yellow" | "red";

  messaging_limit: string;
  can_send_message: boolean;
  throughput: string;

  timezone: string;
  ownership_type: "business" | "personal";
  mm_lite_status: "enabled" | "disabled";

  created_at: string;
  updated_at: string;
}

/**
 * WABA application status
 */
export type WabaApplicationStatus = "pending" | "approved" | "rejected" | "not_applied";
