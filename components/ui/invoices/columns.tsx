import {ColumnDef, VisibilityState} from "@tanstack/react-table";
import {Invoices} from "@/types/invoices";
import React from "react";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import {DateFormatEnum} from "@/utils/enum";
import InvoiceNumberLink from "@/components/ui/invoices/InvoiceNumberLink";

export const defaultSettings = {
    columnVisibility: {
        id: false,
        invoiceDate: true,
        erpSystem: true,
        sellerNameEn: true,
        sellerVatin: true,
        customerNameEn: true,
        customerVatin: true,
        documentNumber: true,
        documentId: true,
        grandTotal: true,
        totalVatAmount: false,
        currencyCode: false,
        invoiceStatus: true,
        issueDateTime: false,
        dueDateTime: false,
        paymentTerms: false,
    } as VisibilityState,
    sorting: [],
    pagination: {
        pageIndex: 0,
        pageSize: 10,
    },

    columnOrder: [ 'invoiceDate', 'erpSystem', 'sellerNameEn', 'sellerVatin', 'customerNameEn', 'customerVatin', 'documentNumber', 'documentId', 'grandTotal', "totalVatAmount", 'currencyCode', 'invoiceStatus', "issueDateTime", "dueDateTime", "paymentTerms"]
}

export const columns = (t:any): ColumnDef<Invoices>[]=> [
    {
        meta: {
            headerClass: "wl-width-120px",
        },
        id: 'invoiceDate',
        accessorKey: 'date',
        header: t("date"),
        cell: ({ row }) => {
            const date = row.original.date;
            return date ? dayjs(date).format(DateFormatEnum.DISPLAY_DATE) : '';
        },
    },
    {
        meta: {
            headerClass: "wl-width-120px",
        },
        id: 'erpSystem',
        accessorKey: 'product_id',
        header: t("product_id"),
    },
    {
        meta: {
            headerClass: "wl-width-120px",
        },
        id: 'sellerNameEn',
        accessorKey: 'seller_name',
        header: t("seller_name"),
    },
    {
        meta: {
            headerClass: "wl-width-160px",
        },
        id: 'sellerVatin',
        accessorKey: 'seller_tax_id',
        header: t("seller_tax_id"),
    },
    {
        meta: {
            headerClass: "wl-width-130",
        },
        id: 'customerNameEn',
        accessorKey: 'customer_name',
        header: t("customer_name"),
    },
    {
        meta: {
            headerClass: "wl-width-160px",
        },
        id: 'customerVatin',
        accessorKey: 'customer_tax_id',
        header: t("customer_tax_id"),
    },
    {
        meta: {
            headerClass: "wl-width-160px",
        },
        id: 'documentNumber',
        accessorKey: 'invoice_no',
        header: t("invoice_no"),
        cell: ({ row }) => <InvoiceNumberLink id={row.original.id} invoiceNo={row.original.invoice_no} />,
    },
    {
        meta: {
            headerClass: "wl-width-320px",
        },
        id: 'documentId',
        accessorKey: 'einvoice_id',
        header: t("einvoice_id"),
        cell: ({ getValue }) => {
            const einvoiceId = getValue<string>();

            const handleCopy = () => {
                navigator.clipboard.writeText(einvoiceId)
                    .then(() => {
                        toast.success('E-Invoice ID copied to clipboard');
                    })
                    .catch((error) => {
                        toast.error('Failed to copy: ', error);
                    });
            };

            return (
                <div
                    onClick={handleCopy}
                    style={{
                        cursor: 'pointer',
                        transition: 'color 0.2s ease-in-out'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.textDecoration = 'none';
                    }}
                >
                    {einvoiceId}
                </div>
            );
        },
    },
    {
        meta: {
            headerClass: "wl-width-90",
        },
        id: 'currencyCode',
        accessorKey: 'currency_code',
        header: t("currency_code"),
    },
    {
        meta: {
            headerClass: "wl-width-160px text-end",
            align: "right"
        },
        id: 'grandTotal',
        accessorKey: 'amount',
        header: t("amount"),
        cell: ({ row }) => {
            const amount = row.getValue<number>('grandTotal');
            const currency = row.getValue<string>('currencyCode'); // Ensure you have a 'currency' field in your data
            return (
                <span>{formatCurrency(amount, currency)}</span>
            );
        },
    },
    {
        meta: {
            headerClass: "wl-width-160px text-end",
            align: "right"
        },
        id: 'totalVatAmount',
        accessorKey: 'vat_amount',
        header: t("vat_amount"),
        cell: ({ row }) => {
            const vatAmount = row.getValue<number>('totalVatAmount');
            const currencyCode = row.getValue<string>('currencyCode'); // Ensure you have a 'currency' field in your data
            return (
                <span>{formatCurrency(vatAmount, currencyCode)}</span>
            );
        },
    },
    {
        meta: {
            headerClass: "wl-width-230",
        },
        id: 'invoiceStatus',
        accessorKey: 'status',
        header: t("status"),
        cell: ({ getValue }) => (
            <span className={`
                 badge
                ${getStatusBadgeClass(getValue<string>())}
                `}>
                    {getValue<string>()}
                </span>
        ),
    },
    {
        meta: {
            headerClass: "wl-width-120px",
        },
        id: 'issueDateTime',
        accessorKey: 'issue_date_time',
        header: t("issue_date_time"),
        cell: ({ row }) => {
            const date = row.original.issue_date_time;
            return date ? dayjs(date).format(DateFormatEnum.DISPLAY_DATE) : '';
        },
    },
    {
        meta: {
            headerClass: "wl-width-120px",
        },
        id: 'dueDateTime',
        accessorKey: 'due_date_time',
        header: t("due_date_time"),
        cell: ({ row }) => {
            const date = row.original.due_date_time;
            return date ? dayjs(date).format(DateFormatEnum.DISPLAY_DATE) : '';
        },
    },
    {
        meta: {
            headerClass: "wl-width-220px",
        },
        id: 'paymentTerms',
        accessorKey: 'note',
        header: t("note"),
    },
];


// Function to format currency based on USD or KHR
function formatCurrency(amount: number | null | undefined, currency: string): string {
    if (amount == null || isNaN(amount)) {
        return currency === "USD" ? "$0.00" : currency === "KHR" ? "៛0" : "0";
    }

    if (currency === "USD") {
        return `$${amount.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;
    } else if (currency === "KHR") {
        return `៛${Math.ceil(amount).toLocaleString("en-US")}`;
    }

    return `${amount}`;
}


// Function to get status badge class based on invoice status
function getStatusBadgeClass(status: string | null | undefined): string {
    if (!status) return '';

    switch (status.toUpperCase()) {
        case 'VALID':
            return 'wl-badge-guide wl-badge-guide-valid';
        case 'DELIVERED':
            return 'wl-badge-guide wl-badge-guide-partially';
        case 'ACKNOWLEDGED':
            return 'wl-badge-guide wl-badge-guide-scheduled';
        case 'IN_PROCESS':
            return 'wl-badge-guide wl-badge-guide-progress';
        case 'UNDER_QUERY':
            return 'wl-badge-guide wl-badge-guide-pending';
        case 'CONDITIONALLY_ACCEPTED':
            return 'wl-badge-guide wl-badge-guide-blue';
        case 'ACCEPTED':
            return 'wl-badge-guide wl-badge-guide-overpaid';
        case 'REJECTED':
            return 'wl-badge-guide wl-badge-guide-rejected';
        case 'PAID':
            return 'wl-badge-guide wl-badge-guide-paid';
        default:
            return '';
    }
}
