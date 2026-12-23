"use client";
import React, {useMemo, useState} from 'react';
import {DataTable} from "@/components/shared/DataTable";
import {ColumnOrderState, getCoreRowModel, OnChangeFn, useReactTable, VisibilityState} from "@tanstack/react-table";
import {ViewSettings} from "@/components/shared/ViewSettings";
import SearchValue from "@/components/shared/SearchValue";
import {useTableSettings} from "@/hooks/use-table-settings";
import {columns, defaultSettings} from "@/components/ui/invoices/columns";
import {InvoiceCounts, Invoices} from "@/types/invoices";
import InvoiceTabs from "@/components/ui/invoices/InvoiceTabs";
import CustomPagination from "@/components/shared/Pagination";
import {Pagination} from "@/types/api";
import {useRouter, useSearchParams} from "next/navigation";
import DatePicker from "@/components/shared/date-picker/DatePicker";
import useFetchSystemName from "@/hooks/useFetchSystemName";
import {useTranslations} from "next-intl";
import Image from "next/image";
import {useSortingState} from "@/components/shared/useSortingState";
import {useQueryClient} from "@tanstack/react-query";
import {ProfileData} from "@/types/myprofile";
import {useSessionStorage} from "@/hooks/useSessionStorage";
import dayjs from "dayjs";

const emptyArray: never[] = [];

