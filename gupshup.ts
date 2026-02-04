export interface GupshupAppPayload {
  name: string;
}


export interface GupshupAppResponse {
  success: boolean;
  message?: string;
  appId?: string;
  onboarding?: {
    url: string;
    reused: boolean;
    expiresAt: string;
  };
}
