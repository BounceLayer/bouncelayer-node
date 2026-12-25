export type VerificationStatus =
  | "valid"
  | "invalid"
  | "catch_all"
  | "do_not_mail"
  | "unknown";

export interface MXRecord {
  priority: number;
  host: string;
}

export interface VerificationResult {
  email: string;
  status: VerificationStatus;
  is_valid: boolean;
  syntax_valid: boolean;
  domain: string;
  domain_valid: boolean;
  has_mx: boolean;
  mx_records: MXRecord[];
  smtp_checked: boolean;
  smtp_response_code: number | null;
  is_disposable: boolean;
  is_role_based: boolean;
  is_catch_all: boolean;
  is_free_provider: boolean;
  /** Suggested fix for a mistyped domain ("lead@gmail.com" for "lead@gmial.com"). Never changes the status. */
  did_you_mean?: string | null;
  /** Plain-English reason, e.g. "The mail server said this mailbox doesn't exist (550)." */
  explanation?: string | null;
  confidence_score: number;
  status_reason: string;
  provider: string;
  verification_time_ms: number;
  cached: boolean;
}

export interface SingleVerifyResponse {
  success: boolean;
  credits_used: number;
  result: VerificationResult;
}

export interface BulkVerifyRequestOptions {
  webhookUrl?: string;
}

export interface BulkVerifySubmitResponse {
  success: boolean;
  job_id: string;
  total_emails: number;
  status: "pending" | "processing" | "completed" | "cancelled" | "failed";
  credits_reserved: number;
  created_at: string;
}

export interface BulkJobSummary {
  job_id: string;
  filename?: string;
  status: "pending" | "processing" | "completed" | "cancelled" | "failed";
  total_emails: number;
  processed_emails: number;
  valid_count: number;
  invalid_count: number;
  catch_all_count?: number;
  disposable_count?: number;
  unknown_count?: number;
  credits_used: number;
  created_at: string;
  completed_at?: string | null;
}

export interface BulkJobStatusResponse extends BulkJobSummary {
  results?: VerificationResult[] | null;
}

export interface CreditBalanceResponse {
  balance: number;
  total_used: number;
  total_purchased: number;
  plan?: string;
}

export interface RiskIntelligenceResponse {
  success: boolean;
  email: string;
  status: string;
  credits_used: number;
  credit_balance: number | null;
  risk: {
    /** 0-100. Higher means higher risk. */
    overall_score: number;
    risk_level: "Low" | "Moderate" | "High" | "Critical";
    /** 0-100. Higher means more likely to be delivered. */
    deliverability_score: number;
    /** None, Low, Medium or High. Estimated from the overall risk score. Not a spam-trap database lookup. */
    spam_trap_probability: string;
    recommendation: string;
  };
  dns: {
    has_mx: boolean;
    mx_records: string[];
    has_spf: boolean;
    spf_record: string | null;
    has_dkim: boolean;
    has_dmarc: boolean;
    dmarc_policy: string | null;
  };
  smtp: {
    checked: boolean;
    response_code: number | null;
    is_catch_all: boolean;
    catch_all_confidence: number;
    connection_success: boolean;
    supports_tls: boolean;
  };
  threats: {
    is_disposable: boolean;
    is_role_based: boolean;
    is_free_provider: boolean;
    is_corporate: boolean;
    has_bounced_before: boolean;
    previous_bounce_type: string | null;
    historical_bounces: number;
    risk_factors: string[];
  };
  analysis_time_ms: number;
}

export interface BounceLayerConfig {
  apiKey?: string;
  baseUrl?: string;
  timeout?: number;
}
