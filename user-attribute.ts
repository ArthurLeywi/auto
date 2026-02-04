export interface UserAttribute {
  attribute_id?: number | string;
  id?: number | string;
  key: string;
  label: string;
  attribute_key?: string;
  attribute_label?: string;
  type: "text" | "number" | "date" | "boolean" | string;
  editable: boolean;
  is_custom: boolean;
}

// Attribute value for a contact (combines attribute definition with its value)
export interface ContactAttributeValue {
  attribute_key: string;
  label: string;
  type: string;
  value: string | null;
}

export interface CreateUserAttributePayload {
  attribute_key: string;
  attribute_label: string;
  type: string;
}

export interface UpdateUserAttributePayload {
  attribute_id: string;
  attribute_label: string;
  type: string;
}

export const ATTRIBUTE_TYPES = [
  { value: "text", label: "Text" },
  { value: "number", label: "Number" },
  { value: "date", label: "Date" },
  { value: "boolean", label: "Yes/No" },
] as const;
