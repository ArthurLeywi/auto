export interface Template {
  id: string;
  element_name?: string;
  elementName?: string;
  category: "MARKETING" | "UTILITY" | "AUTHENTICATION";
  status: "APPROVED" | "PENDING" | "REJECTED" | "FAILED" | string;
  language_code?: string;
  languageCode?: string;
  template_type?: string;
  templateType?: "TEXT" | "IMAGE" | "VIDEO" | "DOCUMENT";
  created_on?: string;
  created_at?: string;
  // Rejection/failure reason from Meta/Gupshup
  reason?: string;
  rejection_reason?: string;
  // Template data/content
  data?: string;
  container_meta?: {
    sampleText?: string;
    sample_text?: string;
    header?: TemplateHeader | string | null;
    footer?: string | null;
    buttons?: TemplateButton[];
    data?: string;
    originalFormat?: string;
    variableMapping?: Record<number, string>;
    attributeMapping?: Record<string, string>;
    sampleValues?: Record<number, string>;
    templateType?: string;
  };
  content?: string;
}

export interface TemplateHeader {
  type: "TEXT" | "IMAGE" | "VIDEO" | "DOCUMENT";
  text?: string;
  url?: string;
  media?: {
    id: string;
    media_url?: string;
  };
}

export interface TemplateButton {
  type: "QUICK_REPLY" | "URL" | "PHONE_NUMBER" | "PHONE" | "COPY_CODE";
  text: string;
  url?: string;
  phone_number?: string;
  country?: string;
  number?: string;
}

export interface TemplatesResponse {
  templates: Template[];
  pagination: {
    page: number;
    totalPages: number;
    totalRecords: number;
    limit: number;
  };
}

export interface UrlCta {
  title: string;
  url: string;
}

export interface PhoneCta {
  title: string;
  country: string;
  number: string;
  numberWithCode?: string;
}

export interface TemplateFormState {
  category: "MARKETING" | "UTILITY" | "AUTHENTICATION";
  templateName: string;
  language: string;
  templateType: "TEXT" | "IMAGE" | "VIDEO" | "DOCUMENT";
  header: string;
  format: string;
  footer: string;
  selectedAction: "None" | "Call To Actions" | "Quick Replies" | "All";
  authButtonText: string;
  urlCtas: UrlCta[];
  phoneCta: PhoneCta;
  quickReplies: string[];
  offerCode: string;
  exampleMedia: string;
  mediaFileName?: string;
  sampleValues: Record<string, string>;
}


export interface TemplateParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}