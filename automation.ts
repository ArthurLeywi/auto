export type DayOfWeek = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface WorkingHours {
  day: DayOfWeek;
  isOpen: boolean;
  startTime?: string; // HH:mm format
  endTime?: string; // HH:mm format
}

export interface AutomationSettings {
  id?: string;
  timezone: string;
  workingHours: WorkingHours[];
  
  // Welcome message
  welcomeMessageEnabled: boolean;
  welcomeMessage: string;
  
  // Off hours message
  offHoursMessageEnabled: boolean;
  offHoursMessage: string;
  
  // Auto resolve
  autoResolveEnabled: boolean;
  autoResolveAfterHours: number; // hours
  
  createdAt?: string;
  updatedAt?: string;
}

export interface AutomationResponse {
  success: boolean;
  data?: AutomationSettings;
  message?: string;
}

export interface WorkingHoursCheckResponse {
  isWithinWorkingHours: boolean;
  timezone: string;
  currentTime: string;
}
