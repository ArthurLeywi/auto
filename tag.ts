export interface Tag {
  id: number;
  tag: string;
  created_at: string;
  color?: string;
  // Alternative field names from different API responses
  tag_id?: number;
  tag_name?: string;
  tagName?: string;
}

export interface CreateTagPayload {
  tag: string;
}

// Utility functions for Tag operations
export const getTagId = (tag: Tag) => String(tag.id);
export const getTagName = (tag: Tag) => tag.tag;
export const getTagColor = (tag: Tag) => tag.color || "#0AA89E";
