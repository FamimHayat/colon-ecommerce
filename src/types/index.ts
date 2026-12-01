export type ThemeMode = "light" | "dark";

export interface NavItem {
  label: string;
  href: string;
}

export interface ApiHealthResponse {
  status: "ok";
}

export interface ApiErrorPayload {
  message: string;
  statusCode: number;
}
