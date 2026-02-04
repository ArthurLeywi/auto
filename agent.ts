export type AgentRole = "agent" | "admin" | "manager" | "owner";
export type AgentStatus = "active" | "inactive";

export interface Agent {
  id: string | number;
  name: string;
  email: string;
  mobile_number: string;
  role: AgentRole;
  status: AgentStatus;
  created_at?: string;
  updated_at?: string;
}

export interface AgentFormData {
  name: string;
  email: string;
  mobile_number: string;
  password: string;
  role: AgentRole;
  status?: AgentStatus;
}

export interface AgentsResponse {
  success: boolean;
  message?: string;
  data?: Agent[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AgentResponse {
  success: boolean;
  message?: string;
  data?: Agent;
}
