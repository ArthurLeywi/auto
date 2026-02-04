/**
 * Socket.io related type definitions for real-time communication
 * @see Requirements 4.5, 7.1
 */

/**
 * Socket connection status
 */
export type SocketStatus = "disconnected" | "connecting" | "connected";

/**
 * Payload received from the `newMessage` socket event
 * Contains all data needed to display a new message in the chat
 */
export interface NewMessagePayload {
  contact_id: number;
  customer_id: number;
  unread_count: number;
  sender_type: "guest" | "agent";
  message_type: string;
  content: string;
  media_url: string | null;
  sent_at: string;
  status: string;
  external_message_id: string;
}

/**
 * Payload received from the `newMessageAlert` socket event
 * Contains data for displaying toast notifications
 */
export interface NewMessageAlertPayload {
  contact_id: number;
  name: string;
  content: string;
  type: string;
  time: string;
}

/**
 * Represents a message that has been optimistically added to the UI
 * before server confirmation. Used for immediate UI feedback.
 * @see Requirement 7.1
 */
export interface OptimisticMessage {
  temp_id: string;
  contact_id: string;
  content: string;
  message_type: string;
  direction: "outbound";
  status: "sending" | "sent" | "failed";
  sent_at: string;
  media_url?: string;
}