const InvoiceDataList = ({data, pagination, counts, isUpdating}: {data: Invoices[] | undefined, pagination: Pagination | undefined, counts?: InvoiceCounts, isUpdating?: boolean}) => {
    const t = useTranslations("Invoice");
    const tTable = useTranslations("Table.invoice");
    const router = useRouter();
    const searchParams = useSearchParams();
    const [selectedSystemName, setSelectedSystemName] = useState<number | null>(
        searchParams.get("erp_system") ? Number(searchParams.get("erp_system")) : null
    );
    const {systemNameData} = useFetchSystemName();
    const {sorting, onSortingChange} = useSortingState();
    const queryClient = useQueryClient();
    const profile = queryClient.getQueryData<ProfileData>(['user']);
    const [storeValue] = useSessionStorage<any>(`dfn-${profile}`, {
        start_date: dayjs().subtract(1, 'M').format('YYYY-MM-DD'),
        end_date: dayjs().format('YYYY-MM-DD')
    });

    const handleSystemNameChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        const id = value ? Number(value) : null;
        setSelectedSystemName(id);

        const params = new URLSearchParams(searchParams);
        if (id !== null && params.get("start_date") == null && params.get("end_date") == null) {
            params.set("erp_system", String(id));
            params.set("start_date", storeValue.start_date);
            params.set("end_date", storeValue.end_date);
        }
        else {
            params.delete("erp_system");
        }

        // if(params.get("start_date") == null && params.get("end_date") == null){
        //     console.log("1234567")
        //     params.set("start_date", storeValue.start_date);
        //     params.set("end_date", storeValue.end_date);
        // }

        router.push(`?${params.toString()}`, { scroll: false });
    };

    const {
        settings,
        updateSettings,
        resetSettings
    } = useTableSettings({
        tableId: 'e-invoice-table-v2', // v2: Customer / Tax ID columns as in the design
        defaults: defaultSettings
    })

    const handleVisibilityChange: OnChangeFn<VisibilityState> = (updaterOrValue) => {
        const newState = typeof updaterOrValue === 'function'
            ? updaterOrValue(settings.columnVisibility)
            : updaterOrValue

        updateSettings({ columnVisibility: newState })
    }

    // Add column order handler
    const handleColumnOrderChange: OnChangeFn<ColumnOrderState> = (updaterOrValue) => {
        const newState = typeof updaterOrValue === 'function'
            ? updaterOrValue(settings.columnOrder)
            : updaterOrValue

        updateSettings({ columnOrder: newState })
    }

    const defaultColumns = useMemo(()=>columns(tTable), [tTable]);

    const table = useReactTable({
        data: data || emptyArray,
        columns: defaultColumns,
        state: {
            columnVisibility: settings.columnVisibility,
            columnOrder: settings.columnOrder,
            sorting: sorting,
            pagination: settings.pagination,
        },
        onColumnVisibilityChange: handleVisibilityChange,
        onColumnOrderChange: handleColumnOrderChange,
        onSortingChange: onSortingChange,
        getCoreRowModel: getCoreRowModel(),
        enableSorting: true,
        enableMultiSort: true,
        manualPagination: true,
        enableSortingRemoval: false,
    });

    return (
        <div className="h-100 d-flex flex-column px-4 mb-4 overflow-hidden">
            <div className="wl-page-header">
                <div className="wl-header-content">
                    <div className="wl-header-title-container"></div>
                    <nav aria-label="breadcrumb" className="wl-breadcrumb">
                        <ol className="breadcrumb mb-0">
                            <li className="breadcrumb-item active">{t("invoices")}</li>
                        </ol>
                    </nav>
                </div>
                <div className="wl-header-actions"></div>
            </div>
            <div className="h-100 d-flex flex-column gap-4 overflow-hidden">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-4 p-1">
                    <div className="d-inline-flex align-items-center gap-2">
                        <DatePicker/>
                        <select
                            className="wl-select-option"
                            value={selectedSystemName ?? ""}
                            onChange={handleSystemNameChange}
                        >
                            <option value="">Product ID: All</option>
                            {systemNameData?.map((x) => (
                                <option key={x.id} value={x.id.toString()}>
                                    {x.system_name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="d-inline-flex align-items-center gap-2">
                        <ViewSettings
                            settings={defaultSettings}
                            table={table}
                            onReset={resetSettings}
                        />
                        <SearchValue/>
                    </div>
                </div>
                <div className="w-100 h-100 d-flex flex-column gap-4 overflow-hidden">
                    <div className="h-100 d-flex flex-column gap-3 overflow-hidden">
                        <InvoiceTabs counts={counts}/>
                        <div className="wl-table-container">
                            <div
                                style={{height: '715px', opacity: isUpdating ? 0.5 : 1, transition: 'opacity .15s'}}
                                className="table-wrapper"
                                aria-busy={isUpdating}
                            >
                                {
                                    data?.length == 0 ? (
                                        <div className="h-100 d-flex justify-content-center align-items-center">
                                            <div className="d-flex flex-column justify-content-center align-items-center gap-3 wl-width-235">
                                                <Image
                                                    width={70}
                                                    height={70}
                                                    src={"data:image/svg+xml,%3csvg%20width='70'%20height='70'%20viewBox='0%200%2070%2070'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.83496%2061.0361C5.83496%2059.3442%207.20459%2057.9746%208.86963%2057.9746H9.99756V40.8408C7.33887%2040.438%205.96924%2038.3433%206.42578%2035.0938L9.9707%2011.2461C10.4272%208.05029%2012.1997%205.92871%2015.4492%205.92871H54.8193C58.0688%205.92871%2059.8145%208.07715%2060.271%2011.2461L63.8159%2035.0938C64.2993%2038.4507%2062.7954%2040.5723%2059.9487%2040.8677V57.9746H61.1304C62.7954%2057.9746%2064.165%2059.3442%2064.165%2061.0361C64.165%2062.7012%2062.7954%2064.0708%2061.1304%2064.0708H8.86963C7.20459%2064.0708%205.83496%2062.7012%205.83496%2061.0361ZM14.7241%2020.9409H32.395L32.5024%2011.8906H16.7114C16.2549%2011.8906%2016.0132%2012.2129%2015.9595%2012.6694L14.7241%2020.9409ZM37.6855%2011.8906L37.793%2020.9409H55.4907L54.3091%2012.6694C54.2285%2012.2129%2053.9868%2011.8906%2053.5303%2011.8906H37.6855ZM12.7905%2034.0732C12.71%2034.5566%2013.0859%2034.9326%2013.5425%2034.9326H32.207L32.3145%2025.748H13.999L12.7905%2034.0732ZM37.8735%2025.748L38.0078%2034.9326H56.6992C57.1558%2034.9326%2057.5317%2034.5566%2057.4512%2034.0732L56.2427%2025.748H37.8735ZM15.9863%2057.9746H53.96V40.9214H15.9863V57.9746Z'%20fill='url(%23paint0_linear_750_13924)'%20style=''/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_750_13924'%20x1='35'%20y1='20.876'%20x2='35'%20y2='84.376'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ECECEC'%20style='stop-color:%23ECECEC;stop-color:color(display-p3%200.9255%200.9255%200.9255);stop-opacity:1;'/%3e%3cstop%20offset='0.732283'%20stop-color='white'%20style='stop-color:white;stop-opacity:1;'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e"}
                                                    alt=""
                                                />
                                                <div className="d-flex flex-column wl-gap-2">
                                                    <span className="wl-title-md text-center">
                                                        {searchParams.get("search_value") ? "No invoices match your search" : "No invoices to show"}
                                                    </span>
                                                    <label className="wl-body-sm opacity-50 text-center">
                                                        {searchParams.get("search_value")
                                                            ? `Nothing found for "${searchParams.get("search_value")}" in the selected dates. Try another word or a wider date range.`
                                                            : "Register an ERP system or products to start syncing your invoices."}
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <DataTable
                                            table={table}
                                        />
                                    )
                                }
                            </div>
                        </div>
                        {
                            data?.length == 0 ? (
                                <div className="mt-auto py-1">
                                    <div className="wl-pagination">
                                        <span style={{marginTop: "32px"}}/>
                                    </div>
                                </div>
                            ) : (
                                <CustomPagination data={pagination}/>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}
export default InvoiceDataList;
