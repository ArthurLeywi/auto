export type AuthStatus = "unauthenticated" | "authenticated";

export interface LoginPayload {
  email: string;
  password: string;
}


export interface RegisterPayload {
  name: string;
  email: string;
  mobile_number: string;
  password: string;
  google_id?: string;
}


export interface LoginData {
  accessToken: string;
  customer_id: string;
  email: string;
  name: string;
}
