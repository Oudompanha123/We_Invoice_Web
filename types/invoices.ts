import {Pagination} from "@/types/api";

export interface InvoiceResponses {
    pagination:       Pagination;
    invoices:         Invoices[];
    counts?:          InvoiceCounts;
}

/** Totals for the All / Inbox / Sent tabs */
export interface InvoiceCounts {
    all:   number;
    inbox: number;
    sent:  number;
}

export type InvoiceDirection = "all" | "inbox" | "sent";

export interface Invoices {
    id:             number;
    date:           string;
    product_id:     string;
    customer_name:  string;
    customer_tax_id: string;
    seller_name:   string;
    seller_tax_id: string;
    invoice_no:     string;
    einvoice_id:    string;
    amount:         number;
    status:         string;
    currency_code:  string;
    vat_amount:   number;
    issue_date_time: string;
    due_date_time:   string;
    note: string;
}

export interface InvoiceParams {
    start_date: string | number;
    end_date: string | number;
    erp_system: string | number;
    page_number: string | number;
    page_size: string | number;
    search_value: string | number;
    direction?: InvoiceDirection;
}


