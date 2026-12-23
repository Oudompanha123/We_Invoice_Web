import {ColumnDef, VisibilityState} from "@tanstack/react-table";
import {ERPSystems} from "@/types/erp-system";
import {DateFormatEnum} from "@/utils/enum";
import dayjs from "dayjs";
import ApiKeyCell from "@/components/ui/settings/erp-integration/ApiKeyCell";

export const defaultSettings = {
    columnVisibility: {
        id: false,
        systemName: true,
        companyName: true,
        vatin: true,
        apiKey: true,
        regDtm: false,
        callbackUrl: false,
        clientId: false,
        maskedCliSecret: false,
    } as VisibilityState,
    sorting: [],
    pagination: {
        pageIndex: 0,
        pageSize: 10,
    },
    columnOrder: [ 'systemName', 'companyName', 'vatin', 'apiKey', 'regDtm', 'callbackUrl', 'clientId', 'maskedCliSecret' ]
}

export const columns = (t:any): ColumnDef<ERPSystems>[]=>[
    {
        meta: {
            headerClass: "wl-width-140",
        },
        id: 'systemName',
        accessorKey: 'system_name',
        header: t("system_name"),
    },
    {
        meta: {
            headerClass: "wl-width-140",
        },
        id: 'companyName',
        accessorKey: 'company_name',
        header: t("company_name"),
    },
    {
        meta: {
            headerClass: "wl-width-170",
        },
        id: 'vatin',
        accessorKey: 'vat_tin',
        header: t("vat_tin"),
    },
    {
        meta: {
            headerClass: "wl-width-170",
        },
        id: 'apiKey',
        accessorKey: 'api_key',
        header: t("api_key"),
        enableSorting: false,
        cell: ({ row }) => <ApiKeyCell value={row.original.api_key} />,
    },
    {
        meta: {
            headerClass: "wl-width-230",
        },
        id: 'regDtm',
        accessorKey: 'register_date',
        header: t("register_date"),
        cell: ({ row }) => {
            const date = row.original.register_date;
            return date ? dayjs(date).format(DateFormatEnum.DISPLAY_DATE) : '';
        },
    },
    {
        meta: {
            headerClass: "wl-width-170",
        },
        id: 'callbackUrl',
        accessorKey: 'api_endpoint',
        header: t("api_endpoint"),
    },
    {
        meta: {
            headerClass: "wl-width-170",
        },
        id: 'clientId',
        accessorKey: 'client_id',
        header: t("client_id"),
    },
    {
        meta: {
            headerClass: "wl-width-170",
        },
        id: 'maskedCliSecret',
        accessorKey: 'client_secret',
        header: t("client_secret"),
    },
]

