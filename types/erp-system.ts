import {Pagination} from "@/types/api";

export interface ERPSystemResponses {
    pagination:       Pagination;
    erp_systems:         ERPSystems[];
}

export interface ERPSystems {
    id: number;
    system_name: string;
    company_name: string;
    vat_tin: string;
    api_key: string;
    api_endpoint: string;
    client_id: string;
    client_secret: string;
    status: string;
    register_date: string;
    bakong_account_id?: string | null;
    khqr_merchant_id?: string | null;
    khqr_acquiring_bank?: string | null;
    khqr_city?: string | null;
}

export interface ERPSystemRequest {
    company_name: string;
    vat_tin:      string;
    system_name:     string;
    api_endpoint:      string;
    user_id: string;
    password: string;
    bakong_account_id?: string;
    khqr_merchant_id?: string;
    khqr_acquiring_bank?: string;
    khqr_city?: string;
}

export interface ERPSystemParams {
    erp_system: string;
    search_value: string;
    page_number: string | number;
    page_size: string | number;
    sort_columns: string;
}

export interface ERPAPIKeyResponse {
    client_id: string;
    client_secret: string;
}

export interface SystemNameRes {
    id: number;
    system_name: string;
}
/** Result of "Send test event" */
export interface WebhookTestResult {
    delivered: boolean;
    event_id: string;
    status_code: number | null;
    error: string | null;
    duration_ms: number;
}

export interface WebhookDelivery {
    id: number;
    event_id: string;
    event_type: string;
    status: "PENDING" | "DELIVERED" | "FAILED";
    attempts: number;
    last_status_code: number | null;
    last_error: string | null;
    created_at: string;
    last_attempt_at: string | null;
    next_attempt_at: string | null;
    delivered_at: string | null;
}
