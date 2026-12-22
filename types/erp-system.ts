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
}

export interface ERPSystemRequest {
    company_name: string;
    vat_tin:      string;
    system_name:     string;
    api_endpoint:      string;
    user_id: string;
    password: string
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