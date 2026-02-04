export interface Group {
  group_id: string;
  group_name: string;
  contact_count: number;
  created_at: string;
}

export interface GroupParams {
  page?: number;
  limit?: number;
}

export interface CreateGroupPayload {
  group_name: string;
  contact_ids?: string[];
}

export interface UpdateGroupPayload {
  group_id: string;
  group_name: string;
}
